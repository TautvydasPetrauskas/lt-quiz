import { SPRITE_IDS, SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize, nounForCount, numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Task } from '../types';
import { levelParams, numberOptions } from './helpers';

const ID = 'count-objects';

/**
 * L1–2: vienodi objektai eilėje / kauliuke. L3+: išbarstyti; dalį užduočių (`mixed`) tarp jų įmaišyti
 * **kitokie** objektai — skaičiuoti reikia tik klausiamus („Kiek obuolių?“ tarp kriaušių).
 * Mišriose bendras kiekis ≤ 20, kad tilptų ekrane: tikslinių `mixedMin..mixedMax`, kitokių `extra`.
 * L5 kitokie — iš tos pačios kategorijos (obuoliai tarp kriaušių sunkiau nei tarp šunų).
 */
const LEVELS: Record<
  number,
  {
    min: number;
    max: number;
    options: number;
    layouts: ('row' | 'dice' | 'scatter')[];
    mixed: number;
    mixedRange: [number, number];
    extra: [number, number];
    extraKinds: number;
    sameCategory: boolean;
  }
> = {
  1: {
    min: 1,
    max: 5,
    options: 3,
    layouts: ['row', 'dice'],
    mixed: 0,
    mixedRange: [0, 0],
    extra: [0, 0],
    extraKinds: 0,
    sameCategory: false,
  },
  2: {
    min: 1,
    max: 10,
    options: 3,
    layouts: ['row', 'dice'],
    mixed: 0,
    mixedRange: [0, 0],
    extra: [0, 0],
    extraKinds: 0,
    sameCategory: false,
  },
  3: {
    min: 3,
    max: 10,
    options: 4,
    layouts: ['scatter'],
    mixed: 0.5,
    mixedRange: [3, 8],
    extra: [2, 4],
    extraKinds: 1,
    sameCategory: false,
  },
  4: {
    min: 5,
    max: 15,
    options: 4,
    layouts: ['row', 'scatter'],
    mixed: 0.7,
    mixedRange: [5, 12],
    extra: [3, 5],
    extraKinds: 2,
    sameCategory: false,
  },
  5: {
    min: 10,
    max: 20,
    options: 4,
    layouts: ['scatter'],
    mixed: 1,
    mixedRange: [8, 14],
    extra: [4, 6],
    extraKinds: 2,
    sameCategory: true,
  },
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
    const mixed = rng.next() < p.mixed;
    const [lo, hi] = mixed ? p.mixedRange : [p.min, p.max];
    const count = rng.int(lo, hi);
    const { options, correctId } = numberOptions(
      rng,
      count,
      p.options,
      Math.max(1, lo - 1),
      hi + 1,
    );

    let visual: Task['visual'];
    if (mixed) {
      const others = SPRITE_IDS.filter((id) => id !== spriteId);
      const near = others.filter((id) => SPRITES[id].category === sprite.category);
      const pool = p.sameCategory && near.length >= p.extraKinds ? near : others;
      const kinds = rng.sample(pool, p.extraKinds);
      const extra = Array.from({ length: rng.int(p.extra[0], p.extra[1]) }, (_, i) =>
        // kiekviena kitokia rūšis bent kartą
        i < kinds.length ? kinds[i]! : rng.pick(kinds),
      );
      const all: SpriteId[] = rng.shuffle([
        ...Array.from({ length: count }, () => spriteId),
        ...extra,
      ]);
      visual = {
        kind: 'scatter',
        items: all.map((id, i) => ({ id: `c${i}`, item: { kind: 'sprite', sprite: id } })),
      };
    } else {
      visual = {
        kind: 'group',
        item: { kind: 'sprite', sprite: spriteId },
        count,
        layout: rng.pick(p.layouts),
      };
    }
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(sprite.noun.genPl)),
      visual,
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
