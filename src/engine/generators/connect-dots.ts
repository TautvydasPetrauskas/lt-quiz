import { DOT_PICTURES } from '@/content/dots';

import { capitalize, numberToWordsGen } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';

const ID = 'connect-dots';

/**
 * Sujunk taškus (pratybų pavyzdys 07b): spausk skaičius iš eilės — linija piešiasi,
 * sujungus visus atsiranda paveikslėlis. Skaičių eilė, ne piešimas.
 *  L1 4–5 taškai · L2 5–7 · L3 7–9, pradžia bet kuriame kampe · L4 8–12
 *  L5 9–12 taškų, bet pradeda **ne nuo vieno** (pvz. 6 → 17) — skaičiai iki 20.
 * Daugiau nei 12 taškų netelpa (mygtukai ≥ 56 px nepersidengtų) — žr. `content/dots.ts`.
 */
const LEVELS: Record<number, { points: [number, number]; rotate: boolean; startMax: number }> = {
  1: { points: [4, 5], rotate: false, startMax: 1 },
  2: { points: [5, 7], rotate: false, startMax: 1 },
  3: { points: [7, 9], rotate: true, startMax: 1 },
  4: { points: [8, 12], rotate: true, startMax: 1 },
  5: { points: [9, 12], rotate: true, startMax: 9 },
};
const prompt = (from: number, to: number) =>
  `Sujunk taškus nuo ${numberToWordsGen(from)} iki ${numberToWordsGen(to)}.`;
const explain = (name: string) => `${capitalize(name)}!`;

export const connectDots: Generator = {
  id: ID,
  skillId: 'number-order',
  title: 'Sujunk taškus',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const pic = rng.pick(
      DOT_PICTURES.filter((d) => d.points.length >= p.points[0] && d.points.length <= p.points[1]),
    );
    const n = pic.points.length;
    const shift = p.rotate ? rng.int(0, n - 1) : 0;
    const start = p.startMax > 1 ? rng.int(2, Math.min(p.startMax, 21 - n)) : 1;
    const dots = Array.from({ length: n }, (_, i) => {
      const [x, y] = pic.points[(i + shift) % n]!;
      return { id: `d${i}`, x, y, label: start + i };
    });

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(start, start + n - 1)),
      visual: { kind: 'none' },
      // mygtukų tvarka DOM'e — sumaišyta, kad Tab / ekrano skaitytuvas neišduotų atsakymo
      interaction: { kind: 'connectDots', dots: rng.shuffle(dots), fill: pic.fill },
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
    }
    return [...out];
  },
};
