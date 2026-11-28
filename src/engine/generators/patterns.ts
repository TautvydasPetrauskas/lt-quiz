import { COLOR_IDS, SHAPE_IDS, type ColorId, type ShapeId } from '@/content/sprites';

import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams } from './helpers';

const ID = 'patterns';

/**
 * Dėsningumai: AB, AAB, ABB, ABC. Kinta spalva (lengviau) arba forma, vėliau abu.
 * L5: trūksta ne paskutinio, o vidurinio elemento.
 */
const LEVELS: Record<
  number,
  {
    patterns: string[];
    vary: ('color' | 'shape' | 'both')[];
    repeats: number;
    options: number;
    hideMiddle: boolean;
  }
> = {
  1: { patterns: ['AB'], vary: ['color'], repeats: 3, options: 2, hideMiddle: false },
  2: {
    patterns: ['AB', 'AAB'],
    vary: ['color', 'shape'],
    repeats: 2,
    options: 3,
    hideMiddle: false,
  },
  3: {
    patterns: ['AAB', 'ABB', 'ABC'],
    vary: ['color', 'shape'],
    repeats: 2,
    options: 3,
    hideMiddle: false,
  },
  4: {
    patterns: ['ABC', 'AABB', 'ABB'],
    vary: ['shape', 'both'],
    repeats: 2,
    options: 4,
    hideMiddle: false,
  },
  5: {
    patterns: ['ABC', 'AABB', 'ABAC'],
    vary: ['both'],
    repeats: 2,
    options: 4,
    hideMiddle: true,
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
    const bySymbol = new Map<string, Item>(
      symbols.map((s, i) => [
        s,
        {
          kind: 'shape',
          shape: vary === 'color' ? baseShape : (shapes[i] as ShapeId),
          color: vary === 'shape' ? baseColor : (colors[i] as ColorId),
        },
      ]),
    );

    const full: Item[] = [];
    for (let r = 0; r < p.repeats; r++) {
      for (const s of pattern) {
        full.push(bySymbol.get(s)!);
      }
    }
    // Pridedam vieną daugiau — jį ir reikės atspėti (arba slepiam vidurį)
    full.push(bySymbol.get(pattern[0]!)!);

    const hiddenIndex = p.hideMiddle ? rng.int(1, full.length - 2) : full.length - 1;
    const answer = full[hiddenIndex]!;
    const items: (Item | null)[] = full.map((it, i) => (i === hiddenIndex ? null : it));

    // Klaidingi variantai: kiti šablono elementai + atsitiktinis „šalutinis“
    const distractors: Item[] = [...bySymbol.values()].filter((it) => !sameItem(it, answer));
    while (distractors.length < p.options - 1) {
      const extra: Item = { kind: 'shape', shape: rng.pick(SHAPE_IDS), color: rng.pick(COLOR_IDS) };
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
      prompt: speak(p.hideMiddle ? PROMPT_MISSING : PROMPT_NEXT),
      visual: { kind: 'sequence', items },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: correctId },
    };
  },
  phrases() {
    return [PROMPT_NEXT, PROMPT_MISSING];
  },
};
