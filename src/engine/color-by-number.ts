import { COLORING_PICTURES } from '@/content/coloring';
import type { PaintId } from '@/content/drawing';

import { numberToWords } from './lt';
import { createRng } from './rng';
import { speak } from './speech';
import type { Level, Speech } from './types';

/**
 * „Spalvink pagal skaičių“ (scope.md: „Piešimas… Toliau: sujunk taškus, spalvink pagal skaičių“; 07 dok. 8 eilutė).
 * Tie patys SVG spalvinimo paveikslėliai: plotuose — skaičiai, legendoje — „1 = spalva“. Vaikas pasirenka spalvą
 * ir spaudžia plotus; ne ta spalva — plotas nenusidažo, balsas paprašo pažiūrėti į skaičių.
 *
 * Kad nebūtų triuko „1 visada raudona“ (generators.md), skaičių ir spalvų poros kaskart kitos (seed).
 * UI tik rodo; ar tinka — `checkPaint`.
 */

/** Plotų grupė — viena natūrali spalva. `small` — mažyčiai plotai (spinduliai, taškai): tik skaitmuo, ne „1+2“. */
type Group = { regions: string[]; color: PaintId; small?: true };
type CbnDef = { pictureId: string; groups: Group[] };

/** Paveikslėliai ir jų spalvos (2–5 spalvos). Nesąrašiniai plotai (fonas) — spalvinami laisvai. */
export const CBN_PICTURES: CbnDef[] = [
  {
    pictureId: 'sun',
    groups: [
      { regions: ['sun'], color: 'yellow' },
      // spinduliai siauri — tik skaitmuo (ne „1+2“)
      {
        regions: Array.from({ length: 10 }, (_, i) => `ray-${i + 1}`),
        color: 'yellow',
        small: true,
      },
      { regions: ['cheek-l', 'cheek-r'], color: 'pink', small: true },
    ],
  },
  {
    pictureId: 'apple',
    groups: [
      { regions: ['body'], color: 'red' },
      { regions: ['leaf'], color: 'green' },
      { regions: ['stem'], color: 'brown', small: true },
    ],
  },
  {
    pictureId: 'ladybug',
    groups: [
      { regions: ['body'], color: 'red' },
      { regions: ['head', 'spot-1', 'spot-2', 'spot-3', 'spot-4'], color: 'black', small: true },
      { regions: ['leaf'], color: 'green' },
    ],
  },
  {
    pictureId: 'carrot',
    groups: [
      { regions: ['carrot'], color: 'orange' },
      { regions: ['leaf-1', 'leaf-2', 'leaf-3'], color: 'green', small: true },
      { regions: ['ground'], color: 'brown' },
    ],
  },
  {
    pictureId: 'frog',
    groups: [
      { regions: ['head', 'pad'], color: 'green' },
      { regions: ['body', 'leg-l', 'leg-r'], color: 'green', small: true },
      { regions: ['belly'], color: 'yellow' },
      { regions: ['cheek-l', 'cheek-r'], color: 'pink', small: true },
    ],
  },
  {
    pictureId: 'balloons',
    groups: [
      { regions: ['balloon-1'], color: 'red' },
      { regions: ['balloon-2'], color: 'blue' },
      { regions: ['balloon-3'], color: 'yellow' },
    ],
  },
  {
    pictureId: 'ice-cream',
    groups: [
      { regions: ['cone'], color: 'orange' },
      { regions: ['scoop-1'], color: 'pink' },
      { regions: ['scoop-2'], color: 'yellow' },
      { regions: ['cherry'], color: 'red', small: true },
    ],
  },
  {
    pictureId: 'tree',
    groups: [
      { regions: ['crown-l', 'crown-r', 'crown-top'], color: 'green' },
      { regions: ['trunk'], color: 'brown' },
      { regions: ['apple-1', 'apple-2', 'apple-3', 'apple-4'], color: 'red', small: true },
      { regions: ['ground'], color: 'yellow' },
    ],
  },
  {
    pictureId: 'house',
    groups: [
      { regions: ['walls'], color: 'yellow' },
      { regions: ['roof'], color: 'red' },
      { regions: ['chimney'], color: 'red', small: true },
      { regions: ['door'], color: 'brown' },
      { regions: ['window-l', 'window-r'], color: 'blue', small: true },
    ],
  },
  {
    pictureId: 'car',
    groups: [
      { regions: ['body'], color: 'red' },
      { regions: ['cabin'], color: 'red', small: true },
      { regions: ['window-l', 'window-r'], color: 'blue', small: true },
      { regions: ['wheel-l', 'wheel-r'], color: 'black', small: true },
      { regions: ['light', 'hub-l', 'hub-r'], color: 'yellow', small: true },
      { regions: ['ground'], color: 'green' },
    ],
  },
  {
    pictureId: 'rainbow',
    groups: [
      { small: true, regions: ['band-1'], color: 'red' },
      { small: true, regions: ['band-2'], color: 'orange' },
      { small: true, regions: ['band-3'], color: 'yellow' },
      { small: true, regions: ['band-4'], color: 'green' },
      { small: true, regions: ['band-5'], color: 'blue' },
      // spinduliai mažyčiai — laisvi (be skaičių)
      { regions: ['sun'], color: 'yellow', small: true },
    ],
  },
];

/**
 * Lygiai (iš „Skaičių pažinimo“ įgūdžio):
 *  L1 2–3 spalvos, skaitmenys   L2 iki 4 spalvų   L3 visi paveikslėliai
 *  L4 dideliuose plotuose — sudėtis („1+2“)   L5 sudėtis ir atimtis („4−1“)
 */
const LEVELS: Record<Level, { maxColors: number; math: 'none' | 'plus' | 'both' }> = {
  1: { maxColors: 3, math: 'none' },
  2: { maxColors: 4, math: 'none' },
  3: { maxColors: 5, math: 'none' },
  4: { maxColors: 5, math: 'plus' },
  5: { maxColors: 5, math: 'both' },
};

/** Skirtingų spalvų skaičius (rainbow: geltona dviem grupėm — viena spalva, vienas skaičius). */
const colorsOf = (d: CbnDef) => [...new Set(d.groups.map((g) => g.color))];

export type CbnTask = {
  pictureId: string;
  level: Level;
  /** legenda: skaičius → spalva, didėjančia tvarka */
  legend: { n: number; color: PaintId }[];
  /** plotas → koks skaičius ir kas jame parašyta („2“, „1+1“) */
  labels: Record<string, { n: number; text: string }>;
};

export function cbnPictures(level: Level): CbnDef[] {
  return CBN_PICTURES.filter((d) => colorsOf(d).length <= LEVELS[level].maxColors);
}

export function createCbn(seed: number, level: Level, avoid?: string): CbnTask {
  const rng = createRng(seed);
  const pool = cbnPictures(level);
  const def = rng.pick(pool.length > 1 ? pool.filter((d) => d.pictureId !== avoid) : pool);
  const colors = colorsOf(def);
  const numbers = rng.shuffle(colors.map((_, i) => i + 1));
  const numberOf = new Map(colors.map((c, i) => [c, numbers[i]!]));
  const math = LEVELS[level].math;

  const labels: CbnTask['labels'] = {};
  for (const g of def.groups) {
    const n = numberOf.get(g.color)!;
    for (const id of g.regions) {
      let text = String(n);
      if (math !== 'none' && !g.small) {
        if (math === 'both' && rng.next() < 0.5) {
          const b = rng.int(1, 3);
          text = `${n + b}−${b}`;
        } else if (n >= 2) {
          const a = rng.int(1, n - 1);
          text = `${a}+${n - a}`;
        }
      }
      labels[id] = { n, text };
    }
  }
  return {
    pictureId: def.pictureId,
    level,
    legend: colors.map((c) => ({ n: numberOf.get(c)!, color: c })).toSorted((a, b) => a.n - b.n),
    labels,
  };
}

export type PaintResult = 'free' | 'correct' | 'wrong';

/** Ar spalva tinka plotui. Plotas be skaičiaus (fonas) — laisvas. */
export function checkPaint(task: CbnTask, regionId: string, paint: PaintId): PaintResult {
  const label = task.labels[regionId];
  if (!label) {
    return 'free';
  }
  return task.legend.find((l) => l.n === label.n)?.color === paint ? 'correct' : 'wrong';
}

/** Visi plotai su skaičiais nuspalvinti teisingai. */
export const isCbnDone = (task: CbnTask, fills: Record<string, string>) =>
  Object.keys(task.labels).every((id) => checkPaint(task, id, fills[id] as PaintId) === 'correct');

// ─── Frazės ───────────────────────────────────────────────────────────────────

export const CBN_UI = {
  intro: 'Spalvink pagal skaičius! Pasirink spalvą ir spausk plotus su tuo skaičiumi.',
  introMath: 'Spalvink pagal skaičius! Suskaičiuok, kiek bus, ir rask tą spalvą.',
  wrong: 'Pažiūrėk į skaičių ir rask tokią spalvą apačioje.',
  done: 'Valio! Paveikslėlis nuspalvintas!',
};

const COLOR_WORD: Partial<Record<PaintId, string>> = {
  red: 'Raudona',
  blue: 'Mėlyna',
  green: 'Žalia',
  yellow: 'Geltona',
  orange: 'Oranžinė',
  purple: 'Violetinė',
  pink: 'Rožinė',
  brown: 'Ruda',
  black: 'Juoda',
};

/** Paspaudus legendą: „Raudona – du.“ (skaičius — abstraktus, vyr. g.) */
export const legendText = (color: PaintId, n: number) =>
  `${COLOR_WORD[color] ?? ''} – ${numberToWords(n)}.`;
export const legendSay = (color: PaintId, n: number): Speech => speak(legendText(color, n));

export const CBN_PHRASES: string[] = [
  ...Object.values(CBN_UI),
  ...[...new Set(CBN_PICTURES.flatMap(colorsOf))].flatMap((c) =>
    Array.from({ length: 5 }, (_, i) => legendText(c, i + 1)),
  ),
];

/** Paveikslėliai — tikrai yra spalvinimo knygelėje (testas). */
export const cbnPictureIds = () => CBN_PICTURES.map((d) => d.pictureId);
export const coloringPicture = (id: string) => COLORING_PICTURES.find((p) => p.id === id);
