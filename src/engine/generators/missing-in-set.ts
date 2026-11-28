import { numberToWordsGen } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { levelParams, num, numberOptions, range } from './helpers';

const ID = 'missing-in-set';

/**
 * Mini „sudoku“ (founderio pavyzdys 04a): langeliuose skaičiai nuo 1 iki N, vieno trūksta.
 * L1 — iš eilės (lengva pažintis), nuo L2 sumaišyti: nebeužtenka „kas eina po“, reikia patikrinti visus.
 * Klaidingi variantai — skaičiai, kurie jau yra (tikėtina klaida: paspausti matomą skaičių).
 */
const LEVELS: Record<number, { n: number; shuffled: boolean; options: number }> = {
  1: { n: 3, shuffled: false, options: 3 },
  2: { n: 4, shuffled: true, options: 3 },
  3: { n: 4, shuffled: true, options: 4 },
  4: { n: 5, shuffled: true, options: 4 },
  5: { n: 6, shuffled: true, options: 5 },
};

const prompt = (n: number) =>
  `Čia turi būti skaičiai nuo vieno iki ${numberToWordsGen(n)}. Kurio trūksta?`;

export const missingInSet: Generator = {
  id: ID,
  skillId: 'number-order',
  title: 'Mini sudoku: kurio trūksta',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const all = range(1, p.n);
    const missing = rng.int(1, p.n);
    const order = p.shuffled ? rng.shuffle(all) : all;
    const items = order.map((v): Item | null => (v === missing ? null : num(v)));
    const { options, correctId } = numberOptions(rng, missing, p.options, 1, p.n);
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(p.n)),
      visual: { kind: 'sequence', items },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: correctId },
    };
  },
  phrases() {
    return [...new Set(Object.values(LEVELS).map((l) => prompt(l.n)))];
  },
};
