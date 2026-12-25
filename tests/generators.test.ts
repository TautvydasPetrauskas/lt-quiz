import { describe, expect, it } from 'vitest';

import { BODY_REGIONS, type BodyPart } from '@/content/body';
import { CARD_IMAGES } from '@/content/card-images';
import { NEW_TOPICS, SKILLS, skillsForTopic, TOPICS } from '@/content/catalog';
import { DOT_PICTURES, minDotDistance } from '@/content/dots';
import { COLOR_IDS, COLORS, SHAPES, SPRITE_IDS, SPRITES } from '@/content/sprites';
import {
  PICTURES_MONO,
  PICTURES_SMALL,
  PICTURES_TOP_BOTTOM,
  PICTURES_TWO,
} from '@/content/symmetry';
import {
  checkAnswer,
  cubeLanding,
  inMirrorFill,
  mirrorDone,
  mirrorFillCells,
  mirrorIndex,
  mirrorStep,
  pairStep,
  payStep,
  payWay,
} from '@/engine/check';
import { GENERATORS, getGenerator } from '@/engine/generators';
import { addExplain, subExplain } from '@/engine/generators/arithmetic';
import { SEQUENCE_STORIES } from '@/engine/generators/sequence-order';
import { hundredPath } from '@/engine/help';
import { hourWord, numberToWords } from '@/engine/lt';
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
    case 'pay':
      return { kind: 'pay', coins: Array.from({ length: s.price }, () => 1) };
    case 'payTwice': {
      const money = t.interaction.kind === 'payTwice' ? t.interaction.money : [];
      const first = payWay(s.price, money);
      return { kind: 'payTwice', first, second: payWay(s.price, money, first) };
    }
    case 'pairs': {
      // godžiai sujungiam papildomas poras
      const cards = t.interaction.kind === 'pairs' ? [...t.interaction.cards] : [];
      const pairs: [string, string][] = [];
      while (pairs.length < s.pairs) {
        const a = cards.shift()!;
        const i = cards.findIndex((c) => c.value + a.value === s.target);
        if (i >= 0) {
          pairs.push([a.id, cards[i]!.id]);
          cards.splice(i, 1);
        }
      }
      return { kind: 'pairs', pairs };
    }
    case 'hop':
      return { kind: 'hop', value: s.value };
    case 'mirror':
      return { kind: 'mirror', cells: s.cells };
    case 'tangram':
      return { kind: 'tangram', placement: s.placement };
    case 'tapPart':
      return {
        kind: 'tapPart',
        region: BODY_REGIONS.find((r) => r.parts.includes(s.part as BodyPart))!.id,
      };
    case 'program':
      return { kind: 'program', steps: s.steps };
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

  it.each(gen.levels)(
    'lygis %i: deterministinis, validus, atsakymas priimamas',
    (level) => {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        // determinizmas
        expect(gen.generate(seed, level)).toEqual(t);
        // tekstas yra frazių sąraše → audio bus sugeneruotas
        expect(phrases.has(t.prompt.text), `trūksta frazės: "${t.prompt.text}"`).toBe(true);
        if (t.explain) {
          expect(phrases.has(t.explain.text), `trūksta frazės: "${t.explain.text}"`).toBe(true);
        }
        if (t.again) {
          expect(phrases.has(t.again.text), `trūksta frazės: "${t.again.text}"`).toBe(true);
        }
        // teisingas atsakymas tikrai teisingas
        expect(checkAnswer(t, answerFromSolution(t)).correct).toBe(true);
        // užuomina pagal klaidą: tik klaidingiems variantams, žodis yra ekrane, frazė įgarsinta
        for (const [optionId, h] of Object.entries(t.wrongHints ?? {})) {
          expect((t.solution as { optionId?: string }).optionId).not.toBe(optionId);
          expect(phrases.has(h.say.text), `trūksta frazės: "${h.say.text}"`).toBe(true);
          expect(t.visual.kind === 'word' && t.visual.text.split(' ')).toContain(h.mark);
        }

        if (t.interaction.kind === 'choice' || t.interaction.kind === 'dragToSlot') {
          const ids = t.interaction.options.map((o) => o.id);
          expect(new Set(ids).size).toBe(ids.length); // unikalūs id
          const sol = t.solution as { optionId: string };
          expect(ids).toContain(sol.optionId);
          // neteisingas variantas atmetamas
          const wrong = ids.find((id) => id !== sol.optionId);
          if (wrong) {
            expect(checkAnswer(t, { kind: t.interaction.kind, optionId: wrong }).correct).toBe(
              false,
            );
          }
          // skaičių variantai unikalūs
          const nums = t.interaction.options
            .map((o) => numValue(o.item))
            .filter((n) => !Number.isNaN(n));
          expect(new Set(nums).size).toBe(nums.length);
        }
      }
      // dėlionės L5 tikrinimas (ar sudėliojimas uždengia siluetą) lėtas — apkrautame kompiuteryje viršydavo 5 s
    },
    30_000,
  );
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

  it('palyginimas: po lygiai tik kai yra „=“ variantas, ir tada atsakymas „=“', () => {
    const gen = GENERATORS.find((g) => g.id === 'compare-groups')!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (
          t.visual.kind !== 'compare' ||
          t.interaction.kind !== 'choice' ||
          t.solution.kind !== 'choice'
        ) {
          throw new Error();
        }
        const hasEqual = t.interaction.options.some((o) => o.id === 'equal');
        const same = t.visual.left.count === t.visual.right.count;
        expect(hasEqual).toBe(level >= 3);
        expect(t.solution.optionId === 'equal').toBe(same);
        if (same) {
          expect(hasEqual).toBe(true);
        }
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

  it('size-order (Kam kuris tinka?): daiktas tokio pat dydžio kaip klausiamas meškiukas', () => {
    each('size-order', (t) => {
      const scale = (i: Item | null) => (i?.kind === 'sprite' ? (i.scale ?? 1) : NaN);
      if (
        t.interaction.kind !== 'choice' ||
        t.solution.kind !== 'choice' ||
        t.visual.kind !== 'sequence'
      ) {
        throw new Error();
      }
      const bears = t.visual.items.map(scale);
      // meškiukai — nuo mažiausio iki didžiausio, tiek pat kiek daiktų, visi dydžiai skirtingi
      expect(bears).toEqual(bears.toSorted((a, b) => a - b));
      const scales = t.interaction.options.map((o) => scale(o.item));
      expect(scales.toSorted((a, b) => a - b)).toEqual(bears);
      expect(new Set(scales).size).toBe(scales.length);
      const optionId = t.solution.optionId;
      const chosen = scale(t.interaction.options.find((o) => o.id === optionId)!.item);
      const want = t.prompt.text.includes('mažasis')
        ? bears[0]
        : t.prompt.text.includes('didysis')
          ? bears.at(-1)
          : bears[1];
      expect(chosen).toBe(want);
    });
  });

  it('shop-afford: teisinga prekė kainuoja lygiai tiek, kiek monetų; teisinga ne visada toje pačioje vietoje', () => {
    for (const level of gen('shop-afford').levels) {
      const ranks = new Set<number>();
      for (const seed of SEEDS) {
        const t = gen('shop-afford').generate(seed, level);
        if (
          t.visual.kind !== 'coins' ||
          t.interaction.kind !== 'choice' ||
          t.solution.kind !== 'choice'
        ) {
          throw new Error();
        }
        const sum = t.visual.coins.reduce((a, b) => a + b, 0);
        expect(t.visual.coins.length).toBeGreaterThanOrEqual(2);
        const prices = t.interaction.options.map((o) =>
          o.item.kind === 'sprite' ? o.item.price! : NaN,
        );
        expect(new Set(prices).size).toBe(3);
        const sol = t.solution;
        const right = t.interaction.options.findIndex((o) => o.id === sol.optionId);
        expect(prices[right]).toBe(sum);
        ranks.add(prices.toSorted((a, b) => a - b).indexOf(sum));
      }
      // mažiausia, vidurinė ir didžiausia — visos pasitaiko (nėra triuko)
      expect(ranks.size).toBe(3);
    }
  });

  it('clock: teisingas variantas rodo tą laiką, kurį sako balsas; variantai skirtingi', () => {
    each('clock', (t) => {
      if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
        throw new Error();
      }
      const sol = t.solution;
      const right = t.interaction.options.find((o) => o.id === sol.optionId)!.item;
      const keys = t.interaction.options.map((o) => JSON.stringify(o.item));
      expect(new Set(keys).size).toBe(3);
      const shown = t.visual.kind === 'group' ? t.visual.item : null;
      if (right.kind === 'clock') {
        // find: balse — ta valanda (pusė → kita valanda kilmininku)
        const h = right.minute === 30 ? (right.hour % 12) + 1 : right.hour;
        expect(t.prompt.text).toContain(right.minute === 30 ? 'pusę' : 'valandą');
        expect(t.explain?.text.toLowerCase()).toContain(
          hourWord(h, right.minute === 30 ? 'gen' : 'nom'),
        );
      } else if (right.kind === 'number' && shown?.kind === 'clock') {
        const k =
          ['vienos', 'dviejų', 'trijų'].findIndex((w) => t.prompt.text.includes(`po ${w}`)) + 1;
        expect(right.value).toBe(((shown.hour + k - 1) % 12) + 1);
      } else {
        throw new Error('netikėtas variantas');
      }
    });
  });

  it('number-line-hop: atsakymas = pradžia ± šuoliai, visi skaičiai tiesėje, kryptis pagal lygį', () => {
    each('number-line-hop', (t) => {
      if (t.interaction.kind !== 'hop' || t.solution.kind !== 'hop') {
        throw new Error();
      }
      const { from, to, start } = t.interaction;
      const end = t.solution.value;
      expect(to - from).toBe(10);
      expect(start).toBeGreaterThanOrEqual(from);
      expect(start).toBeLessThanOrEqual(to);
      expect(end).toBeGreaterThanOrEqual(from);
      expect(end).toBeLessThanOrEqual(to);
      expect(end).not.toBe(start);
      const hops = Math.abs(end - start);
      const dir = end > start ? 'pirmyn' : 'atgal';
      expect(t.prompt.text).toContain(dir);
      if (t.level <= 2) {
        expect(dir).toBe('pirmyn');
      }
      if (t.level === 3) {
        expect(dir).toBe('atgal');
      }
      if (t.level < 5) {
        expect(from).toBe(0);
      }
      // paaiškinimas — lygybė su tais pačiais skaičiais
      expect(t.explain?.text).toBe(
        dir === 'pirmyn' ? addExplain(start, hops) : subExplain(start, hops),
      );
    });
  });

  it('number-pairs: visada galima sujungti visas poras; kortelės be poros niekam netinka', () => {
    each('number-pairs', (t) => {
      if (t.interaction.kind !== 'pairs' || t.solution.kind !== 'pairs') {
        throw new Error();
      }
      const { target, pairs } = t.solution;
      const cards = t.interaction.cards;
      const fits = (c: (typeof cards)[number]) =>
        cards.some((o) => o.id !== c.id && o.value + c.value === target);
      const loners = cards.filter((c) => !fits(c));
      expect(cards.length - loners.length).toBe(pairs * 2);
      expect(loners.length).toBe(t.level === 5 ? 2 : 0);
      // bet kuri teisinga pora nepakenkia: kiekvienai vertei partnerių tiek pat
      for (const c of cards.filter(fits)) {
        const same = cards.filter((o) => o.value === c.value).length;
        const partners = cards.filter((o) => o.value === target - c.value).length;
        expect(c.value * 2 === target ? same % 2 : same - partners).toBe(0);
      }
      if (t.level === 4) {
        expect(new Set(cards.map((c) => c.show)).size).toBe(2);
      }
      // poros skirtingos, kai įmanoma (L3–5 iki 10 — visada)
      if (t.level >= 3) {
        const lows = cards.filter(fits).map((c) => Math.min(c.value, target - c.value));
        expect(new Set(lows).size).toBe(pairs);
      }
      expect(pairStep(t, cards[0]!.id, cards[0]!.id)).toBe(false);
    });
  });

  it('shop: kaina nesutampa su viena moneta ir ją galima sumokėti esamomis monetomis', () => {
    each('shop', (t) => {
      if (t.interaction.kind !== 'pay') {
        throw new Error();
      }
      const { price, coins } = t.interaction;
      expect(coins).not.toContain(price);
      // dinaminis patikrinimas: ar suma sudedama
      const can = [true, ...Array.from({ length: price }, () => false)];
      for (let s = 1; s <= price; s++) {
        can[s] = coins.some((c) => c <= s && can[s - c]);
      }
      expect(can[price]).toBe(true);
    });
  });

  it('make-count: L1–3 namelis, L4–5 „paspausk N“ — tinkamų daugiau nei N, kitokių pažymėti negalima', () => {
    each('make-count', (t) => {
      expect(t.interaction.kind).toBe(t.level <= 3 ? 'makeCount' : 'selectCount');
      if (t.level <= 3) {
        return;
      }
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

  it('ordinal-position: teisingas vagonėlis stovi klausiamoje vietoje nuo garvežio', () => {
    const POS: Record<string, (n: number) => number> = {
      pirmame: () => 0,
      antrame: () => 1,
      trečiame: () => 2,
      ketvirtame: () => 3,
      penktame: () => 4,
      paskutiniame: (n) => n - 1,
      priešpaskutiniame: (n) => n - 2,
    };
    const sides = new Set<string>();
    each('ordinal-position', (t) => {
      if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
        throw new Error();
      }
      const word = t.prompt.text.replace('Kas važiuoja ', '').replace(' vagonėlyje?', '');
      const n = t.interaction.options.length;
      // options[0] — prie garvežio (nepriklauso nuo to, kurioje pusėje garvežys)
      const index = t.interaction.options.findIndex(
        (o) => o.id === (t.solution as { optionId: string }).optionId,
      );
      expect(index).toBe(POS[word]!(n));
      const sprites = t.interaction.options.map((o) =>
        o.item.kind === 'sprite' ? o.item.sprite : '',
      );
      expect(new Set(sprites).size).toBe(n);
      if (t.level <= 2) {
        expect(t.interaction.engineSide).toBe('left');
      }
      sides.add(t.interaction.engineSide ?? 'left');
    });
    // founderis: „kartais iš vienos, kartais iš kitos pusės“
    expect(sides).toEqual(new Set(['left', 'right']));
  });

  it('ordinal-position: kiekviename lygyje kiekvienas vagonėlis kartais teisingas (auditas 2026-12-20)', () => {
    for (const level of gen('ordinal-position').levels) {
      const hit = new Set<string>();
      let n = 0;
      for (const seed of SEEDS) {
        const t = gen('ordinal-position').generate(seed, level);
        if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
          throw new Error();
        }
        n = t.interaction.options.length;
        hit.add(t.solution.optionId);
      }
      expect(hit.size, `lygis ${level}`).toBe(n);
    }
  });

  it.each(['addition', 'subtraction'])(
    '%s: teisingas ne per dažnai didžiausias ar mažiausias variantas (auditas 2026-12-20)',
    (id) => {
      for (const level of gen(id).levels) {
        let max = 0;
        let min = 0;
        for (const seed of SEEDS) {
          const t = gen(id).generate(seed, level);
          if (t.interaction.kind !== 'dragToSlot' || t.solution.kind !== 'dragToSlot') {
            throw new Error();
          }
          const { optionId } = t.solution;
          const vals = t.interaction.options.map((o) => numValue(o.item));
          const v = numValue(t.interaction.options.find((o) => o.id === optionId)!.item);
          max += v === Math.max(...vals) ? 1 : 0;
          min += v === Math.min(...vals) ? 1 : 0;
        }
        // 3 variantai: atsitiktinai ~⅓; buvo ★ sudėtis 54 %, ★ atimtis 41 %
        expect(max / SEEDS.length, `lygis ${level} didžiausias`).toBeLessThan(0.4);
        expect(min / SEEDS.length, `lygis ${level} mažiausias`).toBeLessThan(0.4);
      }
    },
  );

  it('shadow-match: vienas variantas tiksliai atitinka (forma IR kryptis), variantai skirtingi', () => {
    each('shadow-match', (t) => {
      if (
        t.visual.kind !== 'group' ||
        t.interaction.kind !== 'choice' ||
        t.solution.kind !== 'choice'
      ) {
        throw new Error();
      }
      // be šešėlio žymės — turi sutapti viskas: objektas, veidrodis, aukštyn kojom
      const bare = (i: Item) =>
        i.kind === 'sprite'
          ? `${i.sprite}|${i.mirrored ? 'm' : ''}|${i.upsideDown ? 'u' : ''}`
          : JSON.stringify(i);
      const optionId = t.solution.optionId;
      const opts = t.interaction.options;
      const top = t.visual.item;
      const chosen = opts.find((o) => o.id === optionId)!.item;
      expect(bare(chosen)).toBe(bare(top));
      const keys = opts.map((o) => bare(o.item));
      expect(new Set(keys).size).toBe(keys.length);
      // tik vienas atitinka
      expect(keys.filter((k) => k === bare(top))).toHaveLength(1);
      // šešėlis — arba viršuje, arba variantuose (atvirkščiai), ne abiejose
      const shadowTop = top.kind === 'sprite' && Boolean(top.silhouette);
      for (const o of opts) {
        expect(o.item.kind === 'sprite' && Boolean(o.item.silhouette)).toBe(!shadowTop);
      }
      expect(shadowTop).toBe(t.level !== 3 && t.level !== 5);
    });
  });
});

describe('sujunk taškus ir įdėk tiek', () => {
  it('connect-dots: skaičiai iš eilės (aukštyn / atgal / po du), ≤ 20, klaidinantys ne eilėje, taškai toli', () => {
    const gen = GENERATORS.find((g) => g.id === 'connect-dots')!;
    const steps = { 1: [1], 2: [1], 3: [1], 4: [-1], 5: [2] } as Record<number, number[]>;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'connectDots' || t.solution.kind !== 'order') {
          throw new Error();
        }
        const dots = t.interaction.dots;
        const byId = new Map(dots.map((d) => [d.id, d]));
        const labels = t.solution.ids.map((id) => byId.get(id)!.label);
        const step = steps[level]![0]!;
        expect(labels).toEqual(labels.map((_, i) => labels[0]! + i * step));
        expect(Math.max(...labels)).toBeLessThanOrEqual(20);
        expect(Math.min(...labels)).toBeGreaterThanOrEqual(1);
        // ★–★★ pradeda nuo vieno, ★★★ — ne nuo vieno, ★★★★ baigia vienu, ★★★★★ — po du nuo dviejų
        if (level <= 2) {
          expect(labels[0]).toBe(1);
        }
        if (level === 3) {
          expect(labels[0]).toBeGreaterThan(1);
        }
        if (level === 4) {
          expect(labels.at(-1)).toBe(1);
        }
        if (level === 5) {
          expect(labels[0]).toBe(2);
        }
        // klaidinantys: ne sprendime, skaičiai nesikartoja, nuo ★★★ yra bent vienas
        const solIds = t.solution.ids;
        const decoys = dots.filter((d) => !solIds.includes(d.id));
        expect(new Set(dots.map((d) => d.label)).size).toBe(dots.length);
        if (level < 3) {
          expect(decoys).toHaveLength(0);
        }
        if (level >= 3) {
          expect(decoys.length).toBeGreaterThanOrEqual(1);
        }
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
      // sujungus — tikras paveikslėlis, ne vien daugiakampis
      expect({ id: p.id, details: p.details.length > 0 }).toEqual({ id: p.id, details: true });
    }
  });

  it('make-count L1–3: atsakymas = skaičius ant stogo, telpa namelyje', () => {
    const gen = GENERATORS.find((g) => g.id === 'make-count')!;
    for (const level of gen.levels.filter((l) => l <= 3)) {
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

  it('labirintai įvairūs: skirtingi keliai ir 🐜/🧺 vietos (founderis 2026-11-29: „visi vienodi“)', () => {
    const gen = GENERATORS.find((g) => g.id === 'number-maze')!;
    for (const level of gen.levels) {
      const mazes = new Map<string, number>();
      const ends = new Set<string>();
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'gridPath' || t.solution.kind !== 'path') {
          throw new Error();
        }
        const key = `${t.interaction.start}:${t.solution.cells.join(',')}`;
        mazes.set(key, (mazes.get(key) ?? 0) + 1);
        ends.add(`${t.interaction.start}->${t.interaction.goal}`);
      }
      // nė vienas labirintas nepasikartoja dažniau nei ~7 % kartų
      expect(Math.max(...mazes.values())).toBeLessThanOrEqual(SEEDS.length * 0.07);
      expect(mazes.size).toBeGreaterThanOrEqual(SEEDS.length * (level === 1 ? 0.2 : 0.4));
      expect(ends.size).toBeGreaterThanOrEqual(10);
    }
  });
});

describe('Kas po ko?', () => {
  const gen = GENERATORS.find((g) => g.id === 'sequence-order')!;
  const storyOf = (id: string) => SEQUENCE_STORIES.find((s) => s.steps.includes(id as never))!;

  it('teisinga tvarka — pasakojimo tvarka; netinkantys iš kitos grupės; niekada jau surikiuota', () => {
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'orderSlots' || t.solution.kind !== 'order') {
          throw new Error();
        }
        const sprite = new Map(
          t.interaction.options.map((o) => [o.id, o.item.kind === 'sprite' ? o.item.sprite : '']),
        );
        const ids = t.solution.ids;
        const right = ids.map((id) => sprite.get(id)!);
        const story = storyOf(right[0]!);
        // pasakojimo eilės tvarka (3 iš 4 — be vieno, bet tvarka ta pati)
        const idx = right.map((s) => story.steps.indexOf(s as never));
        expect(idx.every((v, i) => v >= 0 && (i === 0 || v > idx[i - 1]!))).toBe(true);
        expect(right).toHaveLength(level <= 2 ? 3 : story.steps.length);
        // paveikslėliai unikalūs
        expect(new Set(sprite.values()).size).toBe(sprite.size);
        const extras = [...sprite.entries()].filter(([id]) => !ids.includes(id));
        expect(extras).toHaveLength(level === 4 ? 1 : level === 5 ? 5 - right.length : 0);
        for (const [, s] of extras) {
          expect(storyOf(s).group).not.toBe(story.group);
        }
        // pirmasis iš kairės ne visada teisingas — bet visa eilė niekada nesurikiuota
        const order = t.interaction.options.map((o) => o.id);
        expect(ids.every((id, i) => order[i] === id)).toBe(false);
      }
    }
  });
});

describe('paveikslėliai', () => {
  it('kiekviena temų kortelė turi paveikslėlio aprašą (card-images.ts → 10-paveiksleliai.md)', () => {
    const missing = [...TOPICS, ...NEW_TOPICS].filter((t) => !CARD_IMAGES[t.id]).map((t) => t.id);
    expect(missing).toEqual([]);
  });
});

describe('simetrija (mirror)', () => {
  const gen = GENERATORS.find((g) => g.id === 'mirror')!;
  const each = (fn: (t: Task, level: number) => void) => {
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        fn(gen.generate(seed, level), level);
      }
    }
  };
  const parts = (t: Task) => {
    if (t.interaction.kind !== 'mirror' || t.solution.kind !== 'mirror') {
      throw new Error('netikėta forma');
    }
    return { ia: t.interaction, sol: t.solution.cells };
  };

  it('sprendimas — tiksliai pavyzdžio veidrodis per ašį; pavyzdinė pusė rodoma, kita tuščia', () => {
    each((t) => {
      const { ia, sol } = parts(t);
      expect(sol).toHaveLength(ia.rows * ia.cols);
      const fill = mirrorFillCells(ia);
      expect(fill).toHaveLength(sol.length / 2);
      for (let i = 0; i < sol.length; i++) {
        const m = mirrorIndex(ia, i);
        expect(inMirrorFill(ia, m)).toBe(!inMirrorFill(ia, i));
        // veidrodis: langelis = jo atspindys
        expect(sol[i]).toBe(sol[m]);
        // pavyzdinė pusė — kaip sprendime, spalvinamoji — tuščia
        expect(ia.cells[i]).toBe(inMirrorFill(ia, i) ? null : sol[i]);
        // vaiko pusėje žingsnis teisingas tik toje vietoje ir ta spalva, kurią rodo veidrodis
        for (const c of COLOR_IDS) {
          expect(mirrorStep(t, i, c)).toBe(inMirrorFill(ia, i) && ia.cells[m] === c);
        }
      }
      // yra ką spalvinti ir yra tuščių langelių (ne „spalvink viską“)
      const want = fill.filter((i) => sol[i] !== null).length;
      expect(want).toBeGreaterThanOrEqual(2);
      expect(fill.length - want).toBeGreaterThanOrEqual(1);
      // paletė — lygiai tos spalvos, kurių reikia
      expect(new Set(ia.colors)).toEqual(new Set(sol.filter((c) => c !== null)));
      expect(mirrorDone(t, sol)).toBe(true);
      expect(mirrorDone(t, ia.cells)).toBe(false);
    });
  });

  it('kopija (ne veidrodis) atmetama, kai pusė nesimetriška pati sau', () => {
    let asymmetric = 0;
    each((t) => {
      const { ia, sol } = parts(t);
      // perkeliam pavyzdį į kitą pusę NEapversdami
      const half = ia.axis === 'vertical' ? ia.cols / 2 : (ia.rows / 2) * ia.cols;
      const copy = ia.cells.map((c, i) =>
        inMirrorFill(ia, i) ? (ia.cells[ia.given === 'first' ? i - half : i + half] ?? null) : c,
      );
      if (copy.some((c, i) => c !== sol[i])) {
        asymmetric++;
        expect(checkAnswer(t, { kind: 'mirror', cells: copy }).correct).toBe(false);
      }
    });
    // dauguma užduočių — veidrodis ≠ kopija (reikia galvoti apie kryptį)
    expect(asymmetric).toBeGreaterThan(SEEDS.length * gen.levels.length * 0.6);
  });

  it('kubeliai: bokštai stovi (be tarpų), skirtingi; statant iš apačios gaunamas veidrodis', () => {
    let cubes = 0;
    each((t, level) => {
      const { ia, sol } = parts(t);
      expect(ia.cubes).toBe(level === 4 || (level === 5 && ia.axis === 'vertical'));
      if (!ia.cubes) {
        return;
      }
      cubes++;
      const col = (c: number) => Array.from({ length: ia.rows }, (_, r) => sol[r * ia.cols + c]);
      for (let c = 0; c < ia.cols; c++) {
        const h = col(c).filter((x) => x !== null).length;
        // be tarpų: viršuje tuščia, apačioje kubeliai
        expect(col(c).every((x, r) => (x !== null) === r >= ia.rows - h)).toBe(true);
      }
      expect(JSON.stringify(col(0))).not.toBe(JSON.stringify(col(1)));
      // statom: kiekviename stulpelyje kubeliai iš apačios — kaip nukristų
      const built = [...ia.cells];
      for (const c of mirrorFillCells(ia).map((i) => i % ia.cols)) {
        const at = cubeLanding(ia, built, c);
        if (at >= 0 && sol[at] !== null) {
          expect(mirrorStep(t, at, sol[at]!)).toBe(true);
          built[at] = sol[at]!;
        }
      }
      expect(mirrorDone(t, built)).toBe(true);
      expect(checkAnswer(t, { kind: 'mirror', cells: built }).correct).toBe(true);
    });
    expect(cubes).toBeGreaterThan(SEEDS.length);
  });

  it('paveikslėliai simetriški (vertikalūs — kairė ↔ dešinė, horizontalūs — viršus ↔ apačia)', () => {
    for (const p of [...PICTURES_SMALL, ...PICTURES_MONO, ...PICTURES_TWO]) {
      expect(new Set(p.rows.map((r) => r.length)).size).toBe(1);
      expect(p.rows.filter((r) => r !== r.split('').toReversed().join(''))).toEqual([]);
      expect(p.rows.length).toBeLessThanOrEqual(4);
    }
    for (const p of PICTURES_TOP_BOTTOM) {
      expect(p.rows).toEqual(p.rows.toReversed());
      expect(p.rows[0]!.length).toBeLessThanOrEqual(4);
    }
  });
});

describe('1 klasė: skaičiaus sandara', () => {
  const each = (id: string, fn: (t: Task) => void) => {
    const gen = GENERATORS.find((g) => g.id === id)!;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        fn(gen.generate(seed, level));
      }
    }
  };
  it('line-place: atsakymas tiesėje, ne galuose, ne parašytas; ne tas brūkšnelis atmetamas', () => {
    each('line-place', (t) => {
      if (t.interaction.kind !== 'markLine' || t.solution.kind !== 'hop') {
        throw new Error('netikėta forma');
      }
      const { from, to, step, labels } = t.interaction;
      const v = t.solution.value;
      expect(to - from).toBe(10 * step);
      expect((v - from) % step).toBe(0);
      expect(v).toBeGreaterThan(from);
      expect(v).toBeLessThan(to);
      expect(labels).not.toContain(v);
      expect(labels.length).toBeGreaterThanOrEqual(1);
      expect(labels.every((l) => l >= from && l <= to && (l - from) % step === 0)).toBe(true);
      expect(to).toBeLessThanOrEqual(100);
      expect(t.prompt.text).toBe(`Pažymėk tiesėje skaičių ${numberToWords(v)}.`);
      expect(checkAnswer(t, { kind: 'hop', value: v + step }).correct).toBe(false);
    });
  });

  it('1 klasės kortelės — track grade1, BP nuoroda; „Visko po truputį“ jų neima', () => {
    const skill = SKILLS.find((s) => s.id === 'place-value')!;
    expect(skill.track).toBe('grade1');
    expect(skill.curriculumRef?.url).toMatch(/^https:\/\/emokykla\.lt\//);
    for (const id of ['line-place']) {
      expect(NEW_TOPICS.find((c) => c.generatorId === id)?.track).toBe('grade1');
    }
    expect(skillsForTopic('misrus').some((s) => s.track !== 'preschool')).toBe(false);
  });
});

// auditas 2026-12-19 (17 dok.): vaikas neturi „atspėti“ neskaičiuodamas — imdamas vidurinį pagal dydį
// variantą arba vienintelį kitokį elementą eilėje.
describe('nėra triukų be galvojimo', () => {
  const N = 600;
  const seeds = Array.from({ length: N }, (_, i) => 13_000_001 + i);
  /** generatoriai su skaitiniais variantais (`numberOptions`) */
  const NUMERIC = [
    'count-objects',
    'find-number',
    'number-neighbors',
    'missing-in-set',
    'addition',
    'subtraction',
    'number-bonds',
    'word-problems',
  ];

  it.each(NUMERIC)('%s: teisingas ne visada vidurinis, kartais mažiausias ar didžiausias', (id) => {
    const gen = GENERATORS.find((g) => g.id === id)!;
    for (const level of gen.levels) {
      let middle = 0;
      let edge = 0;
      for (const seed of seeds) {
        const t = gen.generate(seed, level);
        const ia = t.interaction;
        const sol = t.solution;
        if (!('options' in ia) || !('optionId' in sol)) {
          throw new Error(`${id}: ne variantų užduotis`);
        }
        const values = ia.options.map((o) => (o.item.kind === 'number' ? o.item.value : NaN));
        const correct = values[ia.options.findIndex((o) => o.id === sol.optionId)]!;
        const sorted = values.toSorted((a, b) => a - b);
        const rank = sorted.indexOf(correct);
        if (sorted.length % 2 === 1 && rank === (sorted.length - 1) / 2) {
          middle++;
        }
        if (rank === 0 || rank === sorted.length - 1) {
          edge++;
        }
      }
      expect(middle / N, `L${level}: vidurinis`).toBeLessThan(0.5);
      expect(edge / N, `L${level}: kraštiniai`).toBeGreaterThan(0.2);
    }
  });

  it('kur suklydo: klaida ne visada vienintelis kitoks elementas', () => {
    const gen = GENERATORS.find((g) => g.id === 'pattern-error')!;
    for (const level of gen.levels) {
      let unique = 0;
      for (const seed of seeds) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
          continue;
        }
        const opts = t.interaction.options;
        const key = (o: (typeof opts)[number]) => JSON.stringify(o.item);
        const counts = new Map<string, number>();
        for (const o of opts) {
          counts.set(key(o), (counts.get(key(o)) ?? 0) + 1);
        }
        const singles = opts.filter((o) => counts.get(key(o)) === 1);
        if (singles.length === 1 && singles[0]!.id === t.solution.optionId) {
          unique++;
        }
      }
      expect(unique / N, `L${level}`).toBeLessThanOrEqual(0.45);
    }
  });
});

// founderis 2026-12-19: ekrane nerodom atsakymo („Rask skiemenį ma.“ prie MA / MO / LA) — skaitantis vaikas
// nukopijuotų. Balsas sako kaip anksčiau.
describe('ekrano tekstas neišduoda atsakymo', () => {
  const seeds = Array.from({ length: 200 }, (_, i) => 7 + i * 31);
  const words = (s: string) =>
    s
      .toLowerCase()
      .split(/[^\p{L}]+/u)
      .filter(Boolean);

  it.each(GENERATORS.map((g) => [g.id, g] as const))('%s', (_id, gen) => {
    for (const level of gen.levels) {
      for (const seed of seeds) {
        const t = gen.generate(seed, level);
        const shown = words(t.display ?? t.prompt.text);
        if (t.interaction.kind === 'choice' && t.solution.kind === 'choice') {
          const sol = t.solution;
          const correct = t.interaction.options.find((o) => o.id === sol.optionId)!.item;
          if (correct.kind === 'letter') {
            expect(shown, `${gen.id} L${level}: „${t.display ?? t.prompt.text}“`).not.toContain(
              correct.value.toLowerCase(),
            );
          }
        }
        if (gen.id === 'missing-letter' || gen.id === 'letter-maze') {
          expect(t.display, `${gen.id}: ekrano tekstas be žodžio / raidės`).toBeDefined();
        }
      }
    }
  });
});

describe('katalogas', () => {
  it('kiekvieno generatoriaus įgūdis yra SKILLS (kitaip sesijoje nerodomas pavadinimas ir lygis)', () => {
    const missing = GENERATORS.filter((g) => !SKILLS.some((s) => s.id === g.skillId)).map(
      (g) => `${g.id} → ${g.skillId}`,
    );
    expect(missing).toEqual([]);
  });
});

describe('Trumpi sakiniai: užuomina pagal klaidą', () => {
  it('kiekvienas klaidingas variantas paryškina skirtingą žodį; supainiojus ANT ir PO — ANT arba PO', () => {
    const gen = getGenerator('read-sentence');
    let relHints = 0;
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'choice' || t.visual.kind !== 'word') {
          throw new Error('netikėtas tipas');
        }
        const sol = t.solution as { optionId: string };
        const answer = t.interaction.options.find((o) => o.id === sol.optionId)!.item;
        for (const o of t.interaction.options) {
          if (o.id === sol.optionId) {
            continue;
          }
          const h = t.wrongHints?.[o.id];
          expect(h, `${level}/${seed}: be užuominos`).toBeDefined();
          if (o.item.kind === 'scene' && answer.kind === 'scene' && o.item.rel !== answer.rel) {
            expect(['ANT', 'PO', 'ant', 'po']).toContain(h!.mark);
            relHints++;
          }
        }
      }
    }
    expect(relHints).toBeGreaterThan(100);
  });
});

describe('Kas turi kamuolį?: atsakymas išplaukia iš teksto', () => {
  it('suvaidinus istoriją pagal tekstą: „duoda“ perduoda, „rodo“ — ne', () => {
    const gen = getGenerator('read-story');
    const nom: Record<string, string> = { katė: 'cat', šuo: 'dog', lapė: 'fox', kiškis: 'hare' };
    const dat: Record<string, string> = {
      katei: 'cat',
      šuniui: 'dog',
      lapei: 'fox',
      kiškiui: 'hare',
    };
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.visual.kind !== 'story') {
          throw new Error('netikėtas vaizdas');
        }
        const [start, ...rest] = t.visual.sentences.map((x) =>
          x.toLocaleLowerCase('lt').replace('.', '').split(' '),
        );
        let holder = nom[start![0]!]!;
        const holders = [holder];
        for (const w of rest) {
          if (w[1] === 'duoda') {
            holder = dat[w.at(-1)!]!;
            holders.push(holder);
          } else {
            expect(w[1]).toBe('rodo');
          }
        }
        const sol = t.solution;
        if (sol.kind === 'order') {
          expect(sol.ids).toEqual(holders);
        } else if (sol.kind === 'choice') {
          expect(sol.optionId).toBe(t.prompt.text.includes('pradžioje') ? holders[0] : holder);
        } else {
          throw new Error('netikėtas sprendimas');
        }
      }
    }
  });
});

describe('Skaičių lentelė: „?“ vertė išplaukia iš matomų langelių', () => {
  it('kiekvienas matomas langelis atitinka šimtalentės dėsnį (žemyn +10, į dešinę +1)', () => {
    const gen = getGenerator('hundred-chart');
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (
          t.visual.kind !== 'hundred' ||
          t.solution.kind !== 'choice' ||
          t.interaction.kind !== 'choice'
        ) {
          throw new Error('netikėta');
        }
        const sol = t.solution;
        const ans = t.interaction.options.find((o) => o.id === sol.optionId)!.item;
        if (ans.kind !== 'number') {
          throw new Error('ne skaičius');
        }
        const rows = t.visual.rows;
        const q = rows
          .flatMap((row, r) => row.map((x, c) => [x, r, c] as const))
          .find(([x]) => x === '?')!;
        let shown = 0;
        rows.forEach((row, r) =>
          row.forEach((x, c) => {
            if (typeof x === 'number') {
              shown++;
              expect(x, `${level}/${seed}`).toBe(ans.value + (r - q[1]) * 10 + (c - q[2]));
              // ta pati šimtalentės eilutė — nepersisuka per dešimtį
              expect(Math.floor((x - 1) / 10) - Math.floor((ans.value - 1) / 10)).toBe(r - q[1]);
            }
          }),
        );
        expect(shown).toBeGreaterThan(0);
        expect(ans.value).toBeGreaterThanOrEqual(1);
        expect(ans.value).toBeLessThanOrEqual(100);
      }
    }
  });
});

describe('Sudėtis ir atimtis iki 100: lygybė teisinga, lygis atitinka aprašą', () => {
  it('rezultatas 1–100; ★★–★★★★ be perėjimo per dešimtį, ★★★★★ — visada per dešimtį', () => {
    const gen = getGenerator('arith-100');
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (
          t.visual.kind !== 'equation' ||
          t.solution.kind !== 'dragToSlot' ||
          t.interaction.kind !== 'dragToSlot'
        ) {
          throw new Error('netikėta');
        }
        const { left: a, right: b, op, result } = t.visual;
        expect(result).toBe(op === '+' ? a + b : a - b);
        expect(result).toBeGreaterThanOrEqual(1);
        expect(result).toBeLessThanOrEqual(100);
        const sol = t.solution;
        const ans = t.interaction.options.find((o) => o.id === sol.optionId)!.item;
        expect(ans).toEqual({ kind: 'number', value: result });
        const crosses = op === '+' ? (a % 10) + (b % 10) >= 10 : a % 10 < b % 10;
        if (level === 1) {
          expect((a % 10) + (b % 10)).toBe(0);
        } else {
          expect(crosses, `${level}: ${a} ${op} ${b}`).toBe(level === 5);
        }
      }
    }
  });

  it('pagalba — šimtalentės kelias: dešimtys šuoliais, gale „?“, atsakymo nerodo', () => {
    const gen = getGenerator('arith-100');
    let shown = 0;
    for (const seed of SEEDS) {
      const t = gen.generate(seed, 4);
      const path = hundredPath(t);
      if (!path || t.visual.kind !== 'equation') {
        continue;
      }
      shown++;
      expect(path[0]).toBe(t.visual.left);
      expect(path.at(-1)).toBe('?');
      expect(path).not.toContain(t.visual.result);
      expect(path.length).toBe(1 + Math.floor(t.visual.right / 10) + (t.visual.right % 10));
    }
    expect(shown).toBeGreaterThan(20);
  });
});

describe('Sumokėk dviem būdais', () => {
  it('kaina visada sumokama dviem skirtingais būdais; tie patys pinigai kita tvarka — tas pats būdas', () => {
    const gen = getGenerator('pay-twice');
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'payTwice') {
          throw new Error('netikėta');
        }
        const { price, money } = t.interaction;
        const first = payWay(price, money);
        expect(payStep(price, first)).toBe('ok');
        expect(payStep(price, payWay(price, money, first), first)).toBe('ok');
        expect(payStep(price, first.toReversed(), first)).toBe('same');
        expect(
          checkAnswer(t, { kind: 'payTwice', first, second: first.toReversed() }).correct,
        ).toBe(false);
      }
    }
    expect(payStep(7, [5, 1, 1], [5, 2])).toBe('ok');
    expect(payStep(7, [2, 5], [5, 2])).toBe('same');
    expect(payStep(7, [5, 1], [5, 2])).toBe('sum');
  });
});

describe('Kur vardas?', () => {
  it('≥ 3 skirtingi variantai, sakinio pradžia (ne vardas) nerodoma, teisingas — vardas', () => {
    const gen = getGenerator('find-name');
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
          throw new Error('netikėta');
        }
        const values = t.interaction.options.map((o) =>
          o.item.kind === 'word' ? o.item.value : '',
        );
        expect(values.length).toBeGreaterThanOrEqual(3);
        expect(new Set(values).size).toBe(values.length);
        const sol = t.solution;
        const name = t.interaction.options.find((o) => o.id === sol.optionId)!;
        // explain — taisyklingas sakinys: vardas jame su didžiąja raide
        const word = name.item.kind === 'word' ? name.item.value : '';
        expect(t.explain!.text).toContain(word.charAt(0).toLocaleUpperCase('lt') + word.slice(1));
        for (const o of t.interaction.options) {
          if (o.id !== sol.optionId) {
            expect(o.id).not.toBe('w0');
          }
        }
      }
    }
  });
});

describe('Laikas (1 kl.)', () => {
  it('teisingas laikrodis = skaitmeninis − 12; rytas/vakaras — visada yra 12 val. spąstai; ne abu ±1', () => {
    const gen = getGenerator('time-24');
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
          throw new Error('netikėta');
        }
        const sol = t.solution;
        const right = t.interaction.options.find((o) => o.id === sol.optionId)!.item;
        const items = t.interaction.options.map((o) => o.item);
        if (t.visual.kind === 'group' && t.visual.item.kind === 'digital') {
          const d = t.visual.item;
          expect(right).toEqual({
            kind: 'clock',
            hour: ((d.hour + 11) % 12) + 1,
            minute: d.minute,
          });
        } else {
          if (right.kind !== 'digital') {
            throw new Error('netikėta');
          }
          expect(items.map((i) => (i.kind === 'digital' ? `${i.hour}:${i.minute}` : ''))).toContain(
            `${(right.hour + 12) % 24}:${right.minute}`,
          );
          if (t.visual.kind === 'group' && t.visual.item.kind === 'clock') {
            expect(t.visual.item.hour).toBe(((right.hour + 11) % 12) + 1);
          }
        }
        if (right.kind === 'digital' || right.kind === 'clock') {
          // ±1 val. (tos pačios minutės) — ne abu kartu, kitaip teisingas visada vidurinis
          const mod = right.kind === 'clock' ? 12 : 24;
          const same = items.filter(
            (i) => (i.kind === 'digital' || i.kind === 'clock') && i.minute === right.minute,
          );
          const hours = same.map((i) =>
            i.kind === 'digital' || i.kind === 'clock' ? i.hour % mod : -1,
          );
          const has = (d: number) => hours.includes((((right.hour + d) % mod) + mod) % mod);
          expect(has(1) && has(-1)).toBe(false);
        }
      }
    }
  });
});

describe('Daugiau, mažiau ar lygu? (1 kl.)', () => {
  it('ženklas teisingas matematiškai; suma = kairė; kiekviename lygyje pasitaiko abu ženklai', () => {
    const gen = getGenerator('compare-100');
    for (const level of gen.levels) {
      const seen = new Set<string>();
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.visual.kind !== 'signGap' || t.solution.kind !== 'dragToSlot') {
          throw new Error('netikėta');
        }
        const { left, right, sum } = t.visual;
        if (sum) {
          expect(sum[0] + sum[1]).toBe(left);
        }
        expect(t.solution.optionId).toBe(left < right ? 'lt' : left > right ? 'gt' : 'eq');
        expect(left).toBeGreaterThan(0);
        expect(Math.max(left, right)).toBeLessThanOrEqual(level === 1 ? 20 : 100);
        seen.add(t.solution.optionId);
      }
      expect(seen.has('lt') && seen.has('gt')).toBe(true);
      expect(seen.has('eq')).toBe(level > 1);
    }
  });
});

describe('Sudėliok sakinį (1 kl.)', () => {
  it('sudėliota tvarka = sakinys; pradžia didžiąja, gale taškas; ★★★★★ — vienas žodis kita forma', () => {
    const gen = getGenerator('build-sentence');
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'orderSlots' || t.solution.kind !== 'order') {
          throw new Error('netikėta');
        }
        const byId = new Map(
          t.interaction.options.map((o) => [o.id, o.item.kind === 'word' ? o.item.value : '']),
        );
        const text = t.solution.ids.map((id) => byId.get(id)).join(' ');
        expect(text).toBe(t.explain!.text);
        expect(text.charAt(0)).toBe(text.charAt(0).toLocaleUpperCase('lt'));
        expect(text.endsWith('.')).toBe(true);
        expect(t.interaction.options.length - t.solution.ids.length).toBe(level === 5 ? 1 : 0);
      }
    }
  });
});

describe('Uždavinys (1 kl.)', () => {
  it('teisingas sprendimas atitinka uždavinį; visi variantai be neigiamų ir iki 99', () => {
    const gen = getGenerator('problem-100');
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (
          t.interaction.kind !== 'choice' ||
          t.solution.kind !== 'choice' ||
          t.visual.kind !== 'story'
        ) {
          throw new Error('netikėta');
        }
        const sol = t.solution;
        const text = t.visual.sentences.join(' ');
        for (const o of t.interaction.options) {
          const v = o.item.kind === 'word' ? o.item.value : '';
          const m = /^(\d+) ([+−]) (\d+) = (\d+)$/.exec(v);
          expect(m).not.toBeNull();
          const [a, op, b, r] = [Number(m![1]), m![2], Number(m![3]), Number(m![4])];
          expect(r).toBeLessThanOrEqual(99);
          const truth = op === '+' ? a + b : a - b;
          if (o.id === sol.optionId) {
            expect(r).toBe(truth);
            // „Kiek liko?“, „mažiau“ ir „Kiek daugiau …?“ — atimtis; kitur sudėtis
            expect(op).toBe(/liko|mažiau|Kiek daugiau/.test(text) ? '−' : '+');
          }
        }
      }
    }
  });
});

describe('Balsės ir priebalsės (1 kl.)', () => {
  it('kiekviena raidė savo dėžėje; abi dėžės netuščios; žodžio raidės — tik to žodžio', () => {
    const gen = getGenerator('vowels');
    const vowelsSet = new Set('aąeęėiįyouųū'.split(''));
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.visual.kind !== 'scatter' || t.solution.kind !== 'sortToBins') {
          throw new Error('netikėta');
        }
        const sol = t.solution;
        const letters = t.visual.items.map((i) => (i.item.kind === 'letter' ? i.item.value : ''));
        for (const it of t.visual.items) {
          const l = it.item.kind === 'letter' ? it.item.value.toLocaleLowerCase('lt') : '';
          expect(sol.placement[it.id]).toBe(vowelsSet.has(l) ? 'v' : 'c');
        }
        expect(new Set(Object.values(sol.placement)).size).toBe(2);
        if (t.visual.read) {
          expect(letters.toSorted().join('')).toBe(t.visual.read.split('').toSorted().join(''));
        }
      }
    }
  });
});

describe('Skaičių seka (1 kl.)', () => {
  it('seka su vienodu žingsniu 1–100; trūkstamas = teisingas; ne abu kaimynai ±1', () => {
    const gen = getGenerator('skip-count');
    for (const level of gen.levels) {
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (
          t.visual.kind !== 'sequence' ||
          t.interaction.kind !== 'dragToSlot' ||
          t.solution.kind !== 'dragToSlot'
        ) {
          throw new Error('netikėta');
        }
        const sol = t.solution;
        const answer = t.interaction.options.find((o) => o.id === sol.optionId)!.item;
        const seq = t.visual.items.map((i) =>
          i === null
            ? answer.kind === 'number'
              ? answer.value
              : -1
            : i.kind === 'number'
              ? i.value
              : -1,
        );
        const d = seq[1]! - seq[0]!;
        expect(d).not.toBe(0);
        expect(seq.every((v, i) => i === 0 || v - seq[i - 1]! === d)).toBe(true);
        expect(Math.min(...seq)).toBeGreaterThanOrEqual(1);
        expect(Math.max(...seq)).toBeLessThanOrEqual(100);
        const vals = t.interaction.options.map((o) =>
          o.item.kind === 'number' ? o.item.value : -1,
        );
        const a = answer.kind === 'number' ? answer.value : -1;
        expect(vals.includes(a - 1) && vals.includes(a + 1)).toBe(false);
      }
    }
  });
});
