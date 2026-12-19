import { describe, expect, it } from 'vitest';

import {
  basketFeedback,
  checkBasket,
  createPicnic,
  friendsPrompt,
  PICNIC_PHRASES,
  shopPrompt,
  validBaskets,
} from '@/engine/picnic';
import type { Level } from '@/engine/types';

const LEVELS: Level[] = [1, 2, 3, 4, 5];
const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 3);
const phrases = new Set(PICNIC_PHRASES);

describe('iškyla (prototipas)', () => {
  it.each(LEVELS)('L%i: deterministinė, keli tinkami pirkiniai, be triukų', (level) => {
    const budgets = new Set<number>();
    for (const seed of SEEDS) {
      const p = createPicnic(seed, level);
      expect(createPicnic(seed, level)).toEqual(p);
      budgets.add(p.budget);

      const valid = validBaskets(p);
      expect(valid.length).toBeGreaterThanOrEqual(level === 1 || level === 3 ? 1 : 2);
      for (const b of valid) {
        expect(checkBasket(p, b).correct).toBe(true);
      }
      // pigiausi kartu / brangiausi kartu — netinka (kitaip užtektų imti kraštinius)
      const byPrice = p.items.toSorted((a, b) => a.price - b.price).map((i) => i.id);
      expect(checkBasket(p, byPrice.slice(0, p.friends)).correct).toBe(false);
      expect(checkBasket(p, byPrice.slice(-p.friends)).correct).toBe(false);
      // tas pats daiktas du kartus — ne „du skanėstai“
      expect(checkBasket(p, [valid[0]![0]!, valid[0]![0]!]).full).toBe(false);

      // visos frazės turi garsą
      expect(phrases.has(shopPrompt(p).text)).toBe(true);
      expect(phrases.has(friendsPrompt(p.friends).text)).toBe(true);
      const ids = p.items.map((i) => i.id);
      for (let a = 0; a < ids.length; a++) {
        for (let b = a + 1; b < ids.length; b++) {
          const basket = p.friends === 2 ? [ids[a]!, ids[b]!] : [ids[a]!, ids[b]!, ids.at(-1)!];
          const f = basketFeedback(p, basket);
          if (f) {
            expect(phrases.has(f.text) ? f.text : `trūksta garso: ${f.text}`).toBe(f.text);
          }
        }
      }
    }
    // įvairovė: ne visada tas pats biudžetas
    expect(budgets.size).toBeGreaterThanOrEqual(2);
  });
});
