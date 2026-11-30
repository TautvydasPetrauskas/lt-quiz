import type { ColorId } from '@/content/sprites';

import { capitalize, countAcc, type NounForms, numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams, range } from './helpers';

const ID = 'number-split';

/**
 * „Rask visus būdus“ — skaičiaus sudėtis manipuliuojant (Synthesis metodas, `12-konkurentai-synthesis-dino.md`):
 * N kaladėlių, vaikas perdažo dalį kita spalva ir paspaudžia ✓ — rastas būdas (3 + 4). Tas pats būdas antrą kartą
 * neužskaitomas („Tokį jau radai. Pabandyk kitaip!“), tad kiekvieną kartą reikia galvoti naujai —
 * founderio taisyklė „užduotis turi reikalauti galvoti“ (2026-11-30). 3 + 4 ir 4 + 3 — tas pats būdas.
 * Reikia rasti VISUS būdus (be 0): N = 4 → 2, N = 10 → 5. Vaikas mato, kiek dar liko (tušti langeliai viršuje).
 *  L1 4 kaladėlės · L2 5 · L3 6–7 · L4 8–9 · L5 10.
 */
const LEVELS: Record<number, { total: [number, number] }> = {
  1: { total: [4, 4] },
  2: { total: [5, 5] },
  3: { total: [6, 7] },
  4: { total: [8, 9] },
  5: { total: [10, 10] },
};
const PAIRS: [ColorId, ColorId][] = [
  ['red', 'blue'],
  ['yellow', 'green'],
  ['orange', 'purple'],
  ['blue', 'yellow'],
];
const WAY: NounForms = {
  gender: 'm',
  nomSg: 'būdas',
  nomPl: 'būdai',
  genPl: 'būdų',
  accSg: 'būdą',
  accPl: 'būdus',
};
const ways = (total: number) => Math.floor(total / 2);
const prompt = (need: number) =>
  `Perdažyk kelias kaladėles ir paspausk varnelę. Rask ${countAcc(need, WAY)} — kaskart kitaip!`;
/** „Trys ir keturi!“ — abstraktūs skaičiai, vyr. g. (lt-language.md). */
export const splitSay = (a: number, b: number) =>
  `${capitalize(numberToWords(a))} ir ${numberToWords(b)}!`;
export const SPLIT_REPEAT = 'Tokį jau radai. Pabandyk kitaip!';
const done = (need: number) => `Radai visus ${countAcc(need, WAY)}!`;

export const numberSplit: Generator = {
  id: ID,
  skillId: 'number-bonds',
  title: 'Rask visus būdus',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const total = rng.int(p.total[0], p.total[1]);
    const need = ways(total);
    const colors = rng.pick(PAIRS);

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(need)),
      visual: { kind: 'none' },
      interaction: { kind: 'split', total, need, colors },
      solution: { kind: 'split', total, need },
      explain: speak(done(need)),
    };
  },
  phrases() {
    return [
      ...range(2, 5).flatMap((n) => [prompt(n), done(n)]),
      SPLIT_REPEAT,
      ...range(4, 10).flatMap((t) => range(1, t - 1).map((a) => splitSay(a, t - a))),
    ];
  },
};
