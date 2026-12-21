import { describe, expect, it } from 'vitest';

import {
  BODY_HOTSPOTS,
  BODY_REGIONS,
  type BodyPart,
  PART_WORDS,
  regionParts,
} from '@/content/body';
import { GENERATORS } from '@/engine/generators';
import { copyGrid } from '@/engine/generators/copy-grid';
import { layers, SLOTS } from '@/engine/generators/layers';
import { overlayCards } from '@/engine/generators/overlay';
import { snowmanRule } from '@/engine/generators/snowmen';
import type { Item, Level, Task } from '@/engine/types';

/** Founderio 2026-12-20 išsirinktos pratybų užduotys — „ar teisinga“ ir „ar nėra triuko“. */
const LEVELS: Level[] = [1, 2, 3, 4, 5];
const N = 300;
const answerItem = (t: Task): Item | undefined =>
  t.interaction.kind === 'choice' && t.solution.kind === 'choice'
    ? t.interaction.options.find((o) => o.id === (t.solution as { optionId: string }).optionId)
        ?.item
    : undefined;

describe('Kas priekyje?', () => {
  it('visos vietos tikrai persidengia (daiktas ~60 %, matomas objektas ~80 % jo)', () => {
    for (const a of SLOTS) {
      for (const b of SLOTS) {
        expect(Math.hypot(a[0] - b[0], a[1] - b[1])).toBeLessThan(0.35); // matomas objektas ~0,5 — persidengia bent ~30 %
      }
    }
  });

  it('atsakymas — tas, kuris tikrai priekyje / gale; vieta ekrane neišduoda tvarkos', () => {
    let frontRightmost = 0;
    let total = 0;
    for (const level of LEVELS) {
      for (let seed = 1; seed <= N; seed++) {
        const t = layers.generate(seed, level);
        if (t.visual.kind !== 'stack') {
          throw new Error('stack');
        }
        const order = t.visual.items.map((i) => i.sprite);
        const a = answerItem(t);
        if (a?.kind === 'sprite') {
          const want = t.prompt.text.includes('priekyje?')
            ? order.at(-1)
            : t.prompt.text.includes('gale')
              ? order[0]
              : order.at(-2);
          expect(a.sprite).toBe(want);
        }
        const front = t.visual.items.at(-1)!;
        frontRightmost += t.visual.items.every((i) => i.x <= front.x) ? 1 : 0;
        total++;
      }
    }
    // priekinis ne visada dešiniausias (be triuko)
    expect(frontRightmost / total).toBeLessThan(0.7);
  });
});

describe('Uždėk vieną ant kito', () => {
  it('atsakymas — abiejų kortelių figūros; figūros nesutampa vietomis', () => {
    for (const level of LEVELS) {
      for (let seed = 1; seed <= N; seed++) {
        const t = overlayCards.generate(seed, level);
        if (
          t.visual.kind !== 'overlay' ||
          t.visual.a.kind !== 'card' ||
          t.visual.b.kind !== 'card'
        ) {
          throw new Error('overlay');
        }
        const { a, b } = t.visual;
        const ans = answerItem(t);
        if (ans?.kind !== 'card') {
          throw new Error('card');
        }
        a.cells.forEach((m, i) => {
          expect(m && b.cells[i]).toBeFalsy();
          expect(ans.cells[i]).toEqual(m ?? b.cells[i] ?? null);
        });
        // be triuko „rinkis tą, kur daugiausia figūrų“: visi variantai — tiek pat figūrų
        const count = (c: Item) => (c.kind === 'card' ? c.cells.filter(Boolean).length : -1);
        const opts = t.interaction.kind === 'choice' ? t.interaction.options : [];
        expect(new Set(opts.map((o) => count(o.item))).size).toBe(1);
      }
    }
  });
});

describe('Sniego seniai', () => {
  it('taisyklė vienareikšmė, trečias senis nesutampa su pavyzdžiu', () => {
    for (const level of LEVELS) {
      for (let seed = 1; seed <= N; seed++) {
        const t = snowmanRule.generate(seed, level);
        if (t.visual.kind !== 'sequence') {
          throw new Error('sequence');
        }
        const men = t.visual.items.map((i) => (i?.kind === 'snowman' ? i.numbers : []));
        const ans = answerItem(t);
        const filled = men[2]!.map((n) => n ?? (ans?.kind === 'number' ? ans.value : -1));
        expect(new Set(men.slice(0, 2).map((m) => m.join())).has(filled.join())).toBe(false);
        expect(men[2]!.filter((n) => n === null)).toHaveLength(1);
      }
    }
  });
});

describe('Kopijuok tinklelyje', () => {
  it('sprendimas — tiksli pavyzdžio kopija; kiekviena paletės spalva naudojama', () => {
    for (const level of LEVELS) {
      for (let seed = 1; seed <= N; seed++) {
        const t = copyGrid.generate(seed, level);
        if (t.interaction.kind !== 'mirror' || t.solution.kind !== 'mirror') {
          throw new Error('mirror');
        }
        const { rows, cols, cells, colors } = t.interaction;
        const half = cols / 2;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < half; c++) {
            expect(t.solution.cells[r * cols + half + c]).toBe(cells[r * cols + c]);
            expect(cells[r * cols + half + c]).toBeNull();
          }
        }
        for (const col of colors) {
          expect(cells).toContain(col);
        }
      }
    }
  });
});

describe('Kūno dalys (iliustracija)', () => {
  it('★ ir ★★ dalys nesikartoja (founderis 2026-12-21: „antram lvl daug kartojasi“)', () => {
    const gen = GENERATORS.find((g) => g.id === 'body-parts')!;
    const partsAt = (level: 1 | 2) =>
      new Set(
        Array.from({ length: 300 }, (_, i) => {
          const t = gen.generate(i * 7919 + 3, level);
          return t.solution.kind === 'tapPart' ? t.solution.part : '';
        }),
      );
    const l1 = partsAt(1);
    const l2 = partsAt(2);
    expect([...l2].filter((p) => l1.has(p))).toEqual([]);
    expect(l2.size).toBeGreaterThanOrEqual(8);
  });

  it('kiekviena dalis pasiekiama paspaudus iliustraciją; vietos — tie patys plotai', () => {
    const regionIds = new Set(BODY_REGIONS.map((r) => r.id));
    for (const h of BODY_HOTSPOTS) {
      expect(regionIds.has(h.id)).toBe(true);
    }
    const reachable = new Set(BODY_HOTSPOTS.flatMap((h) => regionParts(h.id)));
    for (const part of Object.keys(PART_WORDS)) {
      expect(reachable.has(part as BodyPart)).toBe(true);
    }
  });
});
