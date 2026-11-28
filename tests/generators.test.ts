import { describe, expect, it } from 'vitest';

import { COLORS, SHAPES, SPRITE_IDS, SPRITES } from '@/content/sprites';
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

/** Požymiai „Kuris kitoks?“ tikrinimui. */
const attrs = (i: Item): string[] =>
  i.kind === 'shape'
    ? [`s:${i.shape}`, `c:${i.color}`]
    : i.kind === 'sprite'
      ? [`k:${SPRITES[i.sprite].category}`, `u:${Boolean(i.upsideDown)}`]
      : [];

// ar `x` vienintelis išsiskiria: visi kiti vienodi pagal kažkurį požymį, o x — kitoks
const stands = (x: Item, rest: Item[]) =>
  attrs(x).some((_, k) => {
    const vals = rest.map((r) => attrs(r)[k]);
    return vals.every((v) => v === vals[0]) && attrs(x)[k] !== vals[0];
  });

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

  it('skaičiavimas: teisingas variantas = klausiamų objektų skaičius (ir tarp kitokių)', () => {
    const gen = GENERATORS.find((g) => g.id === 'count-objects')!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
          throw new Error();
        }
        let expected: number;
        if (t.visual.kind === 'group') {
          expected = t.visual.count;
        } else if (t.visual.kind === 'scatter') {
          // klausiamas objektas — iš „Kiek <kilm. dgs.>?“
          const asked = SPRITE_IDS.find(
            (id) => t.prompt.text === `Kiek ${SPRITES[id].noun.genPl}?`,
          );
          expect(asked).toBeDefined();
          const sprites = t.visual.items.map((x) =>
            x.item.kind === 'sprite' ? x.item.sprite : '',
          );
          expected = sprites.filter((s) => s === asked).length;
          expect(new Set(sprites).size, 'mišrioje bent dvi rūšys').toBeGreaterThan(1);
          expect(sprites.length).toBeLessThanOrEqual(20);
        } else {
          throw new Error('netikėtas vaizdas');
        }
        const optionId = t.solution.optionId;
        expect(numValue(t.interaction.options.find((o) => o.id === optionId)!.item)).toBe(expected);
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

  it('palyginimas: skirtumas lygio ribose (L1 ne „5 prieš 1“)', () => {
    const gen = GENERATORS.find((g) => g.id === 'compare-groups')!;
    for (const seed of SEEDS) {
      const t = gen.generate(seed, 1);
      if (t.visual.kind !== 'compare') {
        throw new Error();
      }
      const d = Math.abs(t.visual.left.count - t.visual.right.count);
      expect(d).toBeGreaterThanOrEqual(2);
      expect(d).toBeLessThanOrEqual(3);
    }
  });

  it('rask figūras: pažymėti lygiai tie, kurie atitinka visas savybes iš užduoties', () => {
    const gen = GENERATORS.find((g) => g.id === 'find-shapes')!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.visual.kind !== 'scatter' || t.solution.kind !== 'multiSelect') {
          throw new Error();
        }
        const want = t.visual.items.filter(({ item }) => {
          if (item.kind !== 'shape') {
            return false;
          }
          const s = SHAPES[item.shape];
          const g = s.noun.gender;
          return (
            t.prompt.text.endsWith(` ${s.accusativePl}.`) &&
            (t.prompt.text.split(' ').length === 3 ||
              t.prompt.text.includes(` ${COLORS[item.color].accPl[g]} `))
          );
        });
        expect(t.solution.ids.toSorted()).toEqual(want.map((x) => x.id).toSorted());
        expect(t.solution.ids.length).toBeGreaterThan(0);
      }
    }
  });

  it('kuris skaičius didesnis: teisingas = didžiausias / mažiausias, skaičiai skirtingi', () => {
    const gen = GENERATORS.find((g) => g.id === 'compare-numbers')!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
          throw new Error();
        }
        const vals = t.interaction.options.map((o) => numValue(o.item));
        const sid = t.solution.optionId;
        const chosen = numValue(t.interaction.options.find((o) => o.id === sid)!.item);
        const more = /didesnis|didžiausias/.test(t.prompt.text);
        expect(chosen).toBe(more ? Math.max(...vals) : Math.min(...vals));
        expect(t.prompt.text.includes('džiausias') || t.prompt.text.includes('žiausias')).toBe(
          vals.length > 2,
        );
      }
    }
  });

  it('mini sudoku: trūkstamas skaičius = vienintelis nerodomas iš 1..N', () => {
    const gen = GENERATORS.find((g) => g.id === 'missing-in-set')!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (
          t.visual.kind !== 'sequence' ||
          t.interaction.kind !== 'dragToSlot' ||
          t.solution.kind !== 'dragToSlot'
        ) {
          throw new Error();
        }
        const shown = t.visual.items.filter((x) => x !== null).map((x) => numValue(x));
        const n = t.visual.items.length;
        const missing = Array.from({ length: n }, (_, i) => i + 1).filter(
          (v) => !shown.includes(v),
        );
        expect(missing).toHaveLength(1);
        const sid = t.solution.optionId;
        expect(numValue(t.interaction.options.find((o) => o.id === sid)!.item)).toBe(missing[0]);
      }
    }
  });

  it('kuris kitoks: tik teisingą išėmus likusieji vienodi pagal tą požymį, kuriuo jis skiriasi', () => {
    const gen = GENERATORS.find((g) => g.id === 'odd-one-out')!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
          throw new Error();
        }
        const opts = t.interaction.options;
        for (const o of opts) {
          const rest = opts.filter((r) => r.id !== o.id).map((r) => r.item);
          expect(stands(o.item, rest), `${t.id} ${o.id}`).toBe(o.id === t.solution.optionId);
        }
      }
    }
  });

  it('rask tokį patį: tik vienas variantas tapatus pavyzdžiui', () => {
    const gen = GENERATORS.find((g) => g.id === 'match-same')!;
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
        const target = JSON.stringify(t.visual.item);
        const same = t.interaction.options.filter((o) => JSON.stringify(o.item) === target);
        expect(same.map((o) => o.id)).toEqual([t.solution.optionId]);
        const all = t.interaction.options.map((o) => JSON.stringify(o.item));
        expect(new Set(all).size).toBe(all.length);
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
