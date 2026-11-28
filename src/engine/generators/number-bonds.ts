import { SPRITE_IDS } from '@/content/sprites';

import { numberToWordsGen } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { addExplain } from './arithmetic';
import { levelParams, numberOptions, range } from './helpers';

const ID = 'number-bonds';

/** Skaičiaus sudėtis: 5 = 2 + ?. Pagrindas mintinei sudėčiai/atimčiai. */
const LEVELS: Record<number, { totals: number[]; withSprites: boolean; options: number }> = {
  1: { totals: [3, 4, 5], withSprites: true, options: 3 },
  2: { totals: [5, 6], withSprites: true, options: 3 },
  3: { totals: [6, 7, 8], withSprites: true, options: 4 },
  4: { totals: [8, 9, 10], withSprites: false, options: 4 },
  5: { totals: [10], withSprites: false, options: 5 },
};

// po „iki“ — kilmininkas: „iki dviejų“, „iki dešimties“
const prompt = (total: number) => `Kiek trūksta iki ${numberToWordsGen(total)}?`;

export const numberBonds: Generator = {
  id: ID,
  skillId: 'number-bonds',
  title: 'Kiek trūksta',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const total = rng.pick(p.totals);
    const left = rng.int(1, total - 1);
    const right = total - left;
    const item: Item | undefined = p.withSprites
      ? { kind: 'sprite', sprite: rng.pick(SPRITE_IDS) }
      : undefined;
    const { options, correctId } = numberOptions(rng, right, p.options, 0, total);
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(total)),
      visual: { kind: 'equation', left, op: '+', right, result: total, item, hidden: 'right' },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: correctId },
      explain: speak(addExplain(left, right)),
    };
  },
  phrases() {
    const out = range(2, 10).map(prompt);
    // explain frazės sutampa su sudėties — audio failai bendri (tas pats audioKey)
    for (const t of range(2, 10)) {
      for (const a of range(1, t - 1)) {
        out.push(addExplain(a, t - a));
      }
    }
    return out;
  },
};
