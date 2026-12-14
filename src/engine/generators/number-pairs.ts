import { capitalize, numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams, range } from './helpers';

const ID = 'number-pairs';

/**
 * „Rask poras“ — skaičiaus sudėtis iki 10 su dešimtuku (10 langelių rėmelis): sujunk po dvi korteles, kad kartu
 * būtų `target`. Ta pati sąvoka keliais vaizdais (`12-konkurentai-synthesis-dino.md`): taškai dešimtuke → skaičiai.
 * Kiekvieną kartą kitas rinkinys, reikia ieškoti — ne triukas (founderio taisyklė 2026-11-30).
 * Bet kokia teisinga pora tinka; rinkinys sudarytas iš papildomų porų, tad visada galima užbaigti.
 *  L1 iki 5, 3 poros, taškai · L2 iki 6–7, 3 poros, taškai · L3 iki 10, 4 poros, taškai
 *  L4 iki 10, 4 poros — vienas poros narys taškais, kitas skaičiumi · L5 iki 10, 3 skirtingos poros, skaičiai + 2 be poros.
 * Pirma imamos skirtingos poros, „pusė“ (5 + 5) — paskiausiai (founderis: keturi penketai — nuobodu).
 */
type P = {
  target: [number, number];
  pairs: number;
  show: 'dots' | 'mixed' | 'number';
  decoys: number;
};
const LEVELS: Record<number, P> = {
  1: { target: [5, 5], pairs: 3, show: 'dots', decoys: 0 },
  2: { target: [6, 7], pairs: 3, show: 'dots', decoys: 0 },
  3: { target: [10, 10], pairs: 4, show: 'dots', decoys: 0 },
  4: { target: [10, 10], pairs: 4, show: 'mixed', decoys: 0 },
  5: { target: [10, 10], pairs: 3, show: 'number', decoys: 2 },
};
const prompt = (t: number) => `Sujunk po dvi korteles, kad kartu būtų ${numberToWords(t)}.`;
/** „Trys ir septyni – dešimt!“ — abstraktūs skaičiai, vyr. g. */
export const pairSay = (a: number, b: number) =>
  `${capitalize(numberToWords(a))} ir ${numberToWords(b)} – ${numberToWords(a + b)}!`;
const DONE = 'Visos poros rastos!';

export const numberPairs: Generator = {
  id: ID,
  skillId: 'number-bonds',
  title: 'Rask poras',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const target = rng.int(p.target[0], p.target[1]);
    // skirtingos poros, kiek įmanoma (iki 10 — 1+9…5+5); jei per mažai — kartojasi
    // L5: tiek porų rūšių (ne pusę, pvz. 5 + 5), kiek reikia kortelėms „be poros“ — po vieną iš kiekvienos
    const half = range(1, Math.floor(target / 2)).filter((k) => k * 2 === target);
    const allKinds = [
      ...rng.shuffle(range(1, Math.floor(target / 2)).filter((k) => k * 2 !== target)),
      ...half,
    ];
    const reserved = allKinds.filter((k) => k * 2 !== target).slice(0, p.decoys);
    const kinds = allKinds.filter((k) => !reserved.includes(k));
    // rūšių daugiau nei porų (iki 10: 5 rūšys, 4 poros) — atsitiktinis poaibis, kad rinkinys keistųsi
    // (founderis 2026-12-14: „kartojasi“ — anksčiau visada 1+9, 2+8, 3+7, 4+6); „pusė“ — ne daugiau kaip viena
    const chosen = kinds.length > p.pairs ? rng.shuffle(kinds).slice(0, p.pairs) : kinds;
    const lows = Array.from({ length: p.pairs }, (_, i) => chosen[i % chosen.length]!);
    const values: { value: number; show: 'dots' | 'number' }[] = lows.flatMap((a) => {
      const b = target - a;
      if (p.show === 'mixed') {
        const dotsFirst = rng.next() < 0.5;
        return [
          { value: a, show: dotsFirst ? 'dots' : 'number' },
          { value: b, show: dotsFirst ? 'number' : 'dots' },
        ];
      }
      return [
        { value: a, show: p.show },
        { value: b, show: p.show },
      ];
    });
    // be poros: tokios vertės, kurioms partnerio rinkinyje nėra (ir pačios viena kitai netinka)
    const present = new Set(values.map((v) => v.value));
    const decoyPool = range(1, 9).filter((v) => !present.has(target - v) && v * 2 !== target);
    const decoys = reserved
      .map((k) => rng.pick(decoyPool.filter((v) => v === k || v === target - k)))
      .map((value) => ({ value, show: 'number' as const }));
    const cards = rng.shuffle([...values, ...decoys]).map((c, i) => ({ id: `c${i}`, ...c }));

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(target)),
      visual: { kind: 'none' },
      interaction: { kind: 'pairs', target, cards },
      solution: { kind: 'pairs', target, pairs: p.pairs },
      explain: speak(DONE),
      variety: `${target}:${cards
        .map((c) => `${c.value}${c.show[0]}`)
        .toSorted()
        .join(',')}`,
    };
  },
  phrases() {
    return [
      ...range(5, 10).map(prompt),
      DONE,
      ...range(5, 10).flatMap((t) => range(1, t - 1).map((a) => pairSay(a, t - a))),
    ];
  },
};
