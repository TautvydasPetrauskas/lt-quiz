import { describe, expect, it } from 'vitest';

import { NEW_TOPICS } from '@/content/catalog';
import { GENERATORS } from '@/engine/generators';
import { nextTask, sameAnswer } from '@/engine/session';
import type { Level, Task } from '@/engine/types';

/**
 * Founderis 2026-12-22 apie vėliavą: „viena kart randa ir? tai žino, kaip atrodo“. Vienoje sesijoje (8 užduotys)
 * neturi kartotis **tas pats klausimas su tuo pačiu atsakymu** („Kur vištos vaikas?“ du kartus).
 * Tikrinamos pasirinkimo užduotys: balso klausimas + rodomas vaizdas + teisingo varianto turinys.
 */
const LEVELS: Level[] = [1, 2, 3, 4, 5];
const SEEDS = 6;

describe('sesijoje nesikartoja tas pats klausimas su tuo pačiu atsakymu', () => {
  // „Pasaulis“ ir „Gyvūnai“ — turinio kortelės (vienas faktas = vienas klausimas)
  const WORLD = new Set([
    'body-parts',
    'animal-name',
    'bird-name',
    'water-name',
    'bug-name',
    'animal-home',
    'animal-winter',
    'animal-baby',
    'tree-name',
    'transport',
    'living',
    'seasons',
  ]);
  for (const card of NEW_TOPICS.filter((c) => WORLD.has(c.generatorId))) {
    const gen = GENERATORS.find((g) => g.id === card.generatorId)!;
    it(`${card.title}`, () => {
      for (const level of LEVELS) {
        for (let seed = 1; seed <= SEEDS; seed++) {
          const history: Task[] = [];
          for (let i = 0; i < 8; i++) {
            history.push(
              nextTask(
                { topicId: card.id, length: 8, seed: seed * 101 + level },
                i,
                {
                  [gen.skillId]: { level, streak: 0, history: [] } as never,
                },
                history,
              ),
            );
          }
          const qs = history.map(sameAnswer).filter((q): q is string => q !== undefined);
          const dup = qs.find((q, i) => qs.indexOf(q) !== i);
          expect(dup, `★${level} seed ${seed}`).toBeUndefined();
        }
      }
    });
  }
});
