import type { SpriteId } from '@/content/sprites';

import { CENT } from './generators/real-life';
import { capitalize, countAcc, countNom } from './lt';
import { createRng } from './rng';
import { speak } from './speech';
import type { Level, Speech } from './types';

/**
 * „Iškyla“ — prototipas (17 dok.; founderis 2026-12-19: „taip, mažas prototipas“). Viena scena, trys žingsniai:
 *  1. Pakviesk draugus (teisingo atsakymo nėra — tik kiek: L1–2 du, L3+ trys).
 *  2. Turgelis: „Turi N centų. Nupirk kiekvienam draugui po skanėstą. Išleisk visus pinigus.“ —
 *     tinka KELI deriniai; pigiausi kartu ir brangiausi kartu niekada netinka (kitaip triukas be skaičiavimo).
 *  3. Atvirukas su draugais ir nupirktais skanėstais.
 *
 * Grynas TS: tas pats seed + lygis → ta pati iškyla. UI tik rodo; ar tinka — `checkBasket`.
 */

export type PicnicItem = { id: string; sprite: SpriteId; price: number };
export type Picnic = {
  level: Level;
  /** kiek draugų kviesti = kiek skanėstų pirkti */
  friends: number;
  budget: number;
  items: PicnicItem[];
};

/**
 *  L1 2 draugai, 4–7 ct, 4 prekės, bent 1 tinkamas derinys
 *  L2 2 draugai, 6–10 ct, 4 prekės, bent 2 deriniai (randa kelis būdus)
 *  L3 3 draugai, 8–12 ct, 5 prekės
 *  L4 3 draugai, 10–15 ct, 5 prekės, bent 2 deriniai
 *  L5 3 draugai, 12–18 ct, 6 prekės, bent 2 deriniai
 */
const LEVELS: Record<
  Level,
  { friends: number; budget: [number, number]; items: number; ways: number; maxPrice: number }
> = {
  1: { friends: 2, budget: [4, 7], items: 4, ways: 1, maxPrice: 6 },
  2: { friends: 2, budget: [6, 10], items: 4, ways: 2, maxPrice: 9 },
  3: { friends: 3, budget: [8, 12], items: 5, ways: 1, maxPrice: 8 },
  4: { friends: 3, budget: [10, 15], items: 5, ways: 2, maxPrice: 9 },
  5: { friends: 3, budget: [12, 18], items: 6, ways: 2, maxPrice: 9 },
};

export const PICNIC_FRIENDS: SpriteId[] = ['cat', 'dog', 'duck', 'frog', 'teddy'];
export const PICNIC_SNACKS: SpriteId[] = [
  'apple',
  'pear',
  'banana',
  'strawberry',
  'cookie',
  'cupcake',
  'croissant',
  'lollipop',
  'sandwich',
  'pie',
];

/** Visi `k` dydžio poaibiai (indeksai). */
function subsets(n: number, k: number): number[][] {
  const out: number[][] = [];
  const rec = (start: number, acc: number[]) => {
    if (acc.length === k) {
      out.push(acc);
      return;
    }
    for (let i = start; i < n; i++) {
      rec(i + 1, [...acc, i]);
    }
  };
  rec(0, []);
  return out;
}

/** Visi tinkami pirkiniai (prekių id rinkiniai). */
export function validBaskets(p: Picnic): string[][] {
  return subsets(p.items.length, p.friends)
    .filter((s) => s.reduce((a, i) => a + p.items[i]!.price, 0) === p.budget)
    .map((s) => s.map((i) => p.items[i]!.id));
}

function acceptable(p: Picnic, ways: number): boolean {
  const prices = p.items.map((i) => i.price).toSorted((a, b) => a - b);
  const cheapest = prices.slice(0, p.friends).reduce((a, b) => a + b, 0);
  const dearest = prices.slice(-p.friends).reduce((a, b) => a + b, 0);
  return validBaskets(p).length >= ways && cheapest !== p.budget && dearest !== p.budget;
}

export function createPicnic(seed: number, level: Level): Picnic {
  const rng = createRng(seed);
  const L = LEVELS[level];
  for (let attempt = 0; attempt < 500; attempt++) {
    const budget = rng.int(L.budget[0], L.budget[1]);
    const top = Math.min(L.maxPrice, budget - 1);
    const pool = Array.from({ length: top }, (_, i) => i + 1);
    if (pool.length < L.items) {
      continue;
    }
    const prices = rng.sample(pool, L.items);
    const snacks = rng.sample(PICNIC_SNACKS, L.items);
    const p: Picnic = {
      level,
      friends: L.friends,
      budget,
      items: prices.map((price, i) => ({ id: `i${i}`, sprite: snacks[i]!, price })),
    };
    if (acceptable(p, L.ways)) {
      return p;
    }
  }
  throw new Error(`createPicnic: nepavyko sudaryti (seed ${seed}, L${level})`);
}

export type BasketCheck = { correct: boolean; full: boolean; sum: number };

/** Ar krepšelis tinka: lygiai `friends` skirtingų prekių ir suma = biudžetas. */
export function checkBasket(p: Picnic, ids: readonly string[]): BasketCheck {
  const chosen = [...new Set(ids)]
    .map((id) => p.items.find((i) => i.id === id))
    .filter((i): i is PicnicItem => !!i);
  const sum = chosen.reduce((a, i) => a + i.price, 0);
  const full = chosen.length === p.friends;
  return { correct: full && sum === p.budget, full, sum };
}

// ─── Frazės (visos — `PICNIC_PHRASES`, garsai iš anksto) ──────────────────────

const FRIENDS_PROMPT: Record<number, string> = {
  2: 'Kas eis į iškylą? Pakviesk du draugus.',
  3: 'Kas eis į iškylą? Pakviesk tris draugus.',
};
export const friendsPrompt = (n: number): Speech => speak(FRIENDS_PROMPT[n]!);

const shopText = (budget: number) =>
  `Turi ${countAcc(budget, CENT)}. Nupirk kiekvienam draugui po skanėstą. Išleisk visus pinigus.`;
export const shopPrompt = (p: Picnic): Speech => speak(shopText(p.budget));

const tooMuchText = (budget: number) => `Per brangu! Turi tik ${countAcc(budget, CENT)}.`;
const leftText = (left: number) => `Dar liko ${countNom(left, CENT)}. Pakeisk vieną skanėstą.`;
const doneText = (budget: number) =>
  `${capitalize(countNom(budget, CENT))} – visi pinigai išleisti!`;

/** Ką pasakyti, kai krepšelis pilnas, bet netinka (UI netikrina pats). */
export function basketFeedback(p: Picnic, ids: readonly string[]): Speech | null {
  const { correct, full, sum } = checkBasket(p, ids);
  if (!full) {
    return null;
  }
  if (correct) {
    return speak(doneText(p.budget));
  }
  return speak(sum > p.budget ? tooMuchText(p.budget) : leftText(p.budget - sum));
}

export const PICNIC_UI = {
  postcard: 'Štai tavo iškylos atvirukas!',
  pickedFriend: 'Valio, einam!',
};

export const PICNIC_PHRASES: string[] = (() => {
  const budgets = new Set<number>();
  for (const L of Object.values(LEVELS)) {
    for (let b = L.budget[0]; b <= L.budget[1]; b++) {
      budgets.add(b);
    }
  }
  const max = Math.max(...budgets);
  return [
    ...Object.values(FRIENDS_PROMPT),
    ...[...budgets].flatMap((b) => [shopText(b), tooMuchText(b), doneText(b)]),
    ...Array.from({ length: max - 1 }, (_, i) => leftText(i + 1)),
    ...Object.values(PICNIC_UI),
  ];
})();
