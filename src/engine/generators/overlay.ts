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
 * Neteisingi variantai — tikėtinos klaidos: tik viena kortelė, trūksta figūros, figūra ne toje vietoje,
 * figūra kitos spalvos.
 *  L1 2×2, po 1 figūrą; „tik viena kortelė“        L2 2×2, 1–2 figūros
 *  L3 3×3, po 2; + „trūksta figūros“                L4 3×3, 2–3; + „ne toje vietoje“
 *  L5 3×3, po 3; „ne toje vietoje“, „kita spalva“ (4 variantai)
 */
const ID = 'overlay-cards';
type Mark = { shape: ShapeId; color: ColorId };
type Cells = (Mark | null)[];
type Wrong = 'onlyA' | 'onlyB' | 'missing' | 'moved' | 'recolor';

const LEVELS: Record<
  Level,
  { size: number; a: [number, number]; b: [number, number]; options: number; wrong: Wrong[] }
> = {
  1: { size: 2, a: [1, 1], b: [1, 1], options: 3, wrong: ['onlyA', 'onlyB'] },
  2: { size: 2, a: [1, 2], b: [1, 1], options: 3, wrong: ['onlyA', 'onlyB', 'missing'] },
  3: { size: 3, a: [2, 2], b: [2, 2], options: 3, wrong: ['missing', 'onlyA', 'onlyB'] },
  4: { size: 3, a: [2, 3], b: [2, 3], options: 3, wrong: ['moved', 'missing', 'onlyA'] },
  5: { size: 3, a: [3, 3], b: [3, 3], options: 4, wrong: ['moved', 'recolor', 'missing'] },
};

const SHAPES: ShapeId[] = ['circle', 'square', 'triangle', 'star', 'heart'];
const COLORS: ColorId[] = ['red', 'blue', 'green', 'yellow', 'purple'];

const PROMPT = 'Uždėk vieną kortelę ant kitos. Kas matysis?';
const EXPLAIN = 'Matosi visos figūros iš abiejų kortelių!';

const sameCells = (a: Cells, b: Cells) =>
  a.every((x, i) =>
    x === null ? b[i] === null : b[i]?.shape === x.shape && b[i]?.color === x.color,
  );

function wrongCard(rng: Rng, kind: Wrong, a: Cells, b: Cells, union: Cells): Cells | null {
  const filled = union.flatMap((m, i) => (m ? [i] : []));
  const empty = union.flatMap((m, i) => (m ? [] : [i]));
  switch (kind) {
    case 'onlyA':
      return a;
    case 'onlyB':
      return b;
    case 'missing': {
      const out = [...union];
      out[rng.pick(filled)] = null;
      return out;
    }
    case 'moved': {
      if (!empty.length) {
        return null;
      }
      const out = [...union];
      const from = rng.pick(filled);
      out[rng.pick(empty)] = out[from]!;
      out[from] = null;
      return out;
    }
    case 'recolor': {
      const out = [...union];
      const i = rng.pick(filled);
      const m = out[i]!;
      out[i] = { ...m, color: rng.pick(COLORS.filter((c) => c !== m.color)) };
      return out;
    }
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
    for (const kind of [...p.wrong, 'missing', 'moved', 'recolor', 'onlyA', 'onlyB'] as Wrong[]) {
      if (cards.length >= p.options) {
        break;
      }
      const c = wrongCard(rng, kind, a, b, union);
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
