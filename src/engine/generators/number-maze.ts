import { numberToWords } from '../lt';
import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams, range } from './helpers';

const ID = 'number-maze';

/**
 * Skaičių labirintas (founderio pratybų pavyzdys 01, kol raidės laukia sprendimų — skaičių versija):
 * 🐜 kairėje viršuje, 🧺 dešinėje apačioje. Kelias — langeliai su skaičiumi `target`, aplink — kiti skaičiai.
 * Vaikas spaudžia gretimus langelius (ne įstrižai); paspaudęs jau eitą — grįžta (iš aklavietės).
 *  L1 3×4, tiesus kelias (tik → ir ↓), aplink labai skirtingi skaičiai · L2 4×4, tas pats
 *  L3 4×5, kelias vingiuoja · L4 4×5, vingiuoja, aplink artimi skaičiai (±1, ±2)
 *  L5 4×5, kelias trumpiausias, bet + 2 aklavietės iš to paties skaičiaus, aplink artimi ir panašūs (6/9, 3/8, 1/7).
 * Daugiausia 5 stulpeliai ir 4 eilutės — telpa telefone stačiai ir gulsčiai (langelis ≥ 56 px).
 */
type P = {
  rows: number;
  cols: number;
  winding: number; // kiek langelių ilgesnis už trumpiausią (daugiausia dar +2)
  deadEnds: number;
  near: boolean;
  targets: [number, number];
};
const LEVELS: Record<number, P> = {
  1: { rows: 3, cols: 4, winding: 0, deadEnds: 0, near: false, targets: [1, 5] },
  2: { rows: 4, cols: 4, winding: 0, deadEnds: 0, near: false, targets: [1, 9] },
  3: { rows: 4, cols: 5, winding: 2, deadEnds: 0, near: false, targets: [1, 9] },
  4: { rows: 4, cols: 5, winding: 2, deadEnds: 0, near: true, targets: [1, 9] },
  5: { rows: 4, cols: 5, winding: 0, deadEnds: 2, near: true, targets: [1, 9] },
};
const LOOK_ALIKE: Record<number, number[]> = { 1: [7], 7: [1], 3: [8], 8: [3], 6: [9], 9: [6] };

const prompt = (t: number) =>
  `Padėk skruzdėlytei nueiti iki pintinės. Spausk tik skaičių ${numberToWords(t)}.`;
const EXPLAIN = 'Skruzdėlytė pasiekė pintinę!';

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
 * Kelias nuo starto (0) iki tikslo (paskutinis langelis): kiekvienas naujas langelis liečiasi tik su
 * ankstesniu (jokių „trumpinimų“), tikslą liečia tik paskutinis. Grąžina langelius be starto ir tikslo.
 */
function findPath(rng: Rng, rows: number, cols: number, winding: number): number[] {
  const goal = rows * cols - 1;
  const shortest = rows + cols - 3;
  const monotone = winding === 0;
  for (let attempt = 0; attempt < 200; attempt++) {
    const path = [0];
    const ok = (cell: number) =>
      !path.includes(cell) &&
      cell !== goal &&
      neighbors(rows, cols, cell).every((n) => n === path.at(-1) || !path.includes(n));
    let guard = 0;
    while (guard++ < 60) {
      const head = path.at(-1)!;
      if (path.length > 1 && neighbors(rows, cols, head).includes(goal)) {
        break;
      }
      const options = neighbors(rows, cols, head).filter(
        (n) => ok(n) && (!monotone || n === head + 1 || n === head + cols),
      );
      // tikslo liesti negalima, kol kelias per trumpas (kad vingiuotų)
      const allowed = options.filter(
        (n) =>
          !neighbors(rows, cols, n).includes(goal) || path.length - 1 >= shortest - 1 + winding,
      );
      if (allowed.length === 0) {
        break;
      }
      path.push(rng.pick(allowed));
    }
    const cells = path.slice(1);
    const head = path.at(-1)!;
    // per ilgas kelias = beveik visi langeliai tas pats skaičius → per lengva; ribojam
    if (
      cells.length >= shortest + winding &&
      cells.length <= shortest + winding + 2 &&
      neighbors(rows, cols, head).includes(goal) &&
      cells.slice(0, -1).every((c) => !neighbors(rows, cols, c).includes(goal))
    ) {
      return cells;
    }
  }
  // atsarginis — tiesiai dešinėn, tada žemyn (visada taisyklingas)
  return [...range(1, cols - 1), ...range(1, rows - 2).map((r) => r * cols + cols - 1)];
}

export const numberMaze: Generator = {
  id: ID,
  skillId: 'number-recognition',
  title: 'Skaičių labirintas',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const { rows, cols } = p;
    const size = rows * cols;
    const goal = size - 1;
    const target = rng.int(p.targets[0], p.targets[1]);
    const path = findPath(rng, rows, cols, p.winding);
    const onPath = new Set([0, goal, ...path]);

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

    const near = [target - 2, target - 1, target + 1, target + 2, ...(LOOK_ALIKE[target] ?? [])];
    const pool = p.near
      ? near.filter((n) => n >= 0 && n <= 9 && n !== target)
      : range(0, 9).filter((n) => Math.abs(n - target) >= 3);
    const cells: (number | null)[] = range(0, size - 1).map((i) =>
      i === 0 || i === goal
        ? null
        : path.includes(i) || deadEnds.includes(i)
          ? target
          : rng.pick(pool),
    );

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(target)),
      visual: { kind: 'none' },
      interaction: { kind: 'gridPath', rows, cols, cells, start: 0, goal, target },
      solution: { kind: 'path', cells: path },
      explain: speak(EXPLAIN),
    };
  },
  phrases() {
    return [...range(1, 9).map(prompt), EXPLAIN];
  },
};
