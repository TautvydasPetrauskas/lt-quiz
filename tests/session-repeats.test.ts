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
  // visos kortelės (2026-12-22: iš pradžių tik Pasaulis/Gyvūnai, vėliau rasta ir „Meškiukai“)
  for (const card of NEW_TOPICS) {
    const gen = GENERATORS.find((g) => g.id === card.generatorId);
    if (!gen) {
      continue;
    }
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
