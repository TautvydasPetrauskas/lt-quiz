import { SPRITE_IDS, SUBTRACT_FRIENDLY } from '@/content/sprites';

import { capitalize, numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { levelParams, numberOptions, range } from './helpers';

/**
 * Sudėtis ir atimtis. Lygiai pereina nuo objektų prie skaičių:
 *  1–2: tik paveikslėliai (vaikas skaičiuoja), 3: paveikslėliai + skaičiai, 4–5: tik skaičiai.
 */
type P = {
  maxResult: number;
  withSprites: boolean;
  options: number;
  hidden: ('result' | 'right')[];
};

const ADD_LEVELS: Record<number, P> = {
  1: { maxResult: 5, withSprites: true, options: 3, hidden: ['result'] },
  2: { maxResult: 10, withSprites: true, options: 3, hidden: ['result'] },
  3: { maxResult: 10, withSprites: true, options: 4, hidden: ['result'] },
  4: { maxResult: 10, withSprites: false, options: 4, hidden: ['result', 'right'] },
  5: { maxResult: 20, withSprites: false, options: 4, hidden: ['result', 'right'] },
};

const SUB_LEVELS: Record<number, P> = {
  1: { maxResult: 5, withSprites: true, options: 3, hidden: ['result'] },
  2: { maxResult: 10, withSprites: true, options: 3, hidden: ['result'] },
  3: { maxResult: 10, withSprites: true, options: 4, hidden: ['result'] },
  4: { maxResult: 10, withSprites: false, options: 4, hidden: ['result', 'right'] },
  5: { maxResult: 20, withSprites: false, options: 4, hidden: ['result', 'right'] },
};

const W = (n: number) => numberToWords(n);
export const addExplain = (a: number, b: number) => `${capitalize(W(a))} ir ${W(b)} – ${W(a + b)}.`;
export const subExplain = (a: number, b: number) =>
  `${capitalize(W(a))} atimti ${W(b)} – ${W(a - b)}.`;

const ADD_PROMPT = { result: 'Kiek bus kartu?', right: 'Kiek reikia pridėti?' } as const;
const SUB_PROMPT = { result: 'Kiek liko?', right: 'Kiek reikia atimti?' } as const;

export const addition: Generator = {
  id: 'addition',
  skillId: 'addition',
  title: 'Sudėtis',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(ADD_LEVELS, level, 'addition');
    const result = rng.int(2, p.maxResult);
    const left = rng.int(1, result - 1);
    const right = result - left;
    const hidden = rng.pick(p.hidden);
    const answer = hidden === 'result' ? result : right;
    const item: Item | undefined = p.withSprites
      ? { kind: 'sprite', sprite: rng.pick(SPRITE_IDS) }
      : undefined;
    const { options, correctId } = numberOptions(rng, answer, p.options, 0, p.maxResult);
    return {
      id: `addition:${seed}`,
      generatorId: 'addition',
      skillId: 'addition',
      level,
      seed,
      prompt: speak(ADD_PROMPT[hidden]),
      visual: { kind: 'equation', left, op: '+', right, result, item, hidden },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: correctId },
      explain: speak(addExplain(left, right)),
    };
  },
  phrases() {
    const out: string[] = Object.values(ADD_PROMPT);
    for (const a of range(0, 20)) {
      for (const b of range(0, 20 - a)) {
        out.push(addExplain(a, b));
      }
    }
    return out;
  },
};

export const subtraction: Generator = {
  id: 'subtraction',
  skillId: 'subtraction',
  title: 'Atimtis',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SUB_LEVELS, level, 'subtraction');
    const left = rng.int(2, p.maxResult);
    const right = rng.int(1, left - 1); // rezultatas ≥ 1 — „nieko neliko“ 5-mečiams painu
    const result = left - right;
    const hidden = rng.pick(p.hidden);
    const answer = hidden === 'result' ? result : right;
    const item: Item | undefined = p.withSprites
      ? { kind: 'sprite', sprite: rng.pick(SUBTRACT_FRIENDLY) }
      : undefined;
    const { options, correctId } = numberOptions(rng, answer, p.options, 0, p.maxResult);
    return {
      id: `subtraction:${seed}`,
      generatorId: 'subtraction',
      skillId: 'subtraction',
      level,
      seed,
      prompt: speak(SUB_PROMPT[hidden]),
      visual: {
        kind: 'equation',
        left,
        op: '-',
        right,
        result,
        item,
        hidden,
        animateRemoval: p.withSprites,
      },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: correctId },
      explain: speak(subExplain(left, right)),
    };
  },
  phrases() {
    const out: string[] = Object.values(SUB_PROMPT);
    for (const a of range(0, 20)) {
      for (const b of range(0, a)) {
        out.push(subExplain(a, b));
      }
    }
    return out;
  },
};
