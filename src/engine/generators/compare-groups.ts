import { SPRITE_IDS } from '@/content/sprites';

import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';

const ID = 'compare-groups';

/** minDiff — kuo mažesnis skirtumas, tuo sunkiau „pamatyti akim“. */
const LEVELS: Record<
  number,
  { max: number; minDiff: number; askLess: boolean; showNumbers: boolean; mixedSprites: boolean }
> = {
  1: { max: 5, minDiff: 2, askLess: false, showNumbers: false, mixedSprites: false },
  2: { max: 8, minDiff: 2, askLess: true, showNumbers: false, mixedSprites: false },
  3: { max: 10, minDiff: 1, askLess: true, showNumbers: false, mixedSprites: false },
  // skirtingi objektai: dideli/maži paveikslėliai neturi klaidinti — mokomės, kad skaičius ≠ plotas
  4: { max: 10, minDiff: 1, askLess: true, showNumbers: false, mixedSprites: true },
  5: { max: 20, minDiff: 1, askLess: true, showNumbers: true, mixedSprites: true },
};

const prompt = (more: boolean) => (more ? 'Kur daugiau?' : 'Kur mažiau?');

export const compareGroups: Generator = {
  id: ID,
  skillId: 'comparing',
  title: 'Kur daugiau, kur mažiau',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const a = rng.int(1, p.max - p.minDiff);
    const b = rng.int(a + p.minDiff, p.max);
    const [leftCount, rightCount] = rng.next() < 0.5 ? [a, b] : [b, a];
    const more = p.askLess ? rng.next() < 0.5 : true;
    const leftSprite = rng.pick(SPRITE_IDS);
    const rightSprite = p.mixedSprites
      ? rng.pick(SPRITE_IDS.filter((s) => s !== leftSprite))
      : leftSprite;
    const correctSide = leftCount > rightCount === more ? 'left' : 'right';
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(more)),
      visual: {
        kind: 'compare',
        left: { item: { kind: 'sprite', sprite: leftSprite }, count: leftCount },
        right: { item: { kind: 'sprite', sprite: rightSprite }, count: rightCount },
        showNumbers: p.showNumbers,
      },
      // Pasirenkama paspaudžiant pačią grupę — UI: grupės yra mygtukai.
      interaction: {
        kind: 'choice',
        options: [
          { id: 'left', item: { kind: 'sprite', sprite: leftSprite } },
          { id: 'right', item: { kind: 'sprite', sprite: rightSprite } },
        ],
      },
      solution: { kind: 'choice', optionId: correctSide },
    };
  },
  phrases() {
    return [prompt(true), prompt(false)];
  },
};
