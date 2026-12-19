import { numberToWords, tensOnesWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams, range } from './helpers';

/**
 * 1 klasė, pirmas modulis „Iš ko sudėtas skaičius?“ (`docs/product/13-uzduoteliu-auditas.md`, BP 1–4 kl.,
 * 1 kl. 1.1: skaičiai 0–100, skaičiaus sandara): „Kur skaičių tiesėje?“ — 34 tarp 30 ir 40.
 * „Surišk dešimtį“ ir „Dešimtys ir vienetai“ ištrinti 2026-12-18 (founderis: „nesąmonė“ — vaikui nieko nepaaiškina).
 */
const SKILL = 'place-value';

/** „Trys dešimtys ir keturi vienetai – trisdešimt keturi.“ — po teisingo atsakymo. */
export const placeExplain = (tens: number, ones: number) =>
  `${tensOnesWords(tens, ones)} – ${numberToWords(tens * 10 + ones)}.`;

// ─── Kur skaičių tiesėje? ──────────────────────────────────────────────────

type LineSpec = {
  /** tiesės pradžia — kelinta dešimtis (30 → 3) */
  fromTens: [number, number];
  /** 'mid' — parašyti galai ir vidurys (30, 35, 40); 'ends' — tik galai; 'one' — tik vienas galas */
  labels: 'mid' | 'ends' | 'one';
  /** tiesė 0–100 kas 10 (dešimtys), ne atkarpa kas 1 */
  byTens?: boolean;
};

/**
 * Tiesė visada turi 11 brūkšnelių (telpa telefone); skaičiai parašyti ne visur — vaikas skaičiuoja brūkšnelius
 * nuo parašyto. Atsakymas — paspausti (ar nutempti žymeklį) ir ✓.
 *  L1 10–20, parašyta 10, 15, 20 · L2 bet kuri dešimtis (30–40), su viduriu · L3 tik galai
 *  L4 visa tiesė 0–100 kas dešimt (kur 60?) · L5 parašytas tik vienas galas (skaičiuoti nuo jo, kartais atgal).
 * Vidurio skaičius (35), kai jis parašytas, neklausiamas.
 */
const LINE_LEVELS: Record<number, LineSpec> = {
  1: { fromTens: [1, 1], labels: 'mid' },
  2: { fromTens: [2, 8], labels: 'mid' },
  3: { fromTens: [1, 9], labels: 'ends' },
  4: { fromTens: [0, 0], labels: 'mid', byTens: true },
  5: { fromTens: [0, 9], labels: 'one' },
};

export const linePrompt = (n: number) => `Pažymėk tiesėje skaičių ${numberToWords(n)}.`;

const LINE_ID = 'line-place';

/** Kurie skaičiai tiesėje klausiami (be galų ir be parašyto vidurio). */
const lineTargets = (from: number, step: number, labels: LineSpec['labels']) =>
  range(1, 9)
    .filter((k) => !(labels === 'mid' && k === 5))
    .map((k) => from + k * step);

export const linePlace: Generator = {
  id: LINE_ID,
  skillId: SKILL,
  title: 'Kur skaičių tiesėje?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LINE_LEVELS, level, LINE_ID);
    const step = p.byTens ? 10 : 1;
    const from = rng.int(...p.fromTens) * 10;
    const to = from + 10 * step;
    const target = rng.pick(lineTargets(from, step, p.labels));
    const labels =
      p.labels === 'mid'
        ? [from, from + 5 * step, to]
        : p.labels === 'ends'
          ? [from, to]
          : [rng.pick([from, to])];

    return {
      id: `${LINE_ID}:${seed}`,
      generatorId: LINE_ID,
      skillId: SKILL,
      level,
      seed,
      prompt: speak(linePrompt(target)),
      visual: { kind: 'none' },
      interaction: { kind: 'markLine', from, to, step, labels },
      solution: { kind: 'hop', value: target },
      explain: speak(placeExplain(Math.floor(target / 10), target % 10)),
    };
  },
  phrases() {
    const out = new Set<string>();
    for (const p of Object.values(LINE_LEVELS)) {
      const step = p.byTens ? 10 : 1;
      for (const t of range(...p.fromTens)) {
        for (const n of lineTargets(t * 10, step, p.labels)) {
          out.add(linePrompt(n));
          out.add(placeExplain(Math.floor(n / 10), n % 10));
        }
      }
    }
    return [...out];
  },
};
