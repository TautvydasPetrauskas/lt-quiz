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
export type DotPicture = {
  id: string;
  noun: Pick<NounForms, 'gender' | 'nomSg'>;
  fill: ColorId;
  points: [number, number][];
};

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
  },
  { id: 'star', noun: { gender: 'f', nomSg: 'žvaigždė' }, fill: 'yellow', points: starPoints() },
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
