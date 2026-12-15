import { numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams, numberOptions, range } from './helpers';

const ID = 'find-number';

const LEVELS: Record<number, { min: number; max: number; options: number }> = {
  1: { min: 1, max: 5, options: 3 },
  2: { min: 1, max: 10, options: 3 },
  // laipteliai švelnūs (founderis 2026-12-14: „iki 10 gerai, paskui staiga sunku“): 10 → 12 → 15 → 20
  3: { min: 0, max: 12, options: 4 },
  4: { min: 8, max: 15, options: 4 },
  5: { min: 0, max: 20, options: 5 },
};

const prompt = (n: number) => `Rask skaičių ${numberToWords(n)}.`;

export const findNumber: Generator = {
  id: ID,
  skillId: 'number-recognition',
  title: 'Atpažink skaičių',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const target = rng.int(p.min, p.max);
    const { options, correctId } = numberOptions(rng, target, p.options, p.min, p.max);
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(target)),
      visual: { kind: 'none' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: correctId },
      variety: String(target),
    };
  },
  phrases() {
    return range(0, 20).map(prompt);
  },
};
