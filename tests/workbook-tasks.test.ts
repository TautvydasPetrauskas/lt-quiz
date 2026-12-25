import { describe, expect, it } from 'vitest';

import {
  ADVENTURES,
  ALL_CATEGORIES,
  GRADE1_CATEGORIES,
  NEW_TOPICS,
  TOPICS,
} from '@/content/catalog';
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

describe('Sudėtis ir atimtis: skaičių laiptai (iki 5 → 10 → 10 → 15 → 20 ir per dešimtį)', () => {
  it.each(['addition', 'subtraction'])('%s', (id) => {
    let crossL5 = 0;
    let plainL5 = 0;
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
        expect(big).toBeLessThanOrEqual([5, 10, 10, 15, 20][level - 1]!);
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
          // per dešimtį arba be perėjimo (founderis 2026-12-14: švelnesni laiptai — ne vien perėjimas)
          const cross =
            v.op === '+'
              ? v.result > 10 && v.left < 10 && v.right < 10
              : v.left > 10 && v.result < 10;
          const plain =
            big > 10 &&
            (v.op === '+' ? units(v.left) + units(v.right) <= 9 : units(v.left) >= units(v.right));
          expect(cross || plain).toBe(true);
          crossL5 += cross ? 1 : 0;
          plainL5 += plain ? 1 : 0;
        }
      }
    }
    expect(crossL5).toBeGreaterThan(SEEDS.length / 4);
    expect(plainL5).toBeGreaterThan(SEEDS.length / 4);
  });
});

describe('Kategorijos temų ekrane', () => {
  it('kiekviena kortelė lygiai vienoje kategorijoje', () => {
    const all = ALL_CATEGORIES.flatMap((c) => [...c.cards]);
    const expected = [...TOPICS, ...NEW_TOPICS]
      .map((t) => t.id)
      .concat('piesti', ...Object.keys(ADVENTURES));
    expect(all.toSorted()).toEqual(expected.toSorted());
  });

  it('1 klasės ekrane — tik 1 klasės kortelės, darželio ekrane — jokių 1 klasės', () => {
    const grade1 = new Set<string>(GRADE1_CATEGORIES.flatMap((c) => [...c.cards]));
    for (const t of [...TOPICS, ...NEW_TOPICS]) {
      expect(grade1.has(t.id), `${t.id} (${t.track})`).toBe(t.track === 'grade1');
    }
  });
});

describe('be triukų (Codex auditas 2026-12-15)', () => {
  it('Perskaityk ir paspausk: ne visada gausiausia grupė, kita rūšis irgi turi ≥ n', () => {
    for (const level of LEVELS) {
      let uniqueLargest = 0;
      const N = 1000;
      for (let seed = 1; seed <= N; seed++) {
        const t = getGenerator('read-count').generate(seed, level);
        if (t.visual.kind !== 'scatter' || t.solution.kind !== 'selectCount') {
          throw new Error('netikėta');
        }
        const sol = t.solution;
        const counts = new Map<string, number>();
        for (const it of t.visual.items) {
          const k = JSON.stringify(it.item);
          counts.set(k, (counts.get(k) ?? 0) + 1);
        }
        const target = JSON.stringify(
          t.visual.items.find((i) => sol.validIds.includes(i.id))!.item,
        );
        const others = [...counts].filter(([k]) => k !== target).map(([, v]) => v);
        expect(Math.max(...others)).toBeGreaterThanOrEqual(sol.count);
        expect(t.visual.items.length).toBeLessThanOrEqual(14);
        if (counts.get(target)! > Math.max(...others)) {
          uniqueLargest++;
        }
      }
      expect(uniqueLargest / N).toBeLessThan(0.5);
    }
  });
  it('Ką nupirksi: teisinga kaina pigiausia / vidurinė / brangiausia — po ~⅓', () => {
    for (const level of LEVELS) {
      const rank = [0, 0, 0];
      const N = 1000;
      for (let seed = 1; seed <= N; seed++) {
        const t = getGenerator('shop-afford').generate(seed, level);
        if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
          throw new Error('netikėta');
        }
        const sol = t.solution;
        const prices = t.interaction.options.map((o) =>
          o.item.kind === 'sprite' ? o.item.price! : 0,
        );
        const right = prices[t.interaction.options.findIndex((o) => o.id === sol.optionId)]!;
        rank[prices.toSorted((a, b) => a - b).indexOf(right)]!++;
      }
      for (const r of rank) {
        expect(r / N).toBeGreaterThan(0.25);
        expect(r / N).toBeLessThan(0.42);
      }
    }
  });
});

describe('Kur padėti? (erdvė)', () => {
  it('teisinga vieta yra scenoje, sakinys ją įvardija, L5 — dvi skirtingos vietos', () => {
    const words: Record<string, string> = {
      on: 'ant',
      under: 'po',
      left: 'kairėje|šalia',
      right: 'dešinėje|šalia',
      between: 'tarp',
      above: 'virš',
    };
    for (const level of LEVELS) {
      const asked = new Map<string, number>();
      for (const seed of SEEDS) {
        const t = getGenerator('place-item').generate(seed, level);
        if (t.interaction.kind !== 'place' || t.solution.kind !== 'sortToBins') {
          throw new Error('netikėta');
        }
        const ia = t.interaction;
        const spots = Object.values(t.solution.placement);
        expect(spots).toHaveLength(level === 5 ? 2 : 1);
        expect(new Set(spots).size).toBe(spots.length);
        for (const id of spots) {
          const spot = ia.spots.find((s) => s.id === id)!;
          expect(spot).toBeDefined();
          expect(t.prompt.text).toMatch(new RegExp(` (${words[spot.rel]}) `));
          asked.set(spot.rel, (asked.get(spot.rel) ?? 0) + 1);
        }
      }
      // klausiama įvairių vietų (ne visada ta pati), nė viena neretėja
      expect(asked.size).toBeGreaterThanOrEqual(2);
      const counts = [...asked.values()];
      expect(Math.min(...counts) / Math.max(...counts)).toBeGreaterThan(0.25);
    }
  });
});

describe('Trūkstama raidė: vienintelis teisingas, girdima raidė, ne visada ta pati vieta', () => {
  const vowel = (c: string) => c !== '' && 'aąeęėiįyouųū'.includes(c);
  it.each(LEVELS)('lygis %i', (level) => {
    const firstCount = { first: 0, all: 0 };
    for (const seed of SEEDS) {
      const t = getGenerator('missing-letter').generate(seed, level);
      if (t.visual.kind !== 'gapWord' || t.interaction.kind !== 'dragToSlot') {
        throw new Error('netikėta');
      }
      const v = t.visual;
      const sol = t.solution.kind === 'dragToSlot' ? t.solution.optionId : '';
      const answer = t.interaction.options.find((o) => o.id === sol)!.item;
      const letters = t.interaction.options.map((o) =>
        o.item.kind === 'letter' ? o.item.value : '',
      );
      const full = `${v.before}${answer.kind === 'letter' ? answer.value : '?'}${v.after}`;
      // žodis su teisinga raide = balso pasakytas žodis
      expect(t.prompt.text.toLowerCase()).toContain(full.toLowerCase());
      // kitos raidės nesudaro kito žodžio su tuo pačiu paveikslėliu ir nesutampa
      expect(new Set(letters).size).toBe(letters.length);
      expect(letters.length).toBe(level <= 2 ? 3 : 4);
      // nosinės ausimi neatskiriamos (VASARA / VĄSARA)
      expect(letters.some((c) => 'ąęįųĄĘĮŲ'.includes(c))).toBe(false);
      // ne balsė šalia balsės (dvibalsiai)
      const prev = v.before.at(-1)?.toLowerCase() ?? '';
      const next = v.after[0]?.toLowerCase() ?? '';
      const ch = full[v.before.length]!.toLowerCase();
      expect(vowel(ch) && (vowel(prev) || vowel(next))).toBe(false);
      firstCount.all++;
      if (!v.before) {
        firstCount.first++;
      }
    }
    if (level === 1) {
      expect(firstCount.first).toBe(firstCount.all);
    } else {
      // nuo L2 — ne „visada pirma raidė“
      expect(firstCount.first / firstCount.all).toBeLessThan(0.4);
    }
  });
});

describe('Trumpi sakiniai: be triuko „panašiausias į kitus“', () => {
  it.each(LEVELS)('lygis %i', (level) => {
    let majority = 0;
    for (const seed of SEEDS) {
      const t = getGenerator('read-sentence').generate(seed, level);
      if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
        throw new Error('netikėta');
      }
      const sol = t.solution.optionId;
      const scenes = t.interaction.options.map((o) => (o.item.kind === 'scene' ? o.item : null)!);
      expect(new Set(scenes.map((s) => JSON.stringify(s))).size).toBe(scenes.length);
      // „triukas“: kiekviename požymyje rinktis dažniausią reikšmę — ar tai visada teisingas?
      const score = (s: (typeof scenes)[number]) =>
        (['furniture', 'item', 'rel'] as const).reduce(
          (n, k) => n + scenes.filter((x) => x[k] === s[k]).length,
          0,
        );
      const best = Math.max(...scenes.map(score));
      const ans = scenes[t.interaction.options.findIndex((o) => o.id === sol)]!;
      if (score(ans) === best && scenes.filter((s) => score(s) === best).length === 1) {
        majority++;
      }
    }
    // L1 — skiriasi tik daiktas (visi vienodai „panašūs“); kitur triukas turi neveikti dažnai
    expect(majority / SEEDS.length).toBeLessThan(0.5);
  });
});
