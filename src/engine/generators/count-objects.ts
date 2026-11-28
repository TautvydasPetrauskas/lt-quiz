import { SPRITE_IDS, SPRITES } from '@/content/sprites';

import { capitalize, nounForCount, numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams, numberOptions } from './helpers';

const ID = 'count-objects';

const LEVELS: Record<
  number,
  { min: number; max: number; options: number; layouts: ('row' | 'dice' | 'scatter')[] }
> = {
  1: { min: 1, max: 5, options: 3, layouts: ['row', 'dice'] },
  2: { min: 1, max: 10, options: 3, layouts: ['row', 'dice'] },
  3: { min: 3, max: 10, options: 4, layouts: ['scatter'] },
  4: { min: 5, max: 15, options: 4, layouts: ['row', 'scatter'] },
  5: { min: 10, max: 20, options: 4, layouts: ['scatter'] },
};

const prompt = (genPl: string) => `Kiek ${genPl}?`;
const explain = (n: number, forms: (typeof SPRITES)[keyof typeof SPRITES]['noun']) =>
  `${capitalize(numberToWords(n, forms.gender))} ${nounForCount(n, forms)}!`;

export const countObjects: Generator = {
  id: ID,
  skillId: 'counting',
  title: 'Suskaičiuok objektus',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const spriteId = rng.pick(SPRITE_IDS);
    const sprite = SPRITES[spriteId];
    const count = rng.int(p.min, p.max);
    const { options, correctId } = numberOptions(
      rng,
      count,
      p.options,
      Math.max(1, p.min - 1),
      p.max + 1,
    );
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(sprite.noun.genPl)),
      visual: {
        kind: 'group',
        item: { kind: 'sprite', sprite: spriteId },
        count,
        layout: rng.pick(p.layouts),
      },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: correctId },
      explain: speak(explain(count, sprite.noun)),
    };
  },
  phrases() {
    const out: string[] = [];
    for (const id of SPRITE_IDS) {
      const s = SPRITES[id];
      out.push(prompt(s.noun.genPl));
      for (let n = 0; n <= 21; n++) {
        out.push(explain(n, s.noun));
      }
    }
    return out;
  },
};
