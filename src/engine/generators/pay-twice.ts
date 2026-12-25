import type { SpriteId } from '@/content/sprites';

import { payStep, payWay } from '../check';
import { capitalize, nounForCount, numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams, range } from './helpers';

const ID = 'pay-twice';

/**
 * „Sumokėk dviem būdais“ — 1 klasė, finansiniai skaičiavimai (BP 1 kl. C2; 18 dok.: „Tą pačią 7 eurų kainą sumoka
 * dviem būdais. Pakeista tų pačių monetų eilė laikoma tuo pačiu būdu.“). Pirma sumoka bet kaip, tada balsas:
 * „Dabar sumokėk kitaip.“ Tie patys pinigai kita tvarka — „Taip jau mokėjai.“ Suma nerodoma — skaičiuoja pats.
 *  L1 3–10 €, 1, 2, 5 € · L2 6–15 €, + 10 € · L3 11–20 €
 *  L4 15–40 €, + 20 € · L5 25–60 €, be 1 € (2, 5, 10, 20, 50 €: nelyginę sumą be 5 € sudėti nepavyks)
 */
const LEVELS: Record<number, { price: [number, number]; money: number[] }> = {
  1: { price: [3, 10], money: [1, 2, 5] },
  2: { price: [6, 15], money: [1, 2, 5, 10] },
  3: { price: [11, 20], money: [1, 2, 5, 10] },
  4: { price: [15, 40], money: [1, 2, 5, 10, 20] },
  5: { price: [25, 60], money: [2, 5, 10, 20, 50] },
};

const ITEMS: SpriteId[] = [
  'ball',
  'teddy',
  'car',
  'balloon',
  'train',
  'airplane',
  'toyblock',
  'notebook',
];
const EURO = { nomSg: 'euras', nomPl: 'eurai', genPl: 'eurų', gender: 'm' as const };

export const payTwicePrompt = (price: number) =>
  `${capitalize(numberToWords(price))} ${nounForCount(price, EURO)}. Sumokėk dviem skirtingais būdais.`;
export const PAY_AGAIN = 'Dabar sumokėk kitaip.';
export const PAY_SAME = 'Taip jau mokėjai. Sumokėk kitaip.';
export const PAY_EXPLAIN = 'Puiku! Du skirtingi būdai.';

/** Ar galima sumokėti bent dviem skirtingais būdais. */
const twoWays = (price: number, money: number[]) => {
  const first = payWay(price, money);
  return (
    payStep(price, first) === 'ok' && payStep(price, payWay(price, money, first), first) === 'ok'
  );
};

export const payTwice: Generator = {
  id: ID,
  skillId: 'money',
  title: 'Sumokėk dviem būdais',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const prices = range(p.price[0], p.price[1]).filter((n) => twoWays(n, p.money));
    const price = rng.pick(prices);
    const item = rng.pick(ITEMS);
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(payTwicePrompt(price)),
      variety: String(price),
      visual: { kind: 'none' },
      interaction: {
        kind: 'payTwice',
        item: { kind: 'sprite', sprite: item },
        price,
        money: p.money,
      },
      solution: { kind: 'payTwice', price },
      explain: speak(PAY_EXPLAIN),
    };
  },
  phrases() {
    const out = [PAY_AGAIN, PAY_SAME, PAY_EXPLAIN];
    for (const p of Object.values(LEVELS)) {
      for (const n of range(p.price[0], p.price[1])) {
        out.push(payTwicePrompt(n));
      }
    }
    return [...new Set(out)];
  },
};
