/**
 * Grynos išdėstymo funkcijos renderiams (be React) — kad objektų vietos būtų stabilios
 * tarp render'ių ir tos pačios tai pačiai užduočiai (seed iš task.id, ne Math.random).
 */

/** Objekto dydis pagal kiekį ekrane: kuo daugiau, tuo mažesni (bet ≥ 36 px telefone). */
export function itemSize(count: number): string {
  if (count <= 5) {
    return 'size-14 md:size-24';
  }
  if (count <= 10) {
    return 'size-11 md:size-20';
  }

  return 'size-9 md:size-14';
}

/** Eilėmis po 5 (kaip dešimtukų rėmelis) — lengviau skaičiuoti „penki ir dar…“. */
export function rows<T>(list: readonly T[], perRow = 5): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < list.length; i += perRow) {
    out.push(list.slice(i, i + perRow));
  }

  return out;
}

/**
 * Kauliuko taškai 3×3 tinklelyje (0..8, eilutėmis). 1–6 — kaip tikras kauliukas.
 * Daugiau nei 6 → keli kauliukai (`diceSplit`).
 */
const DICE: Record<number, number[]> = {
  1: [4],
  2: [2, 6],
  3: [2, 4, 6],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

export const dicePips = (n: number): number[] => DICE[n] ?? [];

/** 7 → [5, 2], 10 → [5, 5]: pirmas kauliukas pilnas penketas, kad matytųsi „penki ir dar“. */
export function diceSplit(n: number): number[] {
  if (n <= 6) {
    return [n];
  }
  const out: number[] = [];
  let left = n;
  while (left > 0) {
    const take = Math.min(5, left);
    out.push(take);
    left -= take;
  }

  return out;
}

/** FNV-1a → 32 bit — stabilus seed iš užduoties id. */
function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }

  return h >>> 0;
}

function rand(seed: number) {
  let a = seed;

  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type ScatterSpot = {
  /** tinklelio stulpelis / eilutė (1-based, CSS grid) */
  col: number;
  row: number;
  /** poslinkis langelio viduje, % nuo objekto dydžio (−20..20) */
  dx: number;
  dy: number;
  /** pasukimas laipsniais (−12..12) — „išbarstyta“, bet neperdengia */
  rotate: number;
};

/**
 * „Išbarstyta“ be persidengimų: tinklelis šiek tiek didesnis nei objektų, langeliai
 * sumaišomi, objektas langelyje truputį pastumtas ir pasuktas. Tinklelis platesnis nei aukštas.
 * `maxCols` — siauram ekranui (telefonas stačiai: 4 taikiniai po ≥ 64 px + tarpai).
 */
export function scatterLayout(
  count: number,
  key: string,
  maxCols = Infinity,
): { cols: number; rowsCount: number; spots: ScatterSpot[] } {
  const r = rand(hash(key));
  const cells = Math.ceil(count * 1.35);
  const cols = Math.min(maxCols, Math.max(3, Math.ceil(Math.sqrt(cells * 1.6))));
  const rowsCount = Math.max(1, Math.ceil(cells / cols));
  const all = Array.from({ length: cols * rowsCount }, (_, i) => i);
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [all[i], all[j]] = [all[j]!, all[i]!];
  }
  const spots = all.slice(0, count).map((cell) => ({
    col: (cell % cols) + 1,
    row: Math.floor(cell / cols) + 1,
    dx: Math.round((r() - 0.5) * 40),
    dy: Math.round((r() - 0.5) * 40),
    rotate: Math.round((r() - 0.5) * 24),
  }));

  return { cols, rowsCount, spots };
}
