import type { NounForms } from '@/engine/lt';

import type { ColorId } from './sprites';

/**
 * „Sujunk taškus“ paveikslėliai: uždaras daugiakampis, taškai **piešimo tvarka**, koordinatės 0–100.
 * Sujungus visus — plotas nusidažo `fill` spalva ir balsas pasako, kas tai („Žuvytė!“).
 *
 * Taisyklė (tikrina testas): bet kurie du taškai ≥ 28 vienetų vienas nuo kito — tada net žemiausiame
 * ekrane (telefonas gulsčiai, piešinys ~240 px: 28 × 0,84 × 2,4 ≈ 57 px) taško mygtukai ≥ 56 px nepersidengia.
 * Todėl paveikslėliai stambūs ir paprasti, iki 12 taškų.
 */
/**
 * Detalės (SVG `path`, koordinatės 0–100), atsirandančios sujungus — kad būtų tikras paveikslėlis (katinas su
 * akimis, namas su durimis), ne vien nuspalvintas daugiakampis (founderis 2026-12-14: „sujunk taškus — šūdas“).
 * `fill`: 'line' — tamsi (akys), 'white' — balta (dėmės, langai), 'none' — tik linija.
 */
export type DotDetail = { d: string; fill: 'line' | 'white' | 'none' };
export type DotPicture = {
  id: string;
  noun: Pick<NounForms, 'gender' | 'nomSg'>;
  fill: ColorId;
  points: [number, number][];
  details: DotDetail[];
};

/** apskritimas kaip SVG path (cx, cy, r) */
const dot = (cx: number, cy: number, r: number) =>
  `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`;
/** akis: balta su tamsiu vyzdžiu */
const eye = (cx: number, cy: number, r = 6): DotDetail[] => [
  { d: dot(cx, cy, r), fill: 'white' },
  { d: dot(cx + r * 0.25, cy + r * 0.15, r * 0.5), fill: 'line' },
];
const smile = (cx: number, cy: number, w: number): DotDetail => ({
  d: `M ${cx - w} ${cy} Q ${cx} ${cy + w * 0.8} ${cx + w} ${cy}`,
  fill: 'none',
});

const round = (n: number) => Math.round(n * 10) / 10;

/** Žvaigždė: 5 išoriniai + 5 vidiniai kampai, pradedant viršūne, pagal laikrodžio rodyklę. */
const starPoints = (): [number, number][] =>
  Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? 48 : 26;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    return [round(50 + r * Math.cos(a)), round(54 + r * Math.sin(a))];
  });

export const DOT_PICTURES: DotPicture[] = [
  {
    id: 'kite',
    noun: { gender: 'm', nomSg: 'aitvaras' },
    fill: 'red',
    points: [
      [50, 4],
      [86, 44],
      [50, 96],
      [14, 44],
    ],
    details: [{ d: 'M 50 4 L 50 96 M 14 44 L 86 44', fill: 'none' }],
  },
  {
    id: 'house',
    noun: { gender: 'm', nomSg: 'namas' },
    fill: 'orange',
    points: [
      [50, 6],
      [92, 46],
      [80, 94],
      [20, 94],
      [8, 46],
    ],
    details: [
      { d: 'M 42 94 L 42 68 L 58 68 L 58 94', fill: 'white' },
      { d: 'M 24 52 h 14 v 12 h -14 Z', fill: 'white' },
      { d: 'M 62 52 h 14 v 12 h -14 Z', fill: 'white' },
    ],
  },
  {
    id: 'gem',
    noun: { gender: 'm', nomSg: 'deimantas' },
    fill: 'blue',
    points: [
      [28, 12],
      [72, 12],
      [94, 40],
      [50, 92],
      [6, 40],
    ],
    details: [
      {
        d: 'M 6 40 L 94 40 M 28 12 L 38 40 L 50 92 M 72 12 L 62 40 L 50 92 M 50 12 L 38 40 M 50 12 L 62 40',
        fill: 'none',
      },
    ],
  },
  {
    id: 'boat',
    noun: { gender: 'm', nomSg: 'laivelis' },
    fill: 'yellow',
    points: [
      [50, 4],
      [72, 42],
      [96, 62],
      [74, 94],
      [26, 94],
      [4, 62],
    ],
    details: [
      { d: 'M 50 4 L 50 62 M 4 62 L 96 62', fill: 'none' },
      { d: dot(30, 78, 5), fill: 'white' },
      { d: dot(50, 78, 5), fill: 'white' },
      { d: dot(70, 78, 5), fill: 'white' },
    ],
  },
  {
    id: 'fish',
    noun: { gender: 'f', nomSg: 'žuvytė' },
    fill: 'blue',
    points: [
      [94, 50],
      [62, 14],
      [36, 36],
      [6, 14],
      [6, 86],
      [36, 64],
      [62, 86],
    ],
    details: [...eye(72, 42, 6), { d: 'M 50 30 Q 56 50 50 70', fill: 'none' }, smile(82, 58, 5)],
  },
  {
    id: 'tree',
    noun: { gender: 'f', nomSg: 'eglutė' },
    fill: 'green',
    points: [
      [50, 4],
      [94, 70],
      [64, 70],
      [64, 98],
      [36, 98],
      [36, 70],
      [6, 70],
    ],
    details: [
      { d: dot(40, 46, 4), fill: 'white' },
      { d: dot(60, 34, 4), fill: 'white' },
      { d: dot(28, 62, 4), fill: 'white' },
      { d: dot(70, 60, 4), fill: 'white' },
      { d: dot(50, 56, 4), fill: 'white' },
    ],
  },
  {
    id: 'crown',
    noun: { gender: 'f', nomSg: 'karūna' },
    fill: 'yellow',
    points: [
      [6, 86],
      [6, 24],
      [28, 52],
      [50, 12],
      [72, 52],
      [94, 24],
      [94, 86],
    ],
    details: [
      { d: dot(28, 72, 6), fill: 'white' },
      { d: dot(50, 72, 6), fill: 'white' },
      { d: dot(72, 72, 6), fill: 'white' },
      { d: dot(50, 12, 3), fill: 'line' },
    ],
  },
  {
    id: 'rocket',
    noun: { gender: 'f', nomSg: 'raketa' },
    fill: 'purple',
    points: [
      [50, 2],
      [72, 28],
      [72, 64],
      [92, 94],
      [50, 84],
      [8, 94],
      [28, 64],
      [28, 28],
    ],
    details: [
      { d: dot(50, 40, 10), fill: 'white' },
      { d: 'M 40 84 L 50 100 L 60 84', fill: 'none' },
      { d: 'M 28 64 L 72 64', fill: 'none' },
    ],
  },
  {
    id: 'cat',
    noun: { gender: 'm', nomSg: 'katinas' },
    fill: 'orange',
    points: [
      [10, 6],
      [36, 30],
      [64, 30],
      [90, 6],
      [94, 60],
      [72, 92],
      [28, 92],
      [6, 60],
    ],
    details: [
      ...eye(36, 52, 7),
      ...eye(64, 52, 7),
      { d: 'M 46 66 L 54 66 L 50 72 Z', fill: 'line' },
      smile(50, 74, 8),
      { d: 'M 30 70 L 12 66 M 30 76 L 12 80 M 70 70 L 88 66 M 70 76 L 88 80', fill: 'none' },
    ],
  },
  {
    id: 'tulip',
    noun: { gender: 'f', nomSg: 'tulpė' },
    fill: 'red',
    points: [
      [18, 20],
      [36, 42],
      [50, 16],
      [64, 42],
      [82, 20],
      [80, 66],
      [50, 82],
      [20, 66],
    ],
    details: [
      { d: 'M 36 42 L 50 64 L 64 42', fill: 'none' },
      { d: 'M 50 82 L 50 100', fill: 'none' },
    ],
  },
  {
    id: 'mushroom',
    noun: { gender: 'm', nomSg: 'grybas' },
    fill: 'red',
    points: [
      [50, 6],
      [80, 16],
      [96, 46],
      [66, 52],
      [66, 94],
      [34, 94],
      [34, 52],
      [4, 46],
      [20, 16],
    ],
    details: [
      { d: dot(30, 30, 6), fill: 'white' },
      { d: dot(56, 20, 7), fill: 'white' },
      { d: dot(76, 36, 5), fill: 'white' },
      { d: dot(44, 40, 4), fill: 'white' },
      ...eye(43, 70, 4),
      ...eye(57, 70, 4),
      smile(50, 82, 5),
    ],
  },
  {
    id: 'heart',
    noun: { gender: 'f', nomSg: 'širdelė' },
    fill: 'red',
    points: [
      [50, 30],
      [68, 8],
      [94, 24],
      [96, 52],
      [72, 76],
      [50, 96],
      [28, 76],
      [4, 52],
      [6, 24],
      [32, 8],
    ],
    details: [
      { d: 'M 18 32 Q 20 20 32 18', fill: 'none' },
      ...eye(38, 48, 6),
      ...eye(62, 48, 6),
      smile(50, 64, 8),
    ],
  },
  {
    id: 'star',
    noun: { gender: 'f', nomSg: 'žvaigždė' },
    fill: 'yellow',
    points: starPoints(),
    details: [...eye(42, 50, 5), ...eye(58, 50, 5), smile(50, 64, 7)],
  },
  {
    id: 'butterfly',
    noun: { gender: 'm', nomSg: 'drugelis' },
    fill: 'purple',
    points: [
      [50, 30],
      [80, 6],
      [96, 34],
      [72, 52],
      [92, 80],
      [64, 96],
      [50, 70],
      [36, 96],
      [8, 80],
      [28, 52],
      [4, 34],
      [20, 6],
    ],
    details: [
      { d: 'M 50 30 L 50 74', fill: 'none' },
      { d: 'M 50 30 Q 44 16 38 12 M 50 30 Q 56 16 62 12', fill: 'none' },
      { d: dot(28, 30, 6), fill: 'white' },
      { d: dot(72, 30, 6), fill: 'white' },
      { d: dot(30, 78, 5), fill: 'white' },
      { d: dot(70, 78, 5), fill: 'white' },
    ],
  },
];

/** Mažiausias atstumas tarp bet kurių dviejų taškų (testui ir derinimui). */
export function minDotDistance(points: [number, number][]): number {
  let min = Infinity;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const [ax, ay] = points[i]!;
      const [bx, by] = points[j]!;
      min = Math.min(min, Math.hypot(ax - bx, ay - by));
    }
  }
  return min;
}
