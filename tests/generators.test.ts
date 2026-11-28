import { describe, expect, it } from 'vitest';

import { checkAnswer } from '@/engine/check';
import { GENERATORS } from '@/engine/generators';
import { audioKeyFor } from '@/engine/speech';
import type { Answer, Item, Task } from '@/engine/types';

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 104729 + 17);

/** Teisingas atsakymas iš sprendimo — tikrinam, kad checkAnswer jį priima. */
const answerFromSolution = (t: Task): Answer => {
  const s = t.solution;
  switch (s.kind) {
    case 'choice':
      return { kind: 'choice', optionId: s.optionId };
    case 'dragToSlot':
      return { kind: 'dragToSlot', optionId: s.optionId };
    case 'multiSelect':
      return { kind: 'multiSelect', selectedIds: s.ids };
    case 'sortToBins':
      return { kind: 'sortToBins', placement: s.placement };
  }
};

const numValue = (i: Item) => (i.kind === 'number' ? i.value : NaN);

describe.each(GENERATORS.map((g) => [g.id, g] as const))('%s', (_id, gen) => {
  const phrases = new Set(gen.phrases());

  it.each(gen.levels)('lygis %i: deterministinis, validus, atsakymas priimamas', (level) => {
    for (const seed of SEEDS) {
      const t = gen.generate(seed, level);
      // determinizmas
      expect(gen.generate(seed, level)).toEqual(t);
      // tekstas yra frazių sąraše → audio bus sugeneruotas
      expect(phrases.has(t.prompt.text), `trūksta frazės: "${t.prompt.text}"`).toBe(true);
      if (t.explain) {
        expect(phrases.has(t.explain.text), `trūksta frazės: "${t.explain.text}"`).toBe(true);
      }
      // teisingas atsakymas tikrai teisingas
      expect(checkAnswer(t, answerFromSolution(t)).correct).toBe(true);

      if (t.interaction.kind === 'choice' || t.interaction.kind === 'dragToSlot') {
        const ids = t.interaction.options.map((o) => o.id);
        expect(new Set(ids).size).toBe(ids.length); // unikalūs id
        const sol = t.solution as { optionId: string };
        expect(ids).toContain(sol.optionId);
        // neteisingas variantas atmetamas
        const wrong = ids.find((id) => id !== sol.optionId);
        if (wrong) {
          expect(checkAnswer(t, { kind: t.interaction.kind, optionId: wrong }).correct).toBe(false);
        }
        // skaičių variantai unikalūs
        const nums = t.interaction.options
          .map((o) => numValue(o.item))
          .filter((n) => !Number.isNaN(n));
        expect(new Set(nums).size).toBe(nums.length);
      }
    }
  });
});

describe('matematinis teisingumas', () => {
  it('sudėtis/atimtis/kiek trūksta: teisingas variantas atitinka lygybę', () => {
    for (const id of ['addition', 'subtraction', 'number-bonds']) {
      const gen = GENERATORS.find((g) => g.id === id)!;
      for (const level of gen.levels) {
        for (const seed of SEEDS) {
          const t = gen.generate(seed, level);
          if (
            t.visual.kind !== 'equation' ||
            t.interaction.kind !== 'dragToSlot' ||
            t.solution.kind !== 'dragToSlot'
          ) {
            throw new Error('netikėta forma');
          }
          const v = t.visual;
          expect(v.op === '+' ? v.left + v.right : v.left - v.right).toBe(v.result);
          expect(v.result).toBeGreaterThanOrEqual(0);
          const optionId = t.solution.optionId;
          const chosen = numValue(t.interaction.options.find((o) => o.id === optionId)!.item);
          expect(chosen).toBe(v[v.hidden]);
        }
      }
    }
  });

  it('skaičiavimas: teisingas variantas = objektų skaičius', () => {
    const gen = GENERATORS.find((g) => g.id === 'count-objects')!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (
          t.visual.kind !== 'group' ||
          t.interaction.kind !== 'choice' ||
          t.solution.kind !== 'choice'
        ) {
          throw new Error();
        }
        const optionId = t.solution.optionId;
        expect(numValue(t.interaction.options.find((o) => o.id === optionId)!.item)).toBe(
          t.visual.count,
        );
      }
    }
  });

  it('palyginimas: grupės niekada nelygios', () => {
    const gen = GENERATORS.find((g) => g.id === 'compare-groups')!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.visual.kind !== 'compare') {
          throw new Error();
        }
        expect(t.visual.left.count).not.toBe(t.visual.right.count);
      }
    }
  });
});

describe('audio raktai', () => {
  it('nėra kolizijų tarp skirtingų frazių', () => {
    const all = [...new Set(GENERATORS.flatMap((g) => g.phrases()))];
    const keys = new Map<string, string>();
    for (const p of all) {
      const k = audioKeyFor(p);
      const prev = keys.get(k);
      expect(prev === undefined || prev === p, `kolizija: "${prev}" vs "${p}"`).toBe(true);
      keys.set(k, p);
    }
  });
});
