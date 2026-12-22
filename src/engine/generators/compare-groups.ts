import { SPRITE_IDS } from '@/content/sprites';

import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';

const ID = 'compare-groups';

/**
 * Skirtumas tarp grupių `diff` — kuo mažesnis, tuo sunkiau „pamatyti akim“. Ribojamas ir iš viršaus:
 * „5 prieš 1“ per lengva net L1 (playtest 2026-11-28). L1 grupės ≥ 2, kad nebūtų „vienas prieš daug“.
 */
const LEVELS: Record<
  number,
  {
    min: number;
    max: number;
    diff: [number, number];
    askLess: boolean;
    showNumbers: boolean;
    mixedSprites: boolean;
    /** tikimybė, kad grupės po lygiai (20 dok.: Mat. „daugiau, mažiau, po lygiai“); nuo L3 visada yra „=“ mygtukas */
    equal: number;
  }
> = {
  1: {
    min: 2,
    max: 6,
    diff: [2, 3],
    askLess: false,
    showNumbers: false,
    mixedSprites: false,
    equal: 0,
  },
  2: {
    min: 2,
    max: 8,
    diff: [1, 3],
    askLess: true,
    showNumbers: false,
    mixedSprites: false,
    equal: 0,
  },
  3: {
    min: 3,
    max: 10,
    diff: [1, 2],
    askLess: true,
    showNumbers: false,
    mixedSprites: false,
    equal: 0.25,
  },
  // skirtingi objektai: dideli/maži paveikslėliai neturi klaidinti — mokomės, kad skaičius ≠ plotas
  4: {
    min: 3,
    max: 10,
    diff: [1, 2],
    askLess: true,
    showNumbers: false,
    mixedSprites: true,
    equal: 0.25,
  },
  5: {
    min: 5,
    max: 15,
    diff: [1, 3],
    askLess: true,
    showNumbers: true,
    mixedSprites: true,
    equal: 0.25,
  },
};

const prompt = (more: boolean, eq: boolean) =>
  `${more ? 'Kur daugiau?' : 'Kur mažiau?'}${eq ? ' O gal po lygiai?' : ''}`;
const EQUAL = 'Po lygiai!';

export const compareGroups: Generator = {
  id: ID,
  skillId: 'comparing',
  title: 'Kur daugiau, kur mažiau',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const withEqual = p.equal > 0;
    const diff = withEqual && rng.next() < p.equal ? 0 : rng.int(p.diff[0], p.diff[1]);
    const a = rng.int(p.min, p.max - diff);
    const b = a + diff;
    const [leftCount, rightCount] = rng.next() < 0.5 ? [a, b] : [b, a];
    const more = p.askLess ? rng.next() < 0.5 : true;
    const leftSprite = rng.pick(SPRITE_IDS);
    const rightSprite = p.mixedSprites
      ? rng.pick(SPRITE_IDS.filter((s) => s !== leftSprite))
      : leftSprite;
    const correctSide = diff === 0 ? 'equal' : leftCount > rightCount === more ? 'left' : 'right';
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(more, withEqual)),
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
          ...(withEqual ? [{ id: 'equal', item: { kind: 'letter' as const, value: '=' } }] : []),
        ],
      },
      solution: { kind: 'choice', optionId: correctSide },
      ...(diff === 0 ? { explain: speak(EQUAL) } : {}),
    };
  },
  phrases() {
    return [
      prompt(true, false),
      prompt(false, false),
      prompt(true, true),
      prompt(false, true),
      EQUAL,
    ];
  },
};
