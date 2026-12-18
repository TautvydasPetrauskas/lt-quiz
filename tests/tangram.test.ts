import { describe, expect, it } from 'vitest';

import {
  allPlacements,
  atomMask,
  distanceToPolygon,
  fitKey,
  placedPoints,
  polygonArea,
  sameClass,
  shapePoints,
  SILHOUETTES,
  SPLITS,
  splitSlot,
  TAN_SHAPES,
  type Pt,
  type SlotDef,
  type TanRot,
} from '@/content/tangram';
import { checkAnswer } from '@/engine/check';
import { getGenerator } from '@/engine/generators';
import { mustRotate } from '@/engine/generators/tangram';
import { createRng } from '@/engine/rng';
import { canTile, silhouetteMask, tangramDone, tangramHint, tangramStep } from '@/engine/tangram';
import type { Level, TanPlacement, Task } from '@/engine/types';

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 5);
const LEVELS: Level[] = [1, 2, 3, 4, 5];
const ROTS: TanRot[] = [0, 1, 2, 3];
const gen = getGenerator('tangram');

const poly = (s: SlotDef) => placedPoints(s.shape, s.rot, s.x, s.y);

/** Iškilų daugiakampį `subject` nukerpa iškilu `clip` (Sutherland–Hodgman) → sankirta. */
function clipConvex(subject: readonly Pt[], clip: readonly Pt[]): Pt[] {
  // laikrodžio rodyklės kryptis nesvarbi — imam pagal ženklą
  const sign = Math.sign(signedArea(clip));
  let out: Pt[] = [...subject];
  for (let i = 0; i < clip.length && out.length; i++) {
    const a = clip[i]!;
    const b = clip[(i + 1) % clip.length]!;
    const side = (p: Pt) => sign * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]));
    const input = out;
    out = [];
    for (let j = 0; j < input.length; j++) {
      const p = input[j]!;
      const q = input[(j + 1) % input.length]!;
      const sp = side(p);
      const sq = side(q);
      if (sp >= 0) {
        out.push(p);
      }
      if (sp >= 0 !== sq >= 0) {
        const t = sp / (sp - sq);
        out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
      }
    }
  }
  return out;
}
const signedArea = (pts: readonly Pt[]) =>
  pts.reduce((a, p, i) => {
    const q = pts[(i + 1) % pts.length]!;
    return a + p[0] * q[1] - q[0] * p[1];
  }, 0) / 2;
const overlap = (a: readonly Pt[], b: readonly Pt[]) => {
  const c = clipConvex(a, b);
  return c.length < 3 ? 0 : polygonArea(c);
};
const touches = (a: readonly Pt[], b: readonly Pt[]) =>
  a.some((p) => distanceToPolygon(p, b) < 1e-9) || b.some((p) => distanceToPolygon(p, a) < 1e-9);

/** Vietos nepersidengia, visos liečiasi į vieną visumą, viskas ribose [0, w]×[0, h]. */
function expectGoodSilhouette(slots: readonly SlotDef[], w: number, h: number, label: string) {
  const polys = slots.map(poly);
  const issues: string[] = [];
  const eps = 1e-9;
  if (polys.flat().some(([x, y]) => x < -eps || y < -eps || x > w + eps || y > h + eps)) {
    issues.push(`${label}: už ribų`);
  }
  for (let i = 0; i < polys.length; i++) {
    for (let j = i + 1; j < polys.length; j++) {
      if (overlap(polys[i]!, polys[j]!) > eps) {
        issues.push(`${label}: ${i}×${j} persidengia`);
      }
    }
  }
  // sujungta: iš pirmos vietos pasiekiamos visos
  const seen = new Set([0]);
  for (let changed = true; changed;) {
    changed = false;
    for (let i = 0; i < polys.length; i++) {
      if (!seen.has(i) && [...seen].some((j) => touches(polys[i]!, polys[j]!))) {
        seen.add(i);
        changed = true;
      }
    }
  }
  if (seen.size !== polys.length) {
    issues.push(`${label}: ne visos dalys liečiasi`);
  }
  expect(issues).toEqual([]);
}

const bbox = (slots: readonly SlotDef[]) => {
  const pts = slots.flatMap(poly);
  return { w: Math.max(...pts.map((p) => p[0])), h: Math.max(...pts.map((p) => p[1])) };
};

describe('Dėlionė: figūros ir siluetai', () => {
  it('kiekvieno silueto dalys nepersidengia, liečiasi, prasideda nuo (0, 0)', () => {
    for (const sil of SILHOUETTES) {
      const { w, h } = bbox(sil.slots);
      expectGoodSilhouette(sil.slots, w, h, sil.id);
      const pts = sil.slots.flatMap(poly);
      expect([
        sil.id,
        Math.min(...pts.map((p) => p[0])),
        Math.min(...pts.map((p) => p[1])),
      ]).toEqual([sil.id, 0, 0]);
      // telpa ekrane: ne daugiau 5 vienetų pločio ir 4 aukščio
      expect([sil.id, w <= 5 && h <= 4]).toEqual([sil.id, true]);
    }
  });

  it('skaidymas: dalys tiksliai užpildo tėvinę figūrą kiekviename pasukime', () => {
    for (const [shape, splits] of Object.entries(SPLITS)) {
      for (const rot of ROTS) {
        const parent: SlotDef = { shape: shape as SlotDef['shape'], rot, x: 1, y: 2 };
        const pp = poly(parent);
        for (const sp of splits ?? []) {
          const kids = splitSlot(parent, sp.parts);
          const area = kids.reduce((a, k) => a + polygonArea(poly(k)), 0);
          expect(area).toBeCloseTo(polygonArea(pp), 9);
          for (const k of kids) {
            expect(overlap(poly(k), pp)).toBeCloseTo(polygonArea(poly(k)), 9);
          }
          expectGoodSilhouette(kids, 99, 99, `${shape} r${rot}`);
        }
      }
    }
  });

  it('figūrų rūšys skiriasi: kvadratas ≠ didelis kvadratas, trikampis ≠ didelis trikampis', () => {
    for (const a of TAN_SHAPES) {
      for (const b of TAN_SHAPES) {
        expect(sameClass(a, b)).toBe(a === b);
      }
      // pasukimas išlaiko plotą
      for (const r of ROTS) {
        expect(polygonArea(shapePoints(a, r))).toBeCloseTo(polygonArea(shapePoints(a, 0)), 9);
      }
    }
  });
});

const tan = (t: Task) => {
  if (t.interaction.kind !== 'tangram' || t.solution.kind !== 'tangram') {
    throw new Error('netikėta užduotis');
  }
  return { ia: t.interaction, sol: t.solution };
};
const count = (shapes: string[]) => shapes.toSorted().join();
const RANGE: Record<Level, [number, number]> = {
  1: [2, 3],
  2: [3, 4],
  3: [3, 5],
  4: [4, 5],
  5: [5, 7],
};

describe('Dėlionė: užduotys', () => {
  it.each(LEVELS)(
    'lygis %i: geras siluetas, kiekviena figūra tinka lygiai vienai vietų rūšiai',
    (level) => {
      const silhouettes = new Set<string>();
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        const { ia, sol } = tan(t);
        silhouettes.add(t.variety!);
        const [min, max] = RANGE[level];
        expect(ia.slots.length).toBeGreaterThanOrEqual(min);
        expect(ia.slots.length).toBeLessThanOrEqual(max);
        expectGoodSilhouette(ia.slots, ia.w, ia.h, `L${level} s${seed}`);

        // kiekviena figūra: tinka vietoms tik vienos rūšies; papildoma — niekur
        const extra = ia.pieces.filter((p) => !sol.placement[p.id]);
        expect(extra.length).toBe(level === 5 ? 1 : 0);
        for (const p of ia.pieces) {
          const classes = new Set(
            ia.slots.filter((s) => sameClass(s.shape, p.shape)).map((s) => s.shape),
          );
          expect(classes.size).toBe(extra.includes(p) ? 0 : 1);
          if (extra.includes(p)) {
            // neįeina į jokį pilną sudėliojimą (net jei kur nors telpa)
            const all = silhouetteMask(ia);
            const rest = ia.pieces.filter((q) => q !== p).map((q) => q.shape);
            expect(
              allPlacements(p.shape, ia.w, ia.h).some(
                (q) => (q.mask & ~all) === 0n && canTile(all ^ q.mask, rest, ia.w, ia.h),
              ),
            ).toBe(false);
          }
        }
        // figūrų tiek pat, kiek vietų (kiekvienos rūšies)
        expect(count(ia.pieces.filter((p) => !extra.includes(p)).map((p) => p.shape))).toBe(
          count(ia.slots.map((s) => s.shape)),
        );

        // pasukimas: ★–★★★ visos jau tinka, mygtuko nėra; ★★★★–★★★★★ — kelios pasuktos ne taip
        const misrotated = mustRotate(ia.slots, ia.pieces);
        expect(ia.rotate).toBe(level >= 4);
        if (level <= 3) {
          expect(misrotated).toBe(0);
        } else {
          expect(misrotated).toBeGreaterThanOrEqual(1);
          expect(misrotated).toBeLessThanOrEqual(level === 4 ? 1 : 2);
        }
        // kontūrai: ★/★★/★★★★ visi, ★★★ dalis, ★★★★★ jokių
        const lined = ia.slots.filter((s) => s.lined).length;
        if (level === 3) {
          expect(lined).toBeGreaterThan(0);
          expect(lined).toBeLessThan(ia.slots.length);
        } else {
          expect(lined).toBe(level === 5 ? 0 : ia.slots.length);
        }
      }
      // ≥ 8 skirtingi paveikslėliai lygyje (founderis 2026-12-14: be pasikartojimų)
      expect(silhouettes.size).toBeGreaterThanOrEqual(8);
    },
    60_000,
  );

  it('priimamas bet kuris tinkamas sudėliojimas; ne taip pasukta ar ne visos — ne', () => {
    for (const level of LEVELS) {
      for (const seed of SEEDS.slice(0, 60)) {
        const t = gen.generate(seed, level);
        const { ia, sol } = tan(t);
        expect(checkAnswer(t, { kind: 'tangram', placement: sol.placement }).correct).toBe(true);
        // vienodos figūros sukeistos vietomis — irgi teisinga
        const ids = Object.keys(sol.placement);
        const shapeOf = (id: string) => ia.pieces.find((p) => p.id === id)!.shape;
        const twin = ids.flatMap((a) =>
          ids.filter((b) => b > a && shapeOf(a) === shapeOf(b)).map((b) => [a, b] as const),
        )[0];
        if (twin) {
          const [a, b] = twin;
          const swapped = { ...sol.placement, [a]: sol.placement[b]!, [b]: sol.placement[a]! };
          expect(checkAnswer(t, { kind: 'tangram', placement: swapped }).correct).toBe(true);
        }
        // trūksta vienos
        const [first, ...rest] = ids;
        const partial = Object.fromEntries(rest.map((id) => [id, sol.placement[id]!]));
        expect(checkAnswer(t, { kind: 'tangram', placement: partial }).correct).toBe(false);
        // pagalba randa žingsnį, kurį priima tangramStep
        const h = tangramHint(t, {}, null);
        expect(h && tangramStep(t, {}, h.piece, h)).toBe(true);
        // pirmoji figūra pasukta ne taip (toje pačioje vietoje) — atmetama
        const at = sol.placement[first!]!;
        const bad = ROTS.find(
          (r) => fitKey(shapeOf(first!), r) !== fitKey(shapeOf(first!), at.rot),
        );
        if (bad !== undefined) {
          const wrong = { ...sol.placement, [first!]: { ...at, rot: bad } };
          expect(checkAnswer(t, { kind: 'tangram', placement: wrong }).correct).toBe(false);
        }
      }
    }
  });

  it('vaikas niekada neįstringa: bet kokia priimtų žingsnių seka baigiasi sudėliotu paveikslėliu', () => {
    for (const level of LEVELS) {
      for (const seed of SEEDS.slice(0, 12)) {
        const t = gen.generate(seed, level);
        const { ia, sol } = tan(t);
        const rng = createRng(seed);
        const placed: TanPlacement = {};
        for (let step = 0; step < Object.keys(sol.placement).length; step++) {
          const moves = ia.pieces
            .filter((p) => !placed[p.id])
            .flatMap((p) =>
              allPlacements(p.shape, ia.w, ia.h)
                .filter((q) => tangramStep(t, placed, p.id, q))
                .map((q) => ({ id: p.id, at: { x: q.x, y: q.y, rot: q.rot } })),
            );
          expect(moves.length).toBeGreaterThan(0);
          const m = rng.pick(moves);
          placed[m.id] = m.at;
        }
        expect(tangramDone(t, placed)).toBe(true);
        expect(checkAnswer(t, { kind: 'tangram', placement: placed }).correct).toBe(true);
      }
    }
  }, 60_000);

  it('★★★★★ be triuko: nereikalinga figūra retai didžiausia, rūšys įvairios', () => {
    let biggest = 0;
    const kinds = new Set<string>();
    const area = (s: SlotDef['shape']) => polygonArea(shapePoints(s, 0));
    for (const seed of SEEDS) {
      const { ia, sol } = tan(gen.generate(seed, 5));
      const extra = ia.pieces.find((p) => !sol.placement[p.id])!;
      kinds.add(extra.shape);
      const rest = ia.pieces.filter((p) => p !== extra).map((p) => area(p.shape));
      biggest += area(extra.shape) > Math.max(...rest) ? 1 : 0;
    }
    expect(biggest / SEEDS.length).toBeLessThan(0.3);
    expect(kinds.size).toBeGreaterThanOrEqual(5);
  });

  it('kitoks nei kontūrai sudėliojimas tinka: du kvadratai — į stačiakampio vietą', () => {
    const rect = atomMask(placedPoints('rect', 0, 0, 0), 2, 1);
    expect(canTile(rect, ['sq', 'sq'], 2, 1)).toBe(true);
    expect(canTile(rect, ['tri', 'para', 'tri'], 2, 1)).toBe(true);
    expect(canTile(rect, ['tri', 'tri'], 2, 1)).toBe(false);
    expect(canTile(rect, ['sq', 'tri'], 2, 1)).toBe(false);
  });
});
