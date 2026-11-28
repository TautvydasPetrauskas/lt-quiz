/**
 * Spalvinimo paveikslėlių „įrankiai“: tipai ir pagalbinės formos (fonas, žemė, vaivorykštės juosta,
 * pyrago skiltis, žiedlapiai). Paveikslėliai — `coloring.ts` ir `coloring-more.ts`.
 */
export type SvgShape =
  | { tag: 'path'; d: string }
  | { tag: 'circle'; cx: number; cy: number; r: number }
  | { tag: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  | { tag: 'rect'; x: number; y: number; width: number; height: number; rx?: number }
  | { tag: 'polygon'; points: string };

export type Region = SvgShape & { id: string; bg?: boolean };
/** `fill: true` — užpildytas rašalo spalva (akys); kitaip tik linija. */
export type Detail = SvgShape & { fill?: boolean };

export type ColoringPicture = {
  id: string;
  /** LT pavadinimas (tėvams / ateičiai balsui). */
  title: string;
  regions: Region[];
  details?: Detail[];
};

export const BG: Region = { id: 'bg', bg: true, tag: 'rect', x: 0, y: 0, width: 200, height: 200 };
export const ground = (y = 178): Region => ({
  id: 'ground',
  tag: 'rect',
  x: -4,
  y,
  width: 208,
  height: 200 - y + 4,
});

/** Vaivorykštės juosta: pusžiedis tarp spindulių R ir r, centras (100, cy). */
export const band = (id: string, R: number, r: number, cy = 150): Region => ({
  id,
  tag: 'path',
  d: `M${100 - R} ${cy} A ${R} ${R} 0 0 1 ${100 + R} ${cy} L ${100 + r} ${cy} A ${r} ${r} 0 0 0 ${100 - r} ${cy} Z`,
});

const r1 = (n: number) => Math.round(n * 10) / 10;
const pt = (cx: number, cy: number, r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r1(cx + r * Math.cos(a)), r1(cy + r * Math.sin(a))] as const;
};

/** Apskritimo skiltis (kaip pyrago gabalas) nuo kampo a0 iki a1 (laipsniai, 0 = viršus, pagal laikrodžio rodyklę). */
export const wedge = (
  id: string,
  cx: number,
  cy: number,
  r: number,
  a0: number,
  a1: number,
): Region => {
  const [x0, y0] = pt(cx, cy, r, a0);
  const [x1, y1] = pt(cx, cy, r, a1);
  return {
    id,
    tag: 'path',
    d: `M${cx} ${cy} L${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1} Z`,
  };
};

/** N žiedlapių / spindulių aplink centrą: kiekvienas — smailus lapelis (kelias) nuo spindulio r0 iki r1. */
export const petals = (
  prefix: string,
  n: number,
  cx: number,
  cy: number,
  r0: number,
  r1x: number,
  width: number,
  offset = 0,
): Region[] =>
  Array.from({ length: n }, (_, i) => {
    const a = offset + (360 / n) * i;
    const [bx1, by1] = pt(cx, cy, r0, a - width);
    const [bx2, by2] = pt(cx, cy, r0, a + width);
    const [tx, ty] = pt(cx, cy, r1x, a);
    const [c1x, c1y] = pt(cx, cy, (r0 + r1x) / 2 + 6, a - width * 1.2);
    const [c2x, c2y] = pt(cx, cy, (r0 + r1x) / 2 + 6, a + width * 1.2);
    return {
      id: `${prefix}-${i + 1}`,
      tag: 'path',
      d: `M${bx1} ${by1} Q ${c1x} ${c1y} ${tx} ${ty} Q ${c2x} ${c2y} ${bx2} ${by2} Z`,
    } satisfies Region;
  });

/** N trikampių spindulių (saulė): pagrindas ant r0, viršūnė ant r1. */
export const rays = (
  prefix: string,
  n: number,
  cx: number,
  cy: number,
  r0: number,
  r1x: number,
  width: number,
): Region[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (360 / n) * i;
    const [ax, ay] = pt(cx, cy, r0, a - width);
    const [bx, by] = pt(cx, cy, r0, a + width);
    const [tx, ty] = pt(cx, cy, r1x, a);
    return {
      id: `${prefix}-${i + 1}`,
      tag: 'polygon',
      points: `${ax},${ay} ${tx},${ty} ${bx},${by}`,
    } satisfies Region;
  });

/**
 * Gražesnė saulė (founderis: „saulytė visai negraži“): diskas + 8 smailūs spinduliai su tarpeliu +
 * linksmas veidukas (užmerktos akytės, šypsena). Spinduliai — atskiri plotai (galima spalvinti).
 */
export function sun(
  cx: number,
  cy: number,
  r: number,
  prefix = 'sun',
): { regions: Region[]; details: Detail[] } {
  const e = r * 0.36;
  return {
    regions: [
      ...rays(`${prefix}-ray`, 8, cx, cy, r + 3, r * 1.8, 13),
      { id: prefix, tag: 'circle', cx, cy, r },
    ],
    details: [
      // akytės — „^ ^“ lankeliai (linksmos, užmerktos)
      {
        tag: 'path',
        d: `M${r1(cx - e - 3)} ${r1(cy - 2)} Q ${r1(cx - e)} ${r1(cy - 6)} ${r1(cx - e + 3)} ${r1(cy - 2)}`,
      },
      {
        tag: 'path',
        d: `M${r1(cx + e - 3)} ${r1(cy - 2)} Q ${r1(cx + e)} ${r1(cy - 6)} ${r1(cx + e + 3)} ${r1(cy - 2)}`,
      },
      {
        tag: 'path',
        d: `M${r1(cx - r * 0.4)} ${r1(cy + r * 0.25)} Q ${cx} ${r1(cy + r * 0.65)} ${r1(cx + r * 0.4)} ${r1(cy + r * 0.25)}`,
      },
    ],
  };
}

/** Debesėlis — viena forma su kauburėliais viršuje ir plokščiu dugnu (ne atskiri apskritimai-burbulai). */
export function cloud(id: string, cx: number, cy: number, s: number): Region {
  const p = (dx: number, dy: number) => `${r1(cx + dx * s)} ${r1(cy + dy * s)}`;
  const a = (r: number) => `${r1(r * s)} ${r1(r * s)}`;
  return {
    id,
    tag: 'path',
    d:
      `M${p(-1, 0.4)} A ${a(0.36)} 0 0 1 ${p(-0.62, -0.08)} A ${a(0.42)} 0 0 1 ${p(-0.05, -0.42)} ` +
      `A ${a(0.46)} 0 0 1 ${p(0.66, -0.12)} A ${a(0.34)} 0 0 1 ${p(1, 0.4)} Z`,
  };
}
