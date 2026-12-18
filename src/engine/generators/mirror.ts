import { COLOR_IDS, type ColorId } from '@/content/sprites';
import {
  PICTURES_MONO,
  PICTURES_SMALL,
  PICTURES_TOP_BOTTOM,
  PICTURES_TWO,
  type MirrorPicture,
} from '@/content/symmetry';

import { inMirrorFill } from '../check';
import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Task } from '../types';
import { levelParams } from './helpers';

const ID = 'mirror';

/**
 * „Simetrija“ (09-uzduociu-planas.md M10, founderis 2026-12-14 „Simetrija + kubeliai“). Tinklelis, ašis per vidurį
 * (stora punktyrinė linija), pusė nuspalvinta — vaikas spalvina kitą pusę veidrodžiu, langelį po langelio.
 * Kodėl taip, o ne „pasirink iš 3“: manipuliacija (12-konkurentai-synthesis-dino.md) — kiekvieną langelį reikia
 * surasti pačiam (tas pats atstumas nuo ašies, ta pati eilutė), triuko nėra: paveikslėlis kaskart kitas.
 * Ne tas langelis / ne ta spalva — sudreba, nenusidažo (kids-ux.md 3). Viską nuspalvinus — atsakymas.
 * Paveikslėliai: atpažįstami (`content/symmetry.ts`: širdelė, namelis, eglutė…) ARBA sugeneruoti — vientisa
 * figūra, liečianti ašį (ne triukšmas: „dėmė“ kaip rašalo atspaudas), kad abi pusės sudarytų vieną daiktą.
 *  L1 ★ 4×3–4, pavyzdys visada kairėje, viena spalva (3–6 langeliai) — pažinti, kas yra veidrodis
 *  L2 ★★ 6×4 (pusė 3 pločio), viena spalva; pavyzdys kairėje ARBA dešinėje — reikia galvoti apie kryptį
 *  L3 ★★★ 6×4, dvi spalvos: pasirink spalvą (paletė) ir spalvink — veidrodis + spalvų atitikimas
 *  L4 ★★★★ kubeliai: pavyzdys — du bokštai iš spalvotų kubelių (2 spalvos, iki 3 aukščio). Vaikas stato
 *     veidrodinius: spaudžia stulpelį, kubelis krenta žemyn. Svarbu ir stulpelių tvarka (bokštai susikeičia
 *     vietomis), ir spalvų tvarka iš apačios — bokštai visada skirtingi, kitaip veidrodis = kopija
 *  L5 ★★★★★ pakaitomis: horizontali ašis (atspindys viršus ↔ apačia, 2 spalvos) arba kubeliai (3 spalvos, iki 4 aukščio)
 * Dydžiai: ≤ 4 eilutės vertikalios ašies tinklelyje (telefonas gulsčiai), ≤ 4 stulpeliai horizontalios ir kubelių
 * (telefonas stačiai) — langelis ≥ 56 px. Telefone stačiai platus (6 stulpelių) tinklelis rodomas pasuktas (UI).
 */
type Paint = {
  kind: 'paint';
  axis: 'vertical' | 'horizontal';
  pictures: MirrorPicture[];
  /** pusės gylis nuo ašies (langeliais) ir ilgis išilgai ašies — sugeneruotai figūrai */
  depth: number;
  length: [number, number];
  /** kiek langelių pusėje (sugeneruotai figūrai) */
  cells: [number, number];
  colors: 1 | 2;
  sides: ('first' | 'second')[];
};
type Cubes = { kind: 'cubes'; height: number; total: [number, number]; colors: 2 | 3 };
type P = Paint | Cubes;

const LEVELS: Record<number, P[]> = {
  1: [
    {
      kind: 'paint',
      axis: 'vertical',
      pictures: PICTURES_SMALL,
      depth: 2,
      length: [3, 4],
      cells: [3, 6],
      colors: 1,
      sides: ['first'],
    },
  ],
  2: [
    {
      kind: 'paint',
      axis: 'vertical',
      pictures: PICTURES_MONO,
      depth: 3,
      length: [4, 4],
      cells: [5, 8],
      colors: 1,
      sides: ['first', 'second'],
    },
  ],
  3: [
    {
      kind: 'paint',
      axis: 'vertical',
      pictures: PICTURES_TWO,
      depth: 3,
      length: [4, 4],
      cells: [5, 9],
      colors: 2,
      sides: ['first', 'second'],
    },
  ],
  4: [{ kind: 'cubes', height: 3, total: [3, 5], colors: 2 }],
  5: [
    {
      kind: 'paint',
      axis: 'horizontal',
      pictures: PICTURES_TOP_BOTTOM,
      depth: 3,
      length: [4, 4],
      cells: [5, 9],
      colors: 2,
      sides: ['first', 'second'],
    },
    { kind: 'cubes', height: 4, total: [4, 7], colors: 3 },
  ],
};

/** Tikimybė, kad bus atpažįstamas paveikslėlis (kitaip — sugeneruota figūra). */
const NAMED_SHARE = 0.5;

export const PROMPT_ONE = 'Nuspalvink kitą pusę – kaip veidrodyje.';
export const PROMPT_TWO = 'Nuspalvink kitą pusę tomis pačiomis spalvomis – kaip veidrodyje.';
export const PROMPT_CUBES = 'Pastatyk bokštus kitoje pusėje – kaip veidrodyje.';
const DONE = 'Kaip veidrodyje!';
const DONE_CUBES = 'Bokštai kaip veidrodyje!';
const named = (name: string) => `Išėjo ${name}!`;

const ALL_PICTURES = [PICTURES_SMALL, PICTURES_MONO, PICTURES_TWO, PICTURES_TOP_BOTTOM].flat();

type Grid = { rows: number; cols: number; cells: (ColorId | null)[] };

/** Paveikslėlis iš eilučių (`#` / `+` / `.`) su spalvomis. */
const fromRows = (rows: string[], [a, b]: ColorId[]): Grid => ({
  rows: rows.length,
  cols: rows[0]!.length,
  cells: rows.flatMap((r) => r.split('').map((ch) => (ch === '#' ? a! : ch === '+' ? b! : null))),
});

/**
 * Sugeneruota figūra pusėje: vientisa (langeliai liečiasi kraštinėmis), liečia ašį, auga nuo ašies.
 * Grąžina pusę kaip [atstumas nuo ašies][vieta išilgai] → 0 / 1 (spalva) / -1 (tuščia).
 */
function blob(rng: Rng, depth: number, length: number, n: number, two: boolean): number[][] {
  for (;;) {
    const on = new Set<string>([`0,${rng.int(0, length - 1)}`]);
    while (on.size < n) {
      const frontier = [...on]
        .flatMap((k) => {
          const [a, b] = k.split(',').map(Number) as [number, number];
          return [
            [a + 1, b],
            [a - 1, b],
            [a, b + 1],
            [a, b - 1],
          ];
        })
        .filter(([a, b]) => a! >= 0 && a! < depth && b! >= 0 && b! < length)
        .map(([a, b]) => `${a},${b}`)
        .filter((k) => !on.has(k));
      on.add(rng.pick(frontier));
    }
    const grid: number[][] = Array.from({ length: depth }, (_, a) =>
      Array.from({ length }, (__, b) => (on.has(`${a},${b}`) ? 0 : -1)),
    );
    // figūra siekia pusės kraštą ir užima kelias eilutes — ne „brūkšnys“ prie ašies
    const used = new Set([...on].map((k) => k.split(',')[1]));
    const deep = [...on].some((k) => k.startsWith(`${depth - 1},`));
    // ir ne pilnas stačiakampis (tada nėra ko ieškoti — užtenka spalvinti viską iš eilės)
    const as = [...on].map((k) => Number(k.split(',')[0]));
    const box = (Math.max(...as) + 1) * used.size;
    if (used.size < Math.min(3, length, n - depth + 1) || !deep || box === on.size) {
      continue;
    }
    if (!two) {
      return grid;
    }
    // antra spalva: arba juosta (apatinės eilutės — kaip sienos po stogu), arba išorinis kraštas
    const band = rng.next() < 0.5;
    const cut = rng.int(1, length - 1);
    for (let a = 0; a < depth; a++) {
      for (let b = 0; b < length; b++) {
        if (grid[a]![b] === 0 && (band ? b >= cut : a === depth - 1)) {
          grid[a]![b] = 1;
        }
      }
    }
    const flat = grid.flat();
    if (flat.includes(0) && flat.includes(1)) {
      return grid;
    }
  }
}

/** Pusė → visas simetriškas paveikslėlis (abi pusės). */
function fromHalf(half: number[][], axis: 'vertical' | 'horizontal', colors: ColorId[]): Grid {
  const depth = half.length;
  const length = half[0]!.length;
  const rows = axis === 'vertical' ? length : depth * 2;
  const cols = axis === 'vertical' ? depth * 2 : length;
  const cells: (ColorId | null)[] = Array.from({ length: rows * cols }, () => null);
  for (let a = 0; a < depth; a++) {
    for (let b = 0; b < length; b++) {
      const v = half[a]![b]!;
      if (v < 0) {
        continue;
      }
      const color = colors[v]!;
      if (axis === 'vertical') {
        cells[b * cols + depth - 1 - a] = color;
        cells[b * cols + depth + a] = color;
      } else {
        cells[(depth - 1 - a) * cols + b] = color;
        cells[(depth + a) * cols + b] = color;
      }
    }
  }
  return { rows, cols, cells };
}

/** Kubelių bokštai: du skirtingi bokštai pusėje, abu iki `height`, iš apačios. Visas paveikslėlis (abi pusės). */
function towers(rng: Rng, p: Cubes, colors: ColorId[]): Grid {
  const rows = p.height;
  const cols = 4;
  for (;;) {
    const a = Array.from({ length: rng.int(1, rows) }, () => rng.pick(colors));
    const b = Array.from({ length: rng.int(1, rows) }, () => rng.pick(colors));
    const total = a.length + b.length;
    const used = new Set([...a, ...b]).size;
    if (total < p.total[0] || total > p.total[1] || used < colors.length) {
      continue;
    }
    // vienodi bokštai — veidrodis nieko nekeičia (tik kopija)
    if (a.join() === b.join()) {
      continue;
    }
    const cells: (ColorId | null)[] = Array.from({ length: rows * cols }, () => null);
    // kairėje: a (prie krašto), b (prie ašies); dešinėje — veidrodis: b, a
    for (const [col, tower] of [
      [0, a],
      [1, b],
      [2, b],
      [3, a],
    ] as const) {
      tower.forEach((c, h) => {
        cells[(rows - 1 - h) * cols + col] = c;
      });
    }
    return { rows, cols, cells };
  }
}

/** Kaip atrodo paveikslėlis (spalvos — pagal atsiradimo tvarką): įvairovei sesijoje. */
const shapeKey = (g: Grid) => {
  const order: ColorId[] = [];
  return `${g.cols}×${g.rows}:${g.cells
    .map((c) => {
      if (c === null) {
        return '.';
      }
      if (!order.includes(c)) {
        order.push(c);
      }
      return String(order.indexOf(c));
    })
    .join('')}`;
};

export const mirror: Generator = {
  id: ID,
  skillId: 'symmetry',
  title: 'Simetrija',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level): Task {
    const rng = createRng(seed);
    const p = rng.pick(levelParams(LEVELS, level, ID));
    const base = { id: `${ID}:${seed}`, generatorId: ID, skillId: this.skillId, level, seed };

    if (p.kind === 'cubes') {
      const colors = rng.sample(COLOR_IDS, p.colors);
      const full = towers(rng, p, colors);
      const given = rng.pick(['first', 'second'] as const);
      const task: Task = {
        ...base,
        prompt: speak(PROMPT_CUBES),
        visual: { kind: 'none' },
        interaction: {
          kind: 'mirror',
          rows: full.rows,
          cols: full.cols,
          axis: 'vertical',
          given,
          cells: [],
          colors,
          cubes: true,
        },
        solution: { kind: 'mirror', cells: full.cells },
        explain: speak(DONE_CUBES),
        variety: `cubes:${shapeKey(full)}`,
      };
      return withGivenHalf(task);
    }

    const given = rng.pick(p.sides);
    let full: Grid;
    let name: string | null = null;
    if (rng.next() < NAMED_SHARE) {
      const pic = rng.pick(p.pictures);
      const free = COLOR_IDS.filter((c) => !pic.colors?.includes(c));
      const picked = rng.sample(free, 2);
      const colors = [pic.colors?.[0] ?? picked[0]!, pic.colors?.[1] ?? picked[1]!];
      full = fromRows(pic.rows, colors);
      name = pic.name;
    } else {
      const colors = rng.sample(COLOR_IDS, p.colors);
      const length = rng.int(p.length[0], p.length[1]);
      // ne daugiau ~⅔ pusės — kad liktų tuščių langelių ir reikėtų ieškoti
      const n = rng.int(p.cells[0], Math.min(p.cells[1], Math.floor((p.depth * length * 2) / 3)));
      full = fromHalf(blob(rng, p.depth, length, n, p.colors === 2), p.axis, colors);
    }
    const colors = [...new Set(full.cells.filter((c): c is ColorId => c !== null))];

    return withGivenHalf({
      ...base,
      prompt: speak(colors.length > 1 ? PROMPT_TWO : PROMPT_ONE),
      visual: { kind: 'none' },
      interaction: {
        kind: 'mirror',
        rows: full.rows,
        cols: full.cols,
        axis: p.axis,
        given,
        cells: [],
        colors: rng.shuffle(colors),
        cubes: false,
      },
      solution: { kind: 'mirror', cells: full.cells },
      explain: speak(name ? named(name) : DONE),
      variety: name ? `pic:${name}:${full.cols}` : `shape:${shapeKey(full)}`,
    });
  },
  phrases() {
    return [
      PROMPT_ONE,
      PROMPT_TWO,
      PROMPT_CUBES,
      DONE,
      DONE_CUBES,
      ...new Set(ALL_PICTURES.map((p) => named(p.name))),
    ];
  },
};

/** Pavyzdinė pusė — iš sprendimo; spalvinamoji — tuščia. */
function withGivenHalf(task: Task): Task {
  const ia = task.interaction;
  const sol = task.solution;
  if (ia.kind !== 'mirror' || sol.kind !== 'mirror') {
    return task;
  }
  const cells = sol.cells.map((c, i) => (inMirrorFill(ia, i) ? null : c));
  return { ...task, interaction: { ...ia, cells } };
}
