import type { ColorId, ShapeId } from '@/content/sprites';

import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams } from './helpers';

/**
 * „Uždėk vieną ant kito“ („Vingrybės“ 82; founderis 2026-12-20 išsirinko) — dvi permatomos kortelės su figūromis.
 * Uždėjus vieną ant kitos matosi **visos** abiejų kortelių figūros savo vietose. Kuri kortelė tokia?
 * Figūros niekada nesutampa vietomis (kitaip neaišku, kuri matysis).
 *
 * Neteisingi variantai — **tiek pat figūrų** kaip teisingas (Codex patikra 2026-12-20: buvo užtekę rinktis kortelę
 * su daugiausia figūrų — triukas), skiriasi viena: figūra ne toje vietoje, kitos formos arba kitos spalvos.
 *  L1 2×2, po 1 figūrą        L2 2×2, 1–2 figūros        L3 3×3, po 2
 *  L4 3×3, 2–3                L5 3×3, po 3 (4 variantai)
 */
const ID = 'overlay-cards';
type Mark = { shape: ShapeId; color: ColorId };
type Cells = (Mark | null)[];
type Wrong = 'moved' | 'reshape' | 'recolor';

const LEVELS: Record<
  Level,
  { size: number; a: [number, number]; b: [number, number]; options: number; wrong: Wrong[] }
> = {
  1: { size: 2, a: [1, 1], b: [1, 1], options: 3, wrong: ['moved', 'reshape'] },
  2: { size: 2, a: [1, 2], b: [1, 1], options: 3, wrong: ['moved', 'reshape', 'recolor'] },
  3: { size: 3, a: [2, 2], b: [2, 2], options: 3, wrong: ['moved', 'reshape', 'recolor'] },
  4: { size: 3, a: [2, 3], b: [2, 3], options: 3, wrong: ['moved', 'recolor', 'reshape'] },
  5: { size: 3, a: [3, 3], b: [3, 3], options: 4, wrong: ['moved', 'recolor', 'reshape'] },
};

const SHAPES: ShapeId[] = ['circle', 'square', 'triangle', 'star', 'heart'];
const COLORS: ColorId[] = ['red', 'blue', 'green', 'yellow', 'purple'];

const PROMPT = 'Kas matysis, jei vieną kortelę uždėsi ant kitos? Pasirink.';
const EXPLAIN = 'Matosi visos figūros iš abiejų kortelių!';

const sameCells = (a: Cells, b: Cells) =>
  a.every((x, i) =>
    x === null ? b[i] === null : b[i]?.shape === x.shape && b[i]?.color === x.color,
  );

function wrongCard(rng: Rng, kind: Wrong, union: Cells): Cells | null {
  const filled = union.flatMap((m, i) => (m ? [i] : []));
  const empty = union.flatMap((m, i) => (m ? [] : [i]));
  const out = [...union];
  const i = rng.pick(filled);
  const m = out[i]!;
  switch (kind) {
    case 'moved': {
      if (!empty.length) {
        return null;
      }
      out[rng.pick(empty)] = m;
      out[i] = null;
      return out;
    }
    case 'reshape':
      out[i] = { ...m, shape: rng.pick(SHAPES.filter((s) => s !== m.shape)) };
      return out;
    case 'recolor':
      out[i] = { ...m, color: rng.pick(COLORS.filter((c) => c !== m.color)) };
      return out;
  }
}

export const overlayCards: Generator = {
  id: ID,
  skillId: 'overlay',
  title: 'Uždėk vieną ant kito',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const n = p.size * p.size;
    const na = rng.int(p.a[0], p.a[1]);
    const nb = rng.int(p.b[0], p.b[1]);
    const spots = rng.sample(
      Array.from({ length: n }, (_, i) => i),
      na + nb,
    );
    const mark = (): Mark => ({ shape: rng.pick(SHAPES), color: rng.pick(COLORS) });
    const a: Cells = Array.from({ length: n }, () => null);
    const b: Cells = Array.from({ length: n }, () => null);
    spots.slice(0, na).forEach((i) => (a[i] = mark()));
    spots.slice(na).forEach((i) => (b[i] = mark()));
    const union: Cells = a.map((m, i) => m ?? b[i] ?? null);

    const cards: Cells[] = [union];
    for (let k = 0; cards.length < p.options && k < 30; k++) {
      const kind = p.wrong[k % p.wrong.length]!;
      const c = wrongCard(rng, kind, union);
      if (c && !cards.some((x) => sameCells(x, c))) {
        cards.push(c);
      }
    }
    const shown = rng.shuffle(cards);
    const card = (cells: Cells): Item => ({ kind: 'card', size: p.size, cells });
    const options: Option[] = shown.map((cells, i) => ({ id: `c${i}`, item: card(cells) }));
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(PROMPT),
      visual: { kind: 'overlay', a: card(a), b: card(b) },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: `c${shown.indexOf(union)}` },
      explain: speak(EXPLAIN),
      // paaiškinimas visada tas pats — „kas užduotyje“ yra pačios kortelės (sesijoje nekartojama)
      variety: JSON.stringify([a, b]),
    };
  },
  phrases() {
    return [PROMPT, EXPLAIN];
  },
};
