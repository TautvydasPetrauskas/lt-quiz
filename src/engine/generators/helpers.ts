import type { Rng } from '../rng';
import type { Item, Option } from '../types';

export const num = (value: number): Item => ({ kind: 'number', value });

/**
 * Skaičių variantai: teisingas + artimi klaidingi (±1, ±2 — tipiškos vaikų klaidos), sumaišyti.
 * Visi variantai [min, max] ribose ir unikalūs.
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
  const values = new Set<number>([correct]);
  const near = rng
    .shuffle([correct - 1, correct + 1, correct - 2, correct + 2])
    .filter((v) => v >= min && v <= max);
  for (const v of near) {
    if (values.size >= count) {
      break;
    }
    values.add(v);
  }
  while (values.size < count) {
    values.add(rng.int(min, max));
  }
  const shuffled = rng.shuffle([...values]);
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
