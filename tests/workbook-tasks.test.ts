import { describe, expect, it } from 'vitest';

import { CATEGORIES, NEW_TOPICS, TOPICS } from '@/content/catalog';
import { getGenerator } from '@/engine/generators';
import type { Item, Level } from '@/engine/types';

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 3);
const LEVELS: Level[] = [1, 2, 3, 4, 5];

const key = (i: Item) => JSON.stringify(i);

describe('Kur suklydo: lygiai viena klaida, ne pirmame kartojime', () => {
  it.each(LEVELS)('lygis %i', (level) => {
    for (const seed of SEEDS) {
      const t = getGenerator('pattern-error').generate(seed, level);
      if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
        throw new Error('netikėta');
      }
      const items = t.interaction.options.map((o) => key(o.item));
      const sol = t.solution;
      const err = t.interaction.options.findIndex((o) => o.id === sol.optionId);
      // randam mažiausią periodą, kuriam visi (išskyrus klaidą) tinka, ir kiekvienoje klasėje ≥ 2 teisingi
      const period = [1, 2, 3, 4].find((p) =>
        items.every(
          (it, i) => i === err || items.every((jt, j) => j === err || j % p !== i % p || jt === it),
        ),
      );
      expect(period, `seed ${seed}`).toBeDefined();
      const same = items.filter((it, j) => j !== err && j % period! === err % period!);
      expect(same.length).toBeGreaterThanOrEqual(2);
      expect(same.every((s) => s !== items[err])).toBe(true);
      expect(err).toBeGreaterThanOrEqual(period!);
    }
  });
});

describe('Sudėtis ir atimtis: skaičių laiptai (iki 5 → iki 10 → iki 20 → per dešimtį)', () => {
  it.each(['addition', 'subtraction'])('%s', (id) => {
    for (const level of LEVELS) {
      for (const seed of SEEDS) {
        const t = getGenerator(id).generate(seed, level);
        if (t.visual.kind !== 'equation') {
          throw new Error('netikėta');
        }
        const v = t.visual;
        const big = Math.max(v.left, v.right, v.result);
        expect(v.op === '+' ? v.left + v.right : v.left - v.right).toBe(v.result);
        expect(v.result).toBeGreaterThan(0);
        expect(big).toBeLessThanOrEqual([5, 10, 10, 20, 20][level - 1]!);
        // paveikslėliai tik ★–★★
        expect(Boolean(v.item)).toBe(level <= 2);
        const units = (n: number) => n % 10;
        if (level === 4) {
          // be perėjimo per dešimtį
          expect(big).toBeGreaterThan(10);
          expect(
            v.op === '+' ? units(v.left) + units(v.right) <= 9 : units(v.left) >= units(v.right),
          ).toBe(true);
        }
        if (level === 5) {
          // per dešimtį
          expect(
            v.op === '+'
              ? v.result > 10 && v.left < 10 && v.right < 10
              : v.left > 10 && v.result < 10,
          ).toBe(true);
        }
      }
    }
  });
});

describe('Kategorijos temų ekrane', () => {
  it('kiekviena kortelė lygiai vienoje kategorijoje', () => {
    const all = CATEGORIES.flatMap((c) => [...c.cards]);
    const expected = [...TOPICS, ...NEW_TOPICS].map((t) => t.id).concat('piesti');
    expect(all.toSorted()).toEqual(expected.toSorted());
  });
});
