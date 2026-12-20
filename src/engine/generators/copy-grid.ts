import type { ColorId } from '@/content/sprites';

import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';

/**
 * „Kopijuok tinklelyje“ (07 dok. pratybų kandidatai, `examples/02`; founderis 2026-12-20 išsirinko) — kairėje
 * pavyzdys, dešinėje tuščias toks pat tinklelis: nuspalvink taip pat. Kiekvieną langelį reikia surasti pačiam
 * (ta pati eilutė, tas pats stulpelis) — manipuliacija, ne pasirinkimas. UI — tas pats kaip „Simetrija“
 * (`mirror` sąveika su `copy`), todėl ne tas langelis / ne ta spalva sudreba ir nenusidažo.
 *
 *  L1 3×3, viena spalva, 3–4 langeliai      L2 3×3, viena spalva, 4–6
 *  L3 4×3, dvi spalvos, 5–7                  L4 4×3, dvi spalvos, 6–8
 *  L5 4×3, trys spalvos, 7–9
 * ≤ 4 eilutės ir ≤ 3 stulpeliai pusėje — telefone (ir pasuktame) langelis ≥ 56 px (kaip „Simetrija“).
 */
const ID = 'copy-grid';
const LEVELS: Record<Level, { rows: number; w: number; colors: number; cells: [number, number] }> =
  {
    1: { rows: 3, w: 3, colors: 1, cells: [3, 4] },
    2: { rows: 3, w: 3, colors: 1, cells: [4, 6] },
    3: { rows: 4, w: 3, colors: 2, cells: [5, 7] },
    4: { rows: 4, w: 3, colors: 2, cells: [6, 8] },
    5: { rows: 4, w: 3, colors: 3, cells: [7, 9] },
  };
const PALETTE: ColorId[] = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];

const PROMPT = 'Nuspalvink tuščią tinklelį taip pat kaip pavyzdį.';
const PROMPT_COLORS = 'Nuspalvink tuščią tinklelį taip pat kaip pavyzdį. Pasirink tinkamą spalvą.';
const EXPLAIN = 'Lygiai taip pat!';

export const copyGrid: Generator = {
  id: ID,
  skillId: 'copy',
  title: 'Kopijuok tinklelyje',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const n = p.w;
    const rows = p.rows;
    const cols = n * 2;
    const colors = rng.sample(PALETTE, p.colors);
    const count = rng.int(p.cells[0], p.cells[1]);
    const picked = rng.sample(
      Array.from({ length: rows * n }, (_, i) => i),
      count,
    );
    // kiekviena spalva — bent vienas langelis
    const colorOf = new Map(picked.map((cell, k) => [cell, colors[k % colors.length]!]));
    const cells: (ColorId | null)[] = Array.from({ length: rows * cols }, () => null);
    const solution: (ColorId | null)[] = Array.from({ length: rows * cols }, () => null);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < n; c++) {
        const col = colorOf.get(r * n + c) ?? null;
        cells[r * cols + c] = col; // pavyzdys kairėje
        solution[r * cols + c] = col;
        solution[r * cols + n + c] = col; // kopija dešinėje
      }
    }
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(colors.length > 1 ? PROMPT_COLORS : PROMPT),
      visual: { kind: 'none' },
      interaction: {
        kind: 'mirror',
        rows,
        cols,
        axis: 'vertical',
        given: 'first',
        cells,
        colors,
        cubes: false,
        copy: true,
      },
      solution: { kind: 'mirror', cells: solution },
      explain: speak(EXPLAIN),
      variety: cells.map((c) => c?.[0] ?? '.').join(''),
    };
  },
  phrases() {
    return [PROMPT, PROMPT_COLORS, EXPLAIN];
  },
};
