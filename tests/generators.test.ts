import { describe, expect, it } from 'vitest';

import { DOT_PICTURES, minDotDistance } from '@/content/dots';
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
    case 'selectCount':
      return { kind: 'selectCount', selectedIds: s.validIds.slice(0, s.count) };
    case 'order':
      return { kind: 'order', ids: s.ids };
    case 'makeCount':
      return { kind: 'makeCount', count: s.count };
    case 'path':
      return { kind: 'path', cells: s.cells };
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

describe('nauji tipai: atsakymas teisingas iš esmės', () => {
  const gen = (id: string) => GENERATORS.find((g) => g.id === id)!;
  const each = (id: string, fn: (t: Task) => void) => {
    for (const level of gen(id).levels) {
      for (const seed of SEEDS) {
        fn(gen(id).generate(seed, level));
      }
    }
  };

  it('size-order: teisingas — didžiausias / mažiausias (arba surikiuota), dydžiai skirtingi', () => {
    each('size-order', (t) => {
      const scale = (i: Item) => (i.kind === 'sprite' ? (i.scale ?? 1) : NaN);
      if (t.interaction.kind === 'orderSlots' && t.solution.kind === 'order') {
        const opts = t.interaction.options;
        const seq = t.solution.ids.map((id) => scale(opts.find((o) => o.id === id)!.item));
        const up = t.prompt.text.includes('nuo mažiausi');
        expect(seq).toEqual(seq.toSorted((a, b) => (up ? a - b : b - a)));
        expect(new Set(seq).size).toBe(opts.length);
        return;
      }
      if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
        throw new Error();
      }
      const scales = t.interaction.options.map((o) => scale(o.item));
      expect(new Set(scales).size).toBe(scales.length);
      const optionId = t.solution.optionId;
      const chosen = scale(t.interaction.options.find((o) => o.id === optionId)!.item);
      const big = /didesn|didžiausi/.test(t.prompt.text);
      expect(chosen).toBe(big ? Math.max(...scales) : Math.min(...scales));
    });
  });

  it('tap-n-objects: tinkamų yra daugiau nei N, kitokių pažymėti negalima', () => {
    each('tap-n-objects', (t) => {
      if (t.solution.kind !== 'selectCount' || t.visual.kind !== 'scatter') {
        throw new Error();
      }
      const { validIds, count } = t.solution;
      expect(validIds.length).toBeGreaterThan(count);
      const other = t.visual.items.find((x) => !validIds.includes(x.id));
      const few = validIds.slice(0, count - 1);
      const many = validIds.slice(0, count + 1);
      expect(checkAnswer(t, { kind: 'selectCount', selectedIds: few }).correct).toBe(false);
      expect(checkAnswer(t, { kind: 'selectCount', selectedIds: many }).correct).toBe(false);
      if (other) {
        const mixed = [...validIds.slice(0, count - 1), other.id];
        expect(checkAnswer(t, { kind: 'selectCount', selectedIds: mixed }).correct).toBe(false);
      }
    });
  });

  it('ordinal-position: teisingas variantas stovi klausiamoje vietoje', () => {
    const POS: Record<string, (n: number) => number> = {
      pirmas: () => 0,
      antras: () => 1,
      trečias: () => 2,
      ketvirtas: () => 3,
      penktas: () => 4,
      paskutinis: (n) => n - 1,
      priešpaskutinis: (n) => n - 2,
    };
    each('ordinal-position', (t) => {
      if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
        throw new Error();
      }
      const word = t.prompt.text.replace('Kas eilėje ', '').replace('?', '');
      const n = t.interaction.options.length;
      const index = t.interaction.options.findIndex(
        (o) => o.id === (t.solution as { optionId: string }).optionId,
      );
      expect(index).toBe(POS[word]!(n));
      const sprites = t.interaction.options.map((o) =>
        o.item.kind === 'sprite' ? o.item.sprite : '',
      );
      expect(new Set(sprites).size).toBe(n);
    });
  });

  it('shadow-match: šešėlis yra tarp variantų, variantai skirtingi', () => {
    each('shadow-match', (t) => {
      if (
        t.visual.kind !== 'group' ||
        t.visual.item.kind !== 'sprite' ||
        t.interaction.kind !== 'choice' ||
        t.solution.kind !== 'choice'
      ) {
        throw new Error();
      }
      const target = t.visual.item.sprite;
      const optionId = t.solution.optionId;
      const chosen = t.interaction.options.find((o) => o.id === optionId)!.item;
      expect(chosen).toEqual({ kind: 'sprite', sprite: target });
      const sprites = t.interaction.options.map((o) =>
        o.item.kind === 'sprite' ? o.item.sprite : '',
      );
      expect(new Set(sprites).size).toBe(sprites.length);
    });
  });
});

describe('sujunk taškus ir įdėk tiek', () => {
  it('connect-dots: skaičiai iš eilės, ≤ 20, taškai toli vienas nuo kito, tvarka pagal skaičių', () => {
    const gen = GENERATORS.find((g) => g.id === 'connect-dots')!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'connectDots' || t.solution.kind !== 'order') {
          throw new Error();
        }
        const dots = t.interaction.dots;
        const byId = new Map(dots.map((d) => [d.id, d]));
        const labels = t.solution.ids.map((id) => byId.get(id)!.label);
        expect(labels).toEqual(labels.map((_, i) => labels[0]! + i));
        expect(labels.at(-1)).toBeLessThanOrEqual(20);
        expect(minDotDistance(dots.map((d) => [d.x, d.y]))).toBeGreaterThanOrEqual(28);
        // neteisinga tvarka atmetama
        const swapped = [...t.solution.ids].reverse();
        expect(checkAnswer(t, { kind: 'order', ids: swapped }).correct).toBe(false);
      }
    }
  });

  it('visi taškų paveikslėliai: ≥ 28 tarp taškų, koordinatės 0–100', () => {
    for (const p of DOT_PICTURES) {
      expect({ id: p.id, d: minDotDistance(p.points) >= 28 }).toEqual({ id: p.id, d: true });
      expect(p.points.flat().every((v) => v >= 0 && v <= 100)).toBe(true);
    }
  });

  it('make-count: atsakymas = skaičius ant stogo, telpa namelyje', () => {
    const gen = GENERATORS.find((g) => g.id === 'make-count')!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'makeCount' || t.solution.kind !== 'makeCount') {
          throw new Error();
        }
        expect(t.solution.count).toBe(t.interaction.roof);
        expect(t.interaction.roof).toBeLessThanOrEqual(t.interaction.max);
        expect(checkAnswer(t, { kind: 'makeCount', count: t.interaction.roof + 1 }).correct).toBe(
          false,
        );
      }
    }
  });
});

describe('skaičių labirintas', () => {
  it('kelias taisyklingas, be trumpinimų; kitur reikiamo skaičiaus nėra (išskyrus L5 aklavietes)', () => {
    const gen = GENERATORS.find((g) => g.id === 'number-maze')!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'gridPath' || t.solution.kind !== 'path') {
          throw new Error();
        }
        const g = t.interaction;
        const path = t.solution.cells;
        const targets = g.cells.flatMap((v, i) => (v === g.target ? [i] : []));
        const extra = targets.filter((i) => !path.includes(i));
        expect(extra.length).toBeLessThanOrEqual(level === 5 ? 2 : 0);
        // trumpinimų nėra: du kelio langeliai liečiasi tik jei eina iš eilės
        const adj = (a: number, b: number) =>
          (Math.abs(a - b) === 1 && Math.floor(a / g.cols) === Math.floor(b / g.cols)) ||
          Math.abs(a - b) === g.cols;
        path.forEach((a, i) =>
          path.forEach((b, j) => {
            if (Math.abs(i - j) > 1) {
              expect(adj(a, b)).toBe(false);
            }
          }),
        );
        // pertrauktas kelias atmetamas
        expect(checkAnswer(t, { kind: 'path', cells: path.slice(1) }).correct).toBe(false);
        expect(g.cols).toBeLessThanOrEqual(5);
        expect(g.rows).toBeLessThanOrEqual(4);
      }
    }
  });
});
