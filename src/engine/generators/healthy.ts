import { SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';
import { type Bin, head, sortTask } from './world';

/**
 * „Sveika ar tik kartais?“ (20 dok. #11) — priešmokyklinio programa: Pažinimas C1.3 „paaiškina higienos …
 * svarbą sveikatai“ (patikrinta pažodžiui) ir Sveikata B3 „renkasi sveiką maistą“ (tik iš santraukos).
 * Ne „nesveika“ / „bloga“ — saldumynai „tik kartais“: vaikas negėdinamas, kad mėgsta saldainius.
 *
 *  L1 „Kuris užkandis sveikas?“ — 1 sveikas tarp 2 saldumynų
 *  L2 surūšiuok 4: sveika / tik kartais
 *  L3 surūšiuok 6
 *  L4 kartais (~1 iš 5, kad nesikartotų) — rankų plovimo eilė: čiaupas → muilas → rankšluostis; kitaip surūšiuok 6
 *  L5 kartais eilė, kitaip surūšiuok 8
 */
const ID = 'healthy';
const HEALTHY: SpriteId[] = [
  'apple',
  'pear',
  'banana',
  'strawberry',
  'orange',
  'carrot',
  'cucumber',
  'bread',
  'egg',
];
const TREATS: SpriteId[] = [
  'candy',
  'cookie',
  'lollipop',
  'cupcake',
  'donut',
  'chocolate',
  'lemonade',
];
const WASH: SpriteId[] = ['tap', 'soap', 'towel'];

const LEVELS: Record<Level, { total: number; wash: number }> = {
  1: { total: 3, wash: 0 },
  2: { total: 4, wash: 0 },
  3: { total: 6, wash: 0 },
  4: { total: 6, wash: 0.2 },
  5: { total: 8, wash: 0.2 },
};

const PICK = 'Kuris užkandis sveikas?';
const SORT = 'Ką sveika valgyti kasdien, o ką tik kartais? Sudėk.';
const SORT_EXPLAIN = 'Puiku! Vaisiai ir daržovės — kasdien, saldumynai — tik kartais.';
const WASH_ASK = 'Kaip plauname rankas? Spausk iš eilės.';
const WASH_EXPLAIN = 'Sušlapiname rankas, muiluojame, nuplauname ir nusišluostome.';
const healthySay = (s: SpriteId) =>
  `${capitalize(SPRITES[s].noun.nomSg)} — ${SPRITES[s].noun.gender === 'f' ? 'sveika' : 'sveikas'}!`;

export const healthy: Generator = {
  id: ID,
  skillId: 'healthy',
  title: 'Sveika ar tik kartais?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const base = head(ID, this.skillId, seed, level);

    if (level === 1) {
      const good = rng.pick(HEALTHY);
      const bad = rng.sample(TREATS, 2);
      const ids = rng.shuffle([good, ...bad]);
      return {
        ...base,
        prompt: speak(PICK),
        visual: { kind: 'none' },
        interaction: {
          kind: 'choice',
          options: ids.map((id) => ({ id, item: { kind: 'sprite', sprite: id } })),
        },
        solution: { kind: 'choice', optionId: good },
        explain: speak(healthySay(good)),
        variety: `${good}|${bad.toSorted().join(',')}`,
      };
    }

    if (rng.next() < p.wash) {
      // niekada ne jau teisinga tvarka (tada užtektų spausti iš kairės)
      let order = rng.shuffle([...WASH]);
      while (order.every((s, i) => s === WASH[i])) {
        order = rng.shuffle([...WASH]);
      }
      return {
        ...base,
        prompt: speak(WASH_ASK),
        visual: { kind: 'none' },
        interaction: {
          kind: 'orderSlots',
          options: order.map((id) => ({ id, item: { kind: 'sprite', sprite: id } })),
        },
        solution: { kind: 'order', ids: [...WASH] },
        explain: speak(WASH_EXPLAIN),
        variety: `wash|${order.join(',')}`,
      };
    }

    const bins: Bin[] = [
      {
        id: 'healthy',
        label: 'Sveika kasdien.',
        icon: { kind: 'shape', shape: 'heart', color: 'red' },
        pool: HEALTHY,
        ask: '',
      },
      { id: 'treat', label: 'Tik kartais.', pool: TREATS, ask: '' },
    ];
    return sortTask(rng, base, SORT, bins, p.total, SORT_EXPLAIN);
  },
  phrases() {
    return [
      PICK,
      SORT,
      SORT_EXPLAIN,
      WASH_ASK,
      WASH_EXPLAIN,
      'Sveika kasdien.',
      'Tik kartais.',
      ...HEALTHY.map(healthySay),
    ];
  },
};
