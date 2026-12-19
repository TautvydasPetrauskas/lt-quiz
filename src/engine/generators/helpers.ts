import type { Rng } from '../rng';
import type { Item, Option } from '../types';

export const num = (value: number): Item => ({ kind: 'number', value });

/**
 * Skaičių variantai: teisingas + artimi klaidingi (±1, ±2… — tipiškos vaikų klaidos), sumaišyti.
 * Visi variantai [min, max] ribose ir unikalūs.
 *
 * Teisingo vieta tarp variantų (surikiavus pagal dydį) — atsitiktinė: kiek klaidingų žemiau, kiek aukščiau,
 * parenkama tolygiai. Anksčiau ±1, ±2 iš abiejų pusių → teisingas beveik visada vidurinis (5 variantai: ~85 %),
 * o iš 4 niekada kraštinis — vaikas galėjo „atspėti“ neskaičiuodamas (auditas 2026-12-19, 17 dok.).
 */
export function numberOptions(
  rng: Rng,
  correct: number,
  count: number,
  min: number,
  max: number,
): { options: Option[]; correctId: string } {
  if (max - min + 1 < count) {
    throw new Error(`numberOptions: per siauras intervalas [${min},${max}] ${count} variantams`);
  }
  const wrong = count - 1;
  const roomBelow = Math.max(0, correct - min);
  const roomAbove = Math.max(0, max - correct);
  const below = rng.int(Math.max(0, wrong - roomAbove), Math.min(wrong, roomBelow));
  const above = wrong - below;
  // iš artimiausių (k + 1) vienoje pusėje paimami k — dažniausiai ±1, ±2, kartais su tarpu
  const side = (k: number, dir: -1 | 1, room: number): number[] => {
    const pool = range(1, Math.min(room, k + 1)).map((d) => correct + dir * d);
    return rng.shuffle(pool).slice(0, k);
  };
  const values = [correct, ...side(below, -1, roomBelow), ...side(above, 1, roomAbove)];
  const shuffled = rng.shuffle(values);
  const options = shuffled.map((v, i) => ({ id: `o${i}`, item: num(v) }));
  const correctId = options.find((o) => o.item.kind === 'number' && o.item.value === correct)!.id;
  return { options, correctId };
}

/** Lygio parametrų paėmimas su aiškia klaida, jei lygis nepalaikomas. */
export function levelParams<T>(table: Record<number, T>, level: number, generatorId: string): T {
  const p = table[level];
  if (!p) {
    throw new Error(`${generatorId}: lygis ${level} nepalaikomas`);
  }
  return p;
}

export function range(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}
