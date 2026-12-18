import {
  allPlacements,
  atomMask,
  placedPoints,
  type TanRot,
  type TanShape,
} from '@/content/tangram';

import type { Interaction, TanPlacement, Task } from './types';

/**
 * „Dėlionė iš figūrų“ logika: siluetas = atomų kaukė, figūra = atomų kaukė. Priimamas BET KURIS teisingas
 * sudėliojimas (be kontūrų vaikas gali rasti kitą — pvz. du kvadratus vietoj stačiakampio vietos), bet tik toks
 * žingsnis, po kurio likusias figūras dar įmanoma sudėti (vaikas niekada neįstringa aklavietėje).
 */
type Ia = Extract<Interaction, { kind: 'tangram' }>;

const tan = (task: Task): Ia | null =>
  task.interaction.kind === 'tangram' ? task.interaction : null;

export const silhouetteMask = (ia: Ia): bigint =>
  ia.slots.reduce((m, s) => m | atomMask(placedPoints(s.shape, s.rot, s.x, s.y), ia.w, ia.h), 0n);

export const pieceMask = (ia: Ia, shape: TanShape, p: { x: number; y: number; rot: TanRot }) =>
  atomMask(placedPoints(shape, p.rot, p.x, p.y), ia.w, ia.h);

const lowestBit = (m: bigint) => m & -m;

/**
 * Ar `free` atomus galima tiksliai padengti kai kuriomis iš `shapes` (likusios — nereikalingos).
 * Tikslus padengimas: imam žemiausią laisvą atomą ir bandom kiekvieną figūrą, kuri jį dengia.
 */
export function canTile(free: bigint, shapes: readonly TanShape[], w: number, h: number): boolean {
  const memo = new Map<string, boolean>();
  const go = (f: bigint, left: readonly TanShape[]): boolean => {
    if (f === 0n) {
      return true;
    }
    const key = `${f}|${left.join()}`;
    const known = memo.get(key);
    if (known !== undefined) {
      return known;
    }
    const low = lowestBit(f);
    let ok = false;
    const tried = new Set<TanShape>();
    for (let i = 0; i < left.length && !ok; i++) {
      const shape = left[i]!;
      if (tried.has(shape)) {
        continue;
      }
      tried.add(shape);
      const rest = [...left.slice(0, i), ...left.slice(i + 1)];
      for (const p of allPlacements(shape, w, h)) {
        if ((p.mask & low) !== 0n && (p.mask & ~f) === 0n && go(f ^ p.mask, rest)) {
          ok = true;
          break;
        }
      }
    }
    memo.set(key, ok);
    return ok;
  };
  return go(free, [...shapes].toSorted());
}

/** Kurie atomai dar laisvi, ir kurios figūros dar nepadėtos. */
function state(ia: Ia, placed: TanPlacement) {
  let free = silhouetteMask(ia);
  for (const [id, p] of Object.entries(placed)) {
    const piece = ia.pieces.find((x) => x.id === id);
    if (piece) {
      free &= ~pieceMask(ia, piece.shape, p);
    }
  }
  return { free, left: ia.pieces.filter((p) => !placed[p.id]) };
}

/**
 * Ar galima padėti figūrą čia: ji visa laisvoje silueto dalyje ir likusias dar įmanoma sudėti.
 * UI naudoja kiekvienam padėjimui (tempiant arba paspaudus).
 */
export function tangramStep(
  task: Task,
  placed: TanPlacement,
  pieceId: string,
  at: { x: number; y: number; rot: TanRot },
): boolean {
  const ia = tan(task);
  const piece = ia?.pieces.find((p) => p.id === pieceId);
  if (!ia || !piece || placed[pieceId]) {
    return false;
  }
  const { free, left } = state(ia, placed);
  const m = pieceMask(ia, piece.shape, at);
  if (m === 0n || (m & ~free) !== 0n) {
    return false;
  }
  return canTile(
    free ^ m,
    left.filter((p) => p.id !== pieceId).map((p) => p.shape),
    ia.w,
    ia.h,
  );
}

/** Ar sudėliota: padėtos figūros nepersidengia ir tiksliai uždengia siluetą. */
export function tangramDone(task: Task, placed: TanPlacement): boolean {
  const ia = tan(task);
  if (!ia) {
    return false;
  }
  let covered = 0n;
  for (const [id, p] of Object.entries(placed)) {
    const piece = ia.pieces.find((x) => x.id === id);
    if (!piece) {
      return false;
    }
    const m = pieceMask(ia, piece.shape, p);
    if ((m & covered) !== 0n) {
      return false;
    }
    covered |= m;
  }
  return covered === silhouetteMask(ia);
}

/**
 * Pagalba (po 3 klaidų): kurią figūrą kur ir kaip pasuktą padėti. Pirmiau — `prefer` (pažymėta) figūra.
 * Renkamasi padėtis iš generatoriaus sprendimo (sutampa su kontūrais), jei ji dar laisva.
 */
export function tangramHint(
  task: Task,
  placed: TanPlacement,
  prefer: string | null,
): { piece: string; x: number; y: number; rot: TanRot } | null {
  const ia = tan(task);
  if (!ia || task.solution.kind !== 'tangram') {
    return null;
  }
  const sol = task.solution.placement;
  const { left } = state(ia, placed);
  const order = [...left].toSorted((a, b) => Number(b.id === prefer) - Number(a.id === prefer));
  // 1) pagal sprendimą (tos pačios formos figūros — keičiamos)
  for (const piece of order) {
    for (const [solId, at] of Object.entries(sol)) {
      const twin = ia.pieces.find((p) => p.id === solId);
      if (twin?.shape === piece.shape && tangramStep(task, placed, piece.id, at)) {
        return { piece: piece.id, ...at };
      }
    }
  }
  // 2) bet kuri tinkama padėtis
  for (const piece of order) {
    for (const p of allPlacements(piece.shape, ia.w, ia.h)) {
      if (tangramStep(task, placed, piece.id, p)) {
        return { piece: piece.id, x: p.x, y: p.y, rot: p.rot };
      }
    }
  }
  return null;
}
