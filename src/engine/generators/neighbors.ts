import { capitalize, numberToWordsAcc, numberToWordsGen } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Visual } from '../types';
import { levelParams, num, numberOptions, range } from './helpers';

const ID = 'number-neighbors';

/**
 * Užduočių rūšys (`modes`):
 *  - `line`   — skaičių tiesė su tuščia vieta (1, 2, □, 4)
 *  - `back`   — seka **atgal** (5, 4, □, 2) — sunkiau, vaikai įpratę skaičiuoti pirmyn
 *  - `after`  — „Koks skaičius eina po penkių?“ (5, □)
 *  - `before` — „Koks skaičius eina prieš penkis?“ (□, 5) — sunkiausia: reikia skaičiuoti atgal
 * span — kiek skaičių rodoma sekoje. hide — kurį slepiam: vidurį (lengviau) ar bet kurį.
 * L1 tik `line`, kad pirmoji pažintis būtų paprasta; nuo L3 visos rūšys.
 */
type Mode = 'line' | 'back' | 'after' | 'before';
const LEVELS: Record<
  number,
  { min: number; max: number; span: number; hide: 'middle' | 'any'; options: number; modes: Mode[] }
> = {
  1: { min: 1, max: 5, span: 3, hide: 'middle', options: 3, modes: ['line'] },
  2: { min: 1, max: 10, span: 3, hide: 'middle', options: 3, modes: ['line', 'line', 'after'] },
  // 10 → 12 → 15 → 20 (founderis 2026-12-14: po dešimties buvo staigus šuolis)
  3: {
    min: 0,
    max: 12,
    span: 4,
    hide: 'any',
    options: 4,
    modes: ['line', 'back', 'after', 'before'],
  },
  4: {
    min: 5,
    max: 15,
    span: 5,
    hide: 'any',
    options: 4,
    modes: ['line', 'back', 'after', 'before'],
  },
  5: {
    min: 0,
    max: 20,
    span: 5,
    hide: 'any',
    options: 5,
    modes: ['back', 'after', 'before', 'line'],
  },
};

const PROMPT = 'Kurio skaičiaus trūksta?';
const afterPrompt = (n: number) => `Koks skaičius eina po ${numberToWordsGen(n)}?`;
const beforePrompt = (n: number) => `Koks skaičius eina prieš ${numberToWordsAcc(n)}?`;

export const numberNeighbors: Generator = {
  id: ID,
  skillId: 'number-order',
  title: 'Kurio skaičiaus trūksta',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const mode = rng.pick(p.modes);

    let answer: number;
    let visual: Visual;
    let text = PROMPT;
    if (mode === 'after' || mode === 'before') {
      const n = mode === 'after' ? rng.int(p.min, p.max - 1) : rng.int(p.min + 1, p.max);
      answer = mode === 'after' ? n + 1 : n - 1;
      text = mode === 'after' ? afterPrompt(n) : beforePrompt(n);
      visual = { kind: 'sequence', items: mode === 'after' ? [num(n), null] : [null, num(n)] };
    } else {
      const from = rng.int(p.min, p.max - p.span + 1);
      const to = from + p.span - 1;
      answer = p.hide === 'middle' ? from + Math.floor(p.span / 2) : rng.int(from, to);
      visual =
        mode === 'line'
          ? { kind: 'numberLine', from, to, hiddenValue: answer }
          : {
              kind: 'sequence',
              items: range(0, p.span - 1).map((k): Item | null => {
                const v = to - k; // atgal: to, to−1, …, from
                return v === answer ? null : num(v);
              }),
            };
    }
    const { options, correctId } = numberOptions(rng, answer, p.options, p.min, p.max);
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(capitalize(text)),
      visual,
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: correctId },
    };
  },
  phrases() {
    return [PROMPT, ...range(0, 19).map(afterPrompt), ...range(1, 20).map(beforePrompt)];
  },
};
