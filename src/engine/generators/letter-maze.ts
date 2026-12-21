import { LETTERS, LOOKALIKES, type Letter } from '@/content/letters';

import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';
import { buildMaze, MAZE_EXPLAIN, type MazeParams } from './number-maze';

const ID = 'letter-maze';

/**
 * Raidžių labirintas (founderio pratybų pavyzdys `examples/01`, founderis 2026-12-14 išsirinko): 🐜 eina iki 🧺
 * tik per langelius su raide. Ta pati mechanika kaip skaičių labirinte (`buildMaze`).
 *  L1 3×4, 8 dažniausios didžiosios, aplink — kitos iš jų
 *  L2 4×4, 16 didžiųjų
 *  L3 4×5, vingiuoja; aplink — ir panašios (E/Ė, S/Š, M/N)
 *  L4 4×5, mažosios (16 dažniausių)
 *  L5 4×5, mažosios + panašios (b/d/p, m/n) ir 2 aklavietės
 */
type P = MazeParams & { pool: number; lower: boolean; lookalike: boolean };
const LEVELS: Record<number, P> = {
  1: { rows: 3, cols: 4, length: [2, 4], deadEnds: 0, pool: 8, lower: false, lookalike: false },
  2: { rows: 4, cols: 4, length: [3, 5], deadEnds: 0, pool: 16, lower: false, lookalike: false },
  3: { rows: 4, cols: 5, length: [5, 7], deadEnds: 0, pool: 16, lower: false, lookalike: true },
  4: { rows: 4, cols: 5, length: [6, 9], deadEnds: 0, pool: 16, lower: true, lookalike: false },
  5: { rows: 4, cols: 5, length: [4, 7], deadEnds: 2, pool: 16, lower: true, lookalike: true },
};

/** Kartojant sesijoje — tik tikslas (`Task.again`). */
const againPrompt = (l: Letter, lower: boolean) =>
  `Spausk tik ${lower ? 'mažąją ' : ''}raidę ${lower ? l.lower : l.upper}, kaip žodyje ${l.word}.`;
export const letterMazePrompt = (l: Letter, lower: boolean) =>
  `Padėk skruzdėlytei nueiti iki pintinės. ${againPrompt(l, lower)}`;

export const letterMaze: Generator = {
  id: ID,
  skillId: 'letters',
  title: 'Raidžių labirintas',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const letters = LETTERS.slice(0, p.pool);
    const target = rng.pick(letters);
    const ch = (l: Letter) => (p.lower ? l.lower : l.upper);
    const t = ch(target);
    const similar = LOOKALIKES.find((g) => g.includes(t))?.filter((c) => c !== t) ?? [];
    // panašios — dažnesnės (pusė langelių), kitaip — tik kitos lygio raidės
    const base = letters.map(ch).filter((c) => c !== t && !similar.includes(c));
    const pool =
      p.lookalike && similar.length ? [...similar, ...similar, ...similar, ...base] : base;
    const maze = buildMaze(rng, p, t, pool);
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(letterMazePrompt(target, p.lower)),
      again: speak(againPrompt(target, p.lower)),
      display: 'Padėk skruzdėlytei nueiti iki pintinės.',
      visual: { kind: 'none' },
      ...maze,
      explain: speak(MAZE_EXPLAIN),
    };
  },
  phrases() {
    return [
      ...LETTERS.slice(0, 16).flatMap((l) => [
        letterMazePrompt(l, false),
        letterMazePrompt(l, true),
        againPrompt(l, false),
        againPrompt(l, true),
      ]),
      MAZE_EXPLAIN,
    ];
  },
};
