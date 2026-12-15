import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option } from '../types';
import { levelParams, num } from './helpers';

const ID = 'compare-numbers';

/**
 * „Kuris skaičius didesnis?“ — skaičiai be objektų (abstraktus palyginimas, po `compare-groups`).
 * L1–2: du skaičiai, aiškus skirtumas (≥ 2). L3–4: trys. L5: keturi artimi skaičiai (10–20, „langas“ 5).
 * Nuo L2 klausiama ir „mažesnis“. Kai skaičių > 2 — „didžiausias / mažiausias“.
 */
const LEVELS: Record<
  number,
  { count: number; min: number; max: number; minGap: number; window?: number; askLess: boolean }
> = {
  1: { count: 2, min: 1, max: 5, minGap: 2, askLess: false },
  2: { count: 2, min: 1, max: 10, minGap: 2, askLess: true },
  // 10 → 12 → 15 → 20 (founderis 2026-12-14: po dešimties buvo staigus šuolis)
  3: { count: 3, min: 0, max: 12, minGap: 1, askLess: true },
  4: { count: 3, min: 5, max: 15, minGap: 1, askLess: true },
  5: { count: 4, min: 10, max: 20, minGap: 1, window: 5, askLess: true },
};

const prompt = (more: boolean, count: number) =>
  count === 2
    ? `Kuris skaičius ${more ? 'didesnis' : 'mažesnis'}?`
    : `Kuris skaičius ${more ? 'didžiausias' : 'mažiausias'}?`;

export const compareNumbers: Generator = {
  id: ID,
  skillId: 'comparing',
  title: 'Kuris skaičius didesnis',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const lo = p.window ? rng.int(p.min, p.max - p.window + 1) : p.min;
    const hi = p.window ? lo + p.window - 1 : p.max;
    // Atsitiktinai renkam, kol visi skirtumai ≥ minGap (deterministiška — tas pats rng)
    let values: number[] = [];
    for (let tries = 0; tries < 100; tries++) {
      values = rng.sample(
        Array.from({ length: hi - lo + 1 }, (_, i) => lo + i),
        p.count,
      );
      const sorted = values.toSorted((a, b) => a - b);
      if (sorted.every((v, i) => i === 0 || v - sorted[i - 1]! >= p.minGap)) {
        break;
      }
    }
    const more = p.askLess ? rng.next() < 0.5 : true;
    const answer = more ? Math.max(...values) : Math.min(...values);
    const options: Option[] = values.map((v, i) => ({ id: `o${i}`, item: num(v) }));
    const correctId = options[values.indexOf(answer)]!.id;
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(more, p.count)),
      visual: { kind: 'none' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: correctId },
    };
  },
  phrases() {
    return [true, false].flatMap((more) => [prompt(more, 2), prompt(more, 3)]);
  },
};
