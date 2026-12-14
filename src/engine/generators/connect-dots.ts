import { DOT_PICTURES } from '@/content/dots';

import { capitalize, numberToWordsGen } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';

const ID = 'connect-dots';

/**
 * Sujunk taškus (pratybų pavyzdys 07b): spausk skaičius iš eilės — linija piešiasi, sujungus atsiranda
 * paveikslėlis su detalėmis (akys, langai — `content/dots.ts`).
 * Founderis 2026-12-14: „3 lygis vis tiek šūdas“ — buvo tas pats „eik ratu nuo 1“, tik daugiau taškų: vaikas
 * seka kontūrą, skaičių neskaito. Dabar kiekvienas lygis — naujas skaičių įgūdis, o nuo ★★★ yra **klaidinantys
 * taškai** (skaičiai ne iš eilės) — reikia žiūrėti į skaičių, ne į kitą tašką kontūre.
 *  L1 4–7 taškai, 1 → N
 *  L2 6–12 taškų, 1 → N (iki 12), pradžia bet kuriame paveikslėlio taške; drugelis (12) — tik čia, jame klaidinančiam nėra vietos
 *  L3 6–10 taškų, pradeda ne nuo vieno (5 → 12, skaičiai iki 20) + 1 klaidinantis (prieš pradžią / po pabaigos)
 *  L4 7–10 taškų, **atgal** (10 → 1) + 1–2 klaidinantys
 *  L5 7–10 taškų, **po du** (2, 4, 6 … 20) + 2 klaidinantys nelyginiai (3, 7)
 * Daugiau nei 12 taškų netelpa (mygtukai ≥ 56 px nepersidengtų) — žr. `content/dots.ts`.
 */
type Mode = 'up' | 'from' | 'down' | 'twos';
const LEVELS: Record<
  number,
  { points: [number, number]; rotate: boolean; mode: Mode; decoys: [number, number] }
> = {
  1: { points: [4, 7], rotate: false, mode: 'up', decoys: [0, 0] },
  2: { points: [6, 12], rotate: true, mode: 'up', decoys: [0, 0] },
  3: { points: [6, 10], rotate: true, mode: 'from', decoys: [1, 1] },
  4: { points: [7, 10], rotate: true, mode: 'down', decoys: [1, 2] },
  5: { points: [7, 10], rotate: true, mode: 'twos', decoys: [2, 2] },
};
const MIN_DIST = 28;
const prompt = (from: number, to: number) =>
  `Sujunk taškus nuo ${numberToWordsGen(from)} iki ${numberToWordsGen(to)}.`;
const TWOS_PROMPT = 'Sujunk taškus po du: du, keturi, šeši ir toliau.';
const explain = (name: string) => `${capitalize(name)}!`;

/** taškas daugiakampio viduje (spindulio metodas) */
const inside = ([x, y]: [number, number], poly: [number, number][]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]!;
    const [xj, yj] = poly[j]!;
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      c = !c;
    }
  }
  return c;
};

/** Laisvos vietos klaidinantiems taškams: ≥ MIN_DIST nuo visų; paveikslėlio viduje, jei ten telpa. */
const freeSpots = (taken: [number, number][], poly: [number, number][]) => {
  const spots: [number, number][] = [];
  for (let y = 4; y <= 96; y += 4) {
    for (let x = 4; x <= 96; x += 4) {
      if (taken.every(([a, b]) => Math.hypot(a - x, b - y) >= MIN_DIST)) {
        spots.push([x, y]);
      }
    }
  }
  const inner = spots.filter((p) => inside(p, poly));
  return inner.length > 0 ? inner : spots;
};

const room = new Map<string, boolean>();
/** ar paveikslėlyje telpa klaidinantis taškas (nuo pasukimo nepriklauso — atsimenam) */
const hasRoom = (id: string, points: [number, number][]) => {
  if (!room.has(id)) {
    room.set(id, freeSpots(points, points).length > 0);
  }
  return room.get(id)!;
};

export const connectDots: Generator = {
  id: ID,
  skillId: 'number-order',
  title: 'Sujunk taškus',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const maxPoints = p.mode === 'twos' ? 10 : p.points[1];
    const pic = rng.pick(
      DOT_PICTURES.filter(
        (d) =>
          d.points.length >= p.points[0] &&
          d.points.length <= maxPoints &&
          // klaidinančiam taškui turi likti vietos (drugelyje — nelieka)
          (p.decoys[0] === 0 || hasRoom(d.id, d.points)),
      ),
    );
    const n = pic.points.length;
    const shift = p.rotate ? rng.int(0, n - 1) : 0;
    const start = p.mode === 'from' ? rng.int(2, 21 - n) : 1;
    const labelAt = (i: number) =>
      p.mode === 'down' ? n - i : p.mode === 'twos' ? 2 * (i + 1) : start + i;
    const pts = Array.from({ length: n }, (_, i) => pic.points[(i + shift) % n]!);
    const dots = pts.map(([x, y], i) => ({ id: `d${i}`, x, y, label: labelAt(i) }));

    // klaidinantys: tikėtina klaida — skaičius šalia eilės (prieš / po), po du — nelyginis tarp jų
    const labels = new Set(dots.map((d) => d.label));
    const lo = Math.min(...labels);
    const hi = Math.max(...labels);
    const candidates =
      p.mode === 'twos'
        ? Array.from({ length: hi - lo }, (_, i) => lo + 1 + i).filter((v) => v % 2 === 1)
        : [lo - 1, hi + 1, hi + 2].filter((v) => v >= 1 && v <= 20 && !labels.has(v));
    const decoyLabels = rng.shuffle(candidates).slice(0, rng.int(p.decoys[0], p.decoys[1]));
    const taken: [number, number][] = [...pts];
    const decoys: typeof dots = [];
    for (const label of decoyLabels) {
      const spots = freeSpots(taken, pic.points);
      if (spots.length === 0) {
        break;
      }
      const [x, y] = rng.pick(spots);
      taken.push([x, y]);
      decoys.push({ id: `x${decoys.length}`, x, y, label });
    }

    const first = dots[0]!.label;
    const last = dots.at(-1)!.label;
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(p.mode === 'twos' ? TWOS_PROMPT : prompt(first, last)),
      visual: { kind: 'none' },
      // mygtukų tvarka DOM'e — sumaišyta, kad Tab / ekrano skaitytuvas neišduotų atsakymo
      interaction: {
        kind: 'connectDots',
        dots: rng.shuffle([...dots, ...decoys]),
        fill: pic.fill,
        picture: pic.id,
      },
      solution: { kind: 'order', ids: dots.map((d) => d.id) },
      explain: speak(explain(pic.noun.nomSg)),
    };
  },
  phrases() {
    const out = new Set<string>();
    for (const pic of DOT_PICTURES) {
      out.add(explain(pic.noun.nomSg));
      const n = pic.points.length;
      for (let start = 1; start + n - 1 <= 20; start++) {
        out.add(prompt(start, start + n - 1));
      }
      out.add(prompt(n, 1));
    }
    out.add(TWOS_PROMPT);
    return [...out];
  },
};
