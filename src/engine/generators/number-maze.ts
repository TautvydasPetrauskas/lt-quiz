import { numberToWords } from '../lt';
import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams, range } from './helpers';

const ID = 'number-maze';

/**
 * Skaičių labirintas (founderio pratybų pavyzdys 01, kol raidės laukia sprendimų — skaičių versija):
 * 🐜 — bet kurioje kairio krašto vietoje, 🧺 — bet kurioje dešinio (kartais apversta: 🐜 dešinėje).
 * Kelias — langeliai su skaičiumi `target`, aplink — kiti. Kelias kaskart kitoks: atsitiktinė paieška su grįžimu
 * (founderis 2026-11-29: „visi labirintai vienodi“ — kai 🐜 ir 🧺 buvo kampuose, 4×5 lentoje taisyklingų
 * vingiuotų kelių yra tik 6; nuo krašto iki krašto — ~470).
 * Vaikas spaudžia gretimus langelius (ne įstrižai); paspaudęs jau eitą — grįžta (iš aklavietės).
 *  L1 3×4, kelias 2–4 langeliai, aplink labai skirtingi skaičiai · L2 4×4, 3–5 langeliai
 *  L3 4×5, vingiuoja (5–7) · L4 4×5, vingiuoja (6–9), aplink artimi skaičiai (±1, ±2)
 *  L5 4×5, kelias 4–7 ir 2 aklavietės iš to paties skaičiaus, aplink artimi ir panašūs (6/9, 3/8, 1/7).
 * Daugiausia 5 stulpeliai ir 4 eilutės — telpa telefone stačiai ir gulsčiai (langelis ≥ 56 px).
 */
type P = {
  rows: number;
  cols: number;
  /** kelio ilgis langeliais (be 🐜 ir 🧺): [nuo, iki] */
  length: [number, number];
  deadEnds: number;
  near: boolean;
  targets: [number, number];
};
const LEVELS: Record<number, P> = {
  1: { rows: 3, cols: 4, length: [2, 4], deadEnds: 0, near: false, targets: [1, 5] },
  2: { rows: 4, cols: 4, length: [3, 5], deadEnds: 0, near: false, targets: [1, 9] },
  3: { rows: 4, cols: 5, length: [5, 7], deadEnds: 0, near: false, targets: [1, 9] },
  4: { rows: 4, cols: 5, length: [6, 9], deadEnds: 0, near: true, targets: [1, 9] },
  5: { rows: 4, cols: 5, length: [4, 7], deadEnds: 2, near: true, targets: [1, 9] },
};
const LOOK_ALIKE: Record<number, number[]> = { 1: [7], 7: [1], 3: [8], 8: [3], 6: [9], 9: [6] };

const prompt = (t: number) =>
  `Padėk skruzdėlytei nueiti iki pintinės. Spausk tik skaičių ${numberToWords(t)}.`;
/** Kartojant sesijoje — tik tikslas (`Task.again`). */
const again = (t: number) => `Spausk tik skaičių ${numberToWords(t)}.`;
export const MAZE_EXPLAIN = 'Skruzdėlytė pasiekė pintinę!';
const EXPLAIN = MAZE_EXPLAIN;

const neighbors = (rows: number, cols: number, i: number) => {
  const r = Math.floor(i / cols);
  const c = i % cols;
  return [
    r > 0 ? i - cols : -1,
    r < rows - 1 ? i + cols : -1,
    c > 0 ? i - 1 : -1,
    c < cols - 1 ? i + 1 : -1,
  ].filter((x) => x >= 0);
};

/**
 * Kelias nuo `start` iki `goal`, paieška gilyn atsitiktine tvarka su grįžimu: kiekvienas naujas langelis
 * liečiasi tik su ankstesniu (jokių „trumpinimų“), tikslą liečia tik paskutinis. Ilgis — `length` intervale.
 * Grąžina langelius be starto ir tikslo arba `null`, jei tokio kelio nėra.
 */
function findPath(
  rng: Rng,
  rows: number,
  cols: number,
  start: number,
  goal: number,
  [minLen, maxLen]: [number, number],
): number[] | null {
  const path = [start];
  let budget = 20_000;

  const touchesGoal = (c: number) => neighbors(rows, cols, c).includes(goal);
  const ok = (cell: number, head: number) =>
    cell !== goal &&
    !path.includes(cell) &&
    neighbors(rows, cols, cell).every((n) => n === head || !path.includes(n)) &&
    // tikslą liečiantis langelis — tik paskutinis ir tik kai kelias jau pakankamai ilgas
    (!touchesGoal(cell) || path.length >= minLen);

  const walk = (): boolean => {
    const head = path.at(-1)!;
    if (path.length > 1 && touchesGoal(head)) {
      return path.length - 1 >= minLen;
    }
    if (path.length - 1 >= maxLen || budget-- <= 0) {
      return false;
    }
    for (const n of rng.shuffle(neighbors(rows, cols, head))) {
      if (ok(n, head)) {
        path.push(n);
        if (walk()) {
          return true;
        }
        path.pop();
      }
    }

    return false;
  };

  return walk() ? path.slice(1) : null;
}

/** 🐜 kairiame krašte, 🧺 dešiniame (eilutės atsitiktinės) + kelias. Kanoniškai; apverčiama vėliau. */
function layout(rng: Rng, p: MazeParams) {
  const { rows, cols } = p;
  for (let attempt = 0; attempt < 30; attempt++) {
    const start = rng.int(0, rows - 1) * cols;
    const goal = rng.int(0, rows - 1) * cols + cols - 1;
    const path = findPath(rng, rows, cols, start, goal, p.length);
    if (path) {
      return { start, goal, path };
    }
  }
  // atsarginis — tiesi viršutinė eilutė (testas tikrina, kad praktiškai nenaudojamas)
  return { start: 0, goal: cols - 1, path: range(1, cols - 2) };
}

export type MazeParams = Pick<P, 'rows' | 'cols' | 'length' | 'deadEnds'>;

/**
 * Labirinto užduotis bet kokiems langelių ženklams (skaičiams, raidėms): kelias iš `target`,
 * aplink — atsitiktiniai iš `pool` (be `target`). `variety` — lentelė + tikslas.
 */
export function buildMaze<V extends number | string>(
  rng: Rng,
  p: MazeParams,
  target: V,
  pool: V[],
) {
  const { rows, cols } = p;
  const size = rows * cols;
  const { start, goal, path } = layout(rng, p);
  const onPath = new Set([start, goal, ...path]);

  // aklavietės: šalia kelio, liečia tik vieną kelio langelį, ne šalia starto / tikslo
  const deadEnds: number[] = [];
  for (const attach of rng.shuffle(path.slice(1, -1))) {
    if (deadEnds.length >= p.deadEnds) {
      break;
    }
    const spot = rng
      .shuffle(neighbors(rows, cols, attach))
      .find(
        (n) =>
          !onPath.has(n) &&
          !deadEnds.includes(n) &&
          neighbors(rows, cols, n).every(
            (m) => m === attach || (!onPath.has(m) && !deadEnds.includes(m)),
          ),
      );
    if (spot !== undefined) {
      deadEnds.push(spot);
    }
  }

  const others = pool.filter((v) => v !== target);
  const cells: (V | null)[] = range(0, size - 1).map((i) =>
    i === start || i === goal
      ? null
      : path.includes(i) || deadEnds.includes(i)
        ? target
        : rng.pick(others),
  );

  // kartais apverčiama: 🐜 dešinėje / kelias „aukštyn kojom“ — kad nebūtų vis tas pats vaizdas
  const flipH = rng.int(0, 1) === 1;
  const flipV = rng.int(0, 1) === 1;
  const map = (i: number) => {
    const r = Math.floor(i / cols);
    const c = i % cols;
    return (flipV ? rows - 1 - r : r) * cols + (flipH ? cols - 1 - c : c);
  };
  const placed: (V | null)[] = Array.from({ length: size }, () => null);
  cells.forEach((v, i) => {
    placed[map(i)] = v;
  });

  return {
    interaction: {
      kind: 'gridPath' as const,
      rows,
      cols,
      cells: placed,
      start: map(start),
      goal: map(goal),
      target,
    },
    solution: { kind: 'path' as const, cells: path.map(map) },
    variety: `${target}:${placed.join(',')}`,
  };
}

export const numberMaze: Generator = {
  id: ID,
  skillId: 'number-recognition',
  title: 'Skaičių labirintas',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const target = rng.int(p.targets[0], p.targets[1]);
    const near = [target - 2, target - 1, target + 1, target + 2, ...(LOOK_ALIKE[target] ?? [])];
    const pool = p.near
      ? near.filter((n) => n >= 0 && n <= 9 && n !== target)
      : range(0, 9).filter((n) => Math.abs(n - target) >= 3);
    const maze = buildMaze(rng, p, target, pool);

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(target)),
      again: speak(again(target)),
      visual: { kind: 'none' },
      ...maze,
      explain: speak(EXPLAIN),
    };
  },
  phrases() {
    return [...range(1, 9).flatMap((t) => [prompt(t), again(t)]), EXPLAIN];
  },
};
