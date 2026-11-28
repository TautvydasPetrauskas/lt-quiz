import { COLOR_IDS, SHAPE_IDS, SPRITE_IDS, type ColorId, type ShapeId } from '@/content/sprites';

import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams } from './helpers';

const ID = 'patterns';

/**
 * Dėsningumai. Kinta spalva, forma, abu, arba paveikslėliai (🍎🍐🍎🍐 — įvairovei).
 * Playtest 2026-11-28: per lengva → L1 jau 3 variantai, ilgesni šablonai (AABC, ABCD) nuo L4.
 * `hideMiddle` — tikimybė, kad trūksta ne paskutinio, o vidurinio elemento („Ko trūksta?“).
 * (L5 „trūksta dviejų vietų“ — reikia dviejų □ UI, kol kas nėra.)
 */
type Vary = 'color' | 'shape' | 'both' | 'sprite';
const LEVELS: Record<
  number,
  { patterns: string[]; vary: Vary[]; repeats: number; options: number; hideMiddle: number }
> = {
  1: {
    patterns: ['AB'],
    vary: ['color', 'shape', 'sprite'],
    repeats: 3,
    options: 3,
    hideMiddle: 0,
  },
  2: {
    patterns: ['AB', 'AAB', 'ABB'],
    vary: ['color', 'shape', 'sprite'],
    repeats: 2,
    options: 3,
    hideMiddle: 0,
  },
  3: {
    patterns: ['AAB', 'ABB', 'ABC', 'AABB'],
    vary: ['color', 'shape', 'both', 'sprite'],
    repeats: 2,
    options: 3,
    hideMiddle: 0,
  },
  4: {
    patterns: ['ABC', 'AABB', 'ABB', 'AABC'],
    vary: ['shape', 'both', 'sprite'],
    repeats: 2,
    options: 4,
    hideMiddle: 0.5,
  },
  5: {
    patterns: ['ABC', 'AABB', 'ABAC', 'AABC', 'ABCD'],
    vary: ['both', 'sprite'],
    repeats: 2,
    options: 4,
    hideMiddle: 1,
  },
};

const PROMPT_NEXT = 'Kas bus toliau?';
const PROMPT_MISSING = 'Ko trūksta?';

const sameItem = (a: Item, b: Item) => JSON.stringify(a) === JSON.stringify(b);

export const patterns: Generator = {
  id: ID,
  skillId: 'patterns',
  title: 'Dėsningumai',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const pattern = rng.pick(p.patterns);
    const vary = rng.pick(p.vary);
    const symbols = [...new Set(pattern.split(''))];

    const baseShape: ShapeId = rng.pick(SHAPE_IDS);
    const baseColor: ColorId = rng.pick(COLOR_IDS);
    const shapes = rng.sample(SHAPE_IDS, symbols.length);
    const colors = rng.sample(COLOR_IDS, symbols.length);
    const sprites = rng.sample(SPRITE_IDS, symbols.length);
    const makeItem = (i: number): Item =>
      vary === 'sprite'
        ? { kind: 'sprite', sprite: sprites[i]! }
        : {
            kind: 'shape',
            shape: vary === 'color' ? baseShape : shapes[i]!,
            color: vary === 'shape' ? baseColor : colors[i]!,
          };
    const bySymbol = new Map<string, Item>(symbols.map((s, i) => [s, makeItem(i)]));

    const full: Item[] = [];
    for (let r = 0; r < p.repeats; r++) {
      for (const s of pattern) {
        full.push(bySymbol.get(s)!);
      }
    }
    // Pridedam vieną daugiau — jį ir reikės atspėti (arba slepiam vidurį)
    full.push(bySymbol.get(pattern[0]!)!);

    const hideMiddle = rng.next() < p.hideMiddle;
    const hiddenIndex = hideMiddle ? rng.int(1, full.length - 2) : full.length - 1;
    const answer = full[hiddenIndex]!;
    const items: (Item | null)[] = full.map((it, i) => (i === hiddenIndex ? null : it));

    // Klaidingi variantai: kiti šablono elementai + atsitiktinis „šalutinis“
    const distractors: Item[] = [...bySymbol.values()].filter((it) => !sameItem(it, answer));
    while (distractors.length < p.options - 1) {
      const extra: Item =
        vary === 'sprite'
          ? { kind: 'sprite', sprite: rng.pick(SPRITE_IDS) }
          : { kind: 'shape', shape: rng.pick(SHAPE_IDS), color: rng.pick(COLOR_IDS) };
      if (!sameItem(extra, answer) && !distractors.some((d) => sameItem(d, extra))) {
        distractors.push(extra);
      }
    }
    const optionItems = rng.shuffle([answer, ...rng.sample(distractors, p.options - 1)]);
    const options: Option[] = optionItems.map((item, i) => ({ id: `o${i}`, item }));
    const correctId = options.find((o) => sameItem(o.item, answer))!.id;

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(hideMiddle ? PROMPT_MISSING : PROMPT_NEXT),
      visual: { kind: 'sequence', items },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: correctId },
    };
  },
  phrases() {
    return [PROMPT_NEXT, PROMPT_MISSING];
  },
};
