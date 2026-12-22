import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Dir, Generator, Interaction, Level } from '../types';
import { levelParams } from './helpers';

/**
 * „Nuvesk robotuką“ — komandų seka (20 dok. #1). Priešmokyklinio programa: Mat. B2 „judėjimo kryptys pirmyn, atgal,
 * į kairę, į dešinę“, B3 „2–3 žingsnių sekos (algoritmai)“, skaitmeninė kompetencija „vykdo kelių komandų seką“;
 * 1 kl. „sudėlioja rodykles, paleidžia veikėją ir pataiso komandą“ (18 dok.).
 *
 * Vaikas **pirma** sudėlioja visas rodykles, tik tada paleidžia (▶) — reikia planuoti, ne vesti žingsnis po žingsnio.
 * Rodyklės absoliučios (↑ ↓ ← →): robotukas nesisuka, 5-mečiui „kairė“ ekrane = kairė.
 * Vietų programoje lygiai tiek, kiek trumpiausias kelias — negalima „klaidžioti“, reikia suskaičiuoti langelius.
 * Kiekvieną kartą kita robotuko, žvaigždutės ir akmenų vieta — triuko „visada → →“ nėra (generators.md).
 *
 *  L1 3×3, be akmenų, tiesiai 2 langeliai (viena kryptis)
 *  L2 3×3, be akmenų, 3 žingsniai su posūkiu (dvi kryptys)
 *  L3 4×4, 1–2 akmenys, 3–4 žingsniai; bent vienas tiesus kelias užtvertas — reikia apeiti
 *  L4 4×4, 2–3 akmenys, 5–6 žingsniai
 *  L5 „Pataisyk“: 4×4, 2 akmenys, 4–6 rodyklės jau sudėtos, viena netinka — rask ir pakeisk
 * 4 langeliai ≥ 56 px telpa ir 320 px telefone (kaip labirintai).
 */
const ID = 'robot-path';
type P = { size: number; rocks: [number, number]; steps: [number, number]; fix: boolean };
const LEVELS: Record<Level, P> = {
  1: { size: 3, rocks: [0, 0], steps: [2, 2], fix: false },
  2: { size: 3, rocks: [0, 0], steps: [3, 3], fix: false },
  3: { size: 4, rocks: [1, 2], steps: [3, 4], fix: false },
  4: { size: 4, rocks: [2, 3], steps: [5, 6], fix: false },
  5: { size: 4, rocks: [2, 2], steps: [4, 6], fix: true },
};

export const DIRS: Dir[] = ['up', 'right', 'down', 'left'];
const DELTA: Record<Dir, [number, number]> = {
  up: [-1, 0],
  down: [1, 0],
  left: [0, -1],
  right: [0, 1],
};

const PROMPT = 'Sudėk rodykles, kad robotukas nueitų iki žvaigždutės. Tada paspausk žalią mygtuką.';
const PROMPT_ROCKS =
  'Sudėk rodykles, kad robotukas nueitų iki žvaigždutės. Per akmenis eiti negalima. Tada paspausk žalią mygtuką.';
const PROMPT_FIX = 'Robotukas pasiklys. Rask netinkamą rodyklę ir pakeisk ją.';
const AGAIN = 'Nuvesk robotuką iki žvaigždutės.';
const AGAIN_FIX = 'Rask netinkamą rodyklę.';
const EXPLAIN = 'Šaunu! Robotukas nuėjo iki žvaigždutės.';

type ProgramIa = Extract<Interaction, { kind: 'program' }>;

/** Vienas žingsnis: kitas langelis arba -1 (už krašto ar akmuo). */
export function stepFrom(ia: Pick<ProgramIa, 'size' | 'rocks'>, cell: number, d: Dir): number {
  const r = Math.floor(cell / ia.size) + DELTA[d][0];
  const c = (cell % ia.size) + DELTA[d][1];
  if (r < 0 || c < 0 || r >= ia.size || c >= ia.size) {
    return -1;
  }
  const next = r * ia.size + c;
  return ia.rocks.includes(next) ? -1 : next;
}

/**
 * Paleidžia programą: `cells` — kur robotukas buvo po kiekvieno žingsnio (iki užkliuvimo),
 * `stuck` — kurios rodyklės indeksas netiko (-1 — visos tiko), `end` — kur sustojo.
 * UI rodo eigą iš čia; teisinga ar ne — tik `checkAnswer`.
 */
export function runProgram(
  ia: Pick<ProgramIa, 'size' | 'rocks' | 'start'>,
  steps: readonly Dir[],
): { cells: number[]; stuck: number; end: number } {
  const cells: number[] = [];
  let at = ia.start;
  for (let i = 0; i < steps.length; i++) {
    const next = stepFrom(ia, at, steps[i]!);
    if (next < 0) {
      return { cells, stuck: i, end: at };
    }
    cells.push(next);
    at = next;
  }
  return { cells, stuck: -1, end: at };
}

/** Trumpiausias kelias (BFS) kaip rodyklės; `null` — nepasiekiama. Kryptys tikrinamos `order` tvarka. */
export function shortestPath(
  ia: Pick<ProgramIa, 'size' | 'rocks'>,
  from: number,
  to: number,
  order: readonly Dir[] = DIRS,
): Dir[] | null {
  const prev = new Map<number, [number, Dir]>();
  const queue = [from];
  const seen = new Set([from]);
  while (queue.length) {
    const at = queue.shift()!;
    if (at === to) {
      const path: Dir[] = [];
      let c = to;
      while (c !== from) {
        const [p, d] = prev.get(c)!;
        path.unshift(d);
        c = p;
      }
      return path;
    }
    for (const d of order) {
      const n = stepFrom(ia, at, d);
      if (n >= 0 && !seen.has(n)) {
        seen.add(n);
        prev.set(n, [at, d]);
        queue.push(n);
      }
    }
  }
  return null;
}

/** Ar akmenys tikrai trukdo: be jų kelias būtų trumpesnis arba bent vienas tiesus (be akmenų) kelias užtvertas. */
function rocksMatter(size: number, rocks: number[], start: number, goal: number): boolean {
  const [r0, c0] = [Math.floor(start / size), start % size];
  const [r1, c1] = [Math.floor(goal / size), goal % size];
  const inBox = (cell: number) => {
    const [r, c] = [Math.floor(cell / size), cell % size];
    return (
      r >= Math.min(r0, r1) &&
      r <= Math.max(r0, r1) &&
      c >= Math.min(c0, c1) &&
      c <= Math.max(c0, c1)
    );
  };
  return rocks.some(inBox);
}

function build(rng: Rng, p: P): { start: number; goal: number; rocks: number[]; path: Dir[] } {
  const cells = Array.from({ length: p.size * p.size }, (_, i) => i);
  for (;;) {
    const [start, goal] = rng.sample(cells, 2) as [number, number];
    const rocks = rng
      .sample(
        cells.filter((c) => c !== start && c !== goal),
        rng.int(p.rocks[0], p.rocks[1]),
      )
      .toSorted((a, b) => a - b);
    const order = rng.shuffle(DIRS);
    const path = shortestPath({ size: p.size, rocks }, start, goal, order);
    if (!path || path.length < p.steps[0] || path.length > p.steps[1]) {
      continue;
    }
    const turns = new Set(path).size;
    if (p.steps[1] === 2 && turns !== 1) {
      continue; // L1 — tiesiai
    }
    if (p.size === 3 && p.steps[0] === 3 && turns < 2) {
      continue; // L2 — su posūkiu
    }
    if (rocks.length && !rocksMatter(p.size, rocks, start, goal)) {
      continue;
    }
    return { start, goal, rocks, path };
  }
}

/** L5: viena rodyklė pakeičiama kita, kad robotukas nebepasiektų žvaigždutės (užkliūva ar nueina ne ten). */
function breakOne(
  rng: Rng,
  ia: Pick<ProgramIa, 'size' | 'rocks' | 'start'>,
  goal: number,
  path: Dir[],
) {
  for (;;) {
    const i = rng.int(0, path.length - 1);
    const d = rng.pick(DIRS.filter((x) => x !== path[i]));
    const given = path.map((x, k) => (k === i ? d : x));
    const run = runProgram(ia, given);
    if (run.stuck >= 0 || run.end !== goal) {
      return { given, wrongAt: i };
    }
  }
}

export const robotPath: Generator = {
  id: ID,
  skillId: 'space',
  title: 'Nuvesk robotuką',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const { start, goal, rocks, path } = build(rng, p);
    const base = { size: p.size, rocks, start };
    const fix = p.fix ? breakOne(rng, base, goal, path) : null;
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(fix ? PROMPT_FIX : rocks.length ? PROMPT_ROCKS : PROMPT),
      again: speak(fix ? AGAIN_FIX : AGAIN),
      visual: { kind: 'none' },
      interaction: {
        kind: 'program',
        ...base,
        goal,
        slots: path.length,
        given: fix?.given ?? null,
      },
      solution: { kind: 'program', steps: path },
      explain: speak(EXPLAIN),
      variety: `${start}>${goal}:${rocks.join(',')}`,
    };
  },
  phrases() {
    return [PROMPT, PROMPT_ROCKS, PROMPT_FIX, AGAIN, AGAIN_FIX, EXPLAIN];
  },
};
