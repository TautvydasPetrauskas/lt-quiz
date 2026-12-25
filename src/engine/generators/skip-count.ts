import { numberToWordsAcc } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams, num } from './helpers';

const ID = 'skip-count';

/**
 * „Skaičių seka“ — 1 klasė, matematika (BP 1 kl. A2 dėsningumai, A1 skaičiai iki 100: skaičiuoja po 2, 5, 10
 * pirmyn ir atgal). Penki skaičiai, vieno trūksta — vaikas įtempia jį į □.
 * Klaidingi — tipiškos klaidos: +1 vietoj žingsnio, praleistas žingsnis (2 žingsniai), ne ta kryptis.
 *  L1 po 2 ir po 10 pirmyn, iki 20 / iš dešimčių; trūksta gale
 *  L2 po 10 nuo bet kurio skaičiaus (23, 33, □), po 5; trūksta viduryje arba gale
 *  L3 + atgal (po 1, 2, 10)
 *  L4 po 5 ir 10 atgal, po 3; trūksta bet kur
 *  L5 po 3 ir 4 pirmyn ir atgal; trūksta bet kur, ir pirmas
 */
type Lv = { steps: number[]; back: boolean; gaps: number[]; anyStart: boolean };
const LEVELS: Record<number, Lv> = {
  1: { steps: [2, 10], back: false, gaps: [4], anyStart: false },
  2: { steps: [10, 5, 2], back: false, gaps: [2, 3, 4], anyStart: true },
  3: { steps: [1, 2, 10], back: true, gaps: [1, 2, 3, 4], anyStart: true },
  4: { steps: [5, 10, 3], back: true, gaps: [0, 1, 2, 3, 4], anyStart: true },
  5: { steps: [3, 4], back: true, gaps: [0, 1, 2, 3, 4], anyStart: true },
};
const LEN = 5;

export const SKIP_PROMPT = 'Kokio skaičiaus trūksta?';
/** „Kas kartą pridedam po du!“ / „Kas kartą atimam po dešimt!“ */
const explainFor = (step: number, back: boolean) =>
  `Kas kartą ${back ? 'atimam' : 'pridedam'} po ${numberToWordsAcc(step)}!`;

export const skipCount: Generator = {
  id: ID,
  skillId: 'skip-count',
  title: 'Skaičių seka',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const step = rng.pick(p.steps);
    const back = p.back && rng.next() < 0.5;
    const span = step * (LEN - 1);
    // pradžia: po 2 — lyginiai, po 5 / 10 be anyStart — kartotiniai; seka telpa 1–100
    const lo = back ? span + 1 : 1;
    const hi = back ? 100 : 100 - span;
    const max20 = level === 1 && step === 2;
    const candidates = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter(
      (s) => (p.anyStart ? true : s % step === 0) && (!max20 || (back ? s : s + span) <= 20),
    );
    const start = rng.pick(candidates);
    const d = back ? -step : step;
    const seq = Array.from({ length: LEN }, (_, i) => start + i * d);
    const gap = rng.pick(p.gaps);
    const answer = seq[gap]!;
    const items: (Item | null)[] = seq.map((v, i) => (i === gap ? null : num(v)));

    // klaidos: šalia esančio +1 (kryptimi), praleistas žingsnis, ne ta kryptis (atvirkščiai nuo kaimyno)
    const prev = gap > 0 ? seq[gap - 1]! : seq[1]! - 2 * d;
    const wrongs = [prev + (back ? -1 : 1), answer + d, prev - d, answer + (back ? -1 : 1)].filter(
      (v) => v !== answer && v >= 0 && v <= 100 && !seq.includes(v),
    );
    // atsarginiai ±k — kai tipiškos klaidos sutampa su matomais skaičiais
    const spare = [2, 3, 4, 5, 6].flatMap((k) => rng.shuffle([answer + k, answer - k]));
    const picked: number[] = [];
    for (const v of [...rng.shuffle(wrongs), ...spare]) {
      const ok = v >= 0 && v <= 100 && v !== answer && !seq.includes(v) && !picked.includes(v);
      // ne abu kaimynai (answer ± 1) — kitaip teisingas visada vidurinis
      const both = [...picked, v].includes(answer - 1) && [...picked, v].includes(answer + 1);
      if (picked.length < 2 && ok && !both) {
        picked.push(v);
      }
    }
    const values = rng.shuffle([answer, ...picked]);
    const options: Option[] = values.map((v, i) => ({ id: `o${i}`, item: num(v) }));
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(SKIP_PROMPT),
      variety: seq.join(','),
      visual: { kind: 'sequence', items },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: options[values.indexOf(answer)]!.id },
      explain: speak(explainFor(step, back)),
    };
  },
  phrases() {
    const all = [1, 2, 3, 4, 5, 10];
    return [SKIP_PROMPT, ...all.flatMap((s) => [explainFor(s, false), explainFor(s, true)])];
  },
};
