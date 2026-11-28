import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams, numberOptions } from './helpers';

const ID = 'number-neighbors';

/** span — kiek skaičių rodoma tiesėje. hide — kurį slepiam: vidurį (lengviau) ar bet kurį. */
const LEVELS: Record<
  number,
  { min: number; max: number; span: number; hide: 'middle' | 'any'; options: number }
> = {
  1: { min: 1, max: 5, span: 3, hide: 'middle', options: 3 },
  2: { min: 1, max: 10, span: 3, hide: 'middle', options: 3 },
  3: { min: 0, max: 10, span: 5, hide: 'any', options: 4 },
  4: { min: 5, max: 20, span: 5, hide: 'any', options: 4 },
  5: { min: 0, max: 20, span: 5, hide: 'any', options: 5 },
};

const PROMPT = 'Kurio skaičiaus trūksta?';

export const numberNeighbors: Generator = {
  id: ID,
  skillId: 'number-order',
  title: 'Kurio skaičiaus trūksta',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const from = rng.int(p.min, p.max - p.span + 1);
    const to = from + p.span - 1;
    const hiddenValue = p.hide === 'middle' ? from + Math.floor(p.span / 2) : rng.int(from, to);
    const { options, correctId } = numberOptions(rng, hiddenValue, p.options, p.min, p.max);
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(PROMPT),
      visual: { kind: 'numberLine', from, to, hiddenValue },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: correctId },
    };
  },
  phrases() {
    return [PROMPT];
  },
};
