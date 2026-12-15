import { SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize, countAcc, type NounForms, nounForCount, numberToWords } from '../lt';
import { createRng } from '../rng';
import type { Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { levelParams, range } from './helpers';

/**
 * Užduotys iš gyvenimo (founderis 2026-11-29: „ypač užduotys su realiu panaudojimu“; `09-uzduociu-planas.md`):
 * parduotuvė (G1). Išimta (founderis 2026-11-30): svarstyklės (G4) — „labai lengvas, viskas aišku po kelių kartų“;
 * padalink po lygiai (G7) — „visos tokios pat, po 2 reikia įdėti, nesąmoninga“.
 */

const sprite = (id: SpriteId): Item => ({ kind: 'sprite', sprite: id });

// ─── Parduotuvė ──────────────────────────────────────────────────────────────

const SHOP_ID = 'shop';
/**
 * Prekė su kaina centais; vaikas moka monetomis iš piniginės (neribotai), ✓. Priimama bet kokia suma = kaina.
 * Monetos — tikros euro centų vertės (1, 2, 5, 10). Kaina sakoma balsu ir rodoma skaičiumi prie prekės.
 * Kaina NIEKADA nesutampa su vienos monetos verte — visada reikia sudėti bent dvi monetas
 * (founderis 2026-11-29: „2 ct — paspaudi 2 ir viskas, per lengva“).
 *  L1 3–9 ct, 1, 2, 5 ct · L2 6–12 ct, 1, 2, 5 ct · L3 8–15 ct, + 10 ct
 *  L4 12–20 ct, 1, 2, 5, 10 ct · L5 13–20 ct, tik 2, 5, 10 ct (be 1 ct — reikia pagalvoti, kaip sudėti).
 * Lėkštelėje daugiausia ~20 monetų — telpa telefone.
 */
const SHOP_LEVELS: Record<number, { price: [number, number]; coins: number[] }> = {
  1: { price: [3, 9], coins: [1, 2, 5] },
  2: { price: [6, 12], coins: [1, 2, 5] },
  3: { price: [8, 15], coins: [1, 2, 5, 10] },
  4: { price: [12, 20], coins: [1, 2, 5, 10] },
  5: { price: [13, 20], coins: [2, 5, 10] },
};
const SHOP_ITEMS: SpriteId[] = [
  'lollipop',
  'cupcake',
  'cookie',
  'candy',
  'croissant',
  'teddy',
  'ball',
  'balloon',
  'car',
];
export const CENT: NounForms = {
  gender: 'm',
  nomSg: 'centas',
  nomPl: 'centai',
  genPl: 'centų',
  accSg: 'centą',
  accPl: 'centus',
};
/** „Ledinukas kainuoja penkis centus. Sumokėk.“ — mašinėlė: daiktavardis vardininku, veiksmažodis nekinta. */
const shopPrompt = (id: SpriteId, price: number) =>
  `${capitalize(SPRITES[id].noun.nomSg)} kainuoja ${countAcc(price, CENT)}. Sumokėk.`;
/** „Penki centai – ledinukas tavo!“ */
const shopExplain = (id: SpriteId, price: number) =>
  `${capitalize(numberToWords(price))} ${nounForCount(price, CENT)} – ${SPRITES[id].noun.nomSg} tavo!`;

/** Ar sumą `n` galima sudėti iš monetų `coins` (kiekvienos — kiek nori). */
function payableWith(n: number, coins: number[]): boolean {
  const can = [true, ...Array.from({ length: n }, () => false)];
  for (let s = 1; s <= n; s++) {
    can[s] = coins.some((c) => c <= s && can[s - c]);
  }
  return can[n]!;
}

export const shop: Generator = {
  id: SHOP_ID,
  skillId: 'money',
  title: 'Parduotuvė',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SHOP_LEVELS, level, SHOP_ID);
    const id = rng.pick(SHOP_ITEMS);
    // ne vienos monetos vertė; be 1 ct — tik sumos, kurias įmanoma sudėti (2, 5, 10 → visos ≥ 4, išskyrus nelyg. < 5)
    const payable = (n: number) =>
      p.coins.includes(1) ||
      payableWith(
        n,
        p.coins.filter((c) => c <= n),
      );
    const prices = range(p.price[0], p.price[1]).filter((n) => !p.coins.includes(n) && payable(n));
    const price = rng.pick(prices);

    return {
      id: `${SHOP_ID}:${seed}`,
      generatorId: SHOP_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(shopPrompt(id, price)),
      visual: { kind: 'none' },
      interaction: { kind: 'pay', item: sprite(id), price, coins: p.coins },
      solution: { kind: 'pay', price },
      explain: speak(shopExplain(id, price)),
    };
  },
  phrases() {
    return SHOP_ITEMS.flatMap((id) =>
      range(1, 20).flatMap((n) => [shopPrompt(id, n), shopExplain(id, n)]),
    );
  },
};

// ─── Ką nupirksi? ────────────────────────────────────────────────────────────

const BUY_ID = 'shop-afford';
/**
 * G2 „Ką gali nusipirkti?“: piniginėje monetos, 3 prekės su kainomis. Teisinga — ta, kuri kainuoja
 * **lygiai tiek**, kiek pinigų (ne „kuri pigiausia“ — tada užtektų rasti mažiausią skaičių be skaičiavimo).
 * Kitos kainos — tipiškos klaidos: ±1, ±2 (suskaičiavo per daug / per mažai), todėl teisinga kaskart
 * vis kitoje vietoje pagal dydį. Balsas pinigų sumos NEsako — vaikas suskaičiuoja monetas pats.
 *  L1 tik 1 ct monetos, 3–6 ct · L2 1 ir 2 ct, 4–9 · L3 1, 2, 5 ct, 6–12
 *  L4 2, 5, 10 ct, 9–17 · L5 1, 2, 5, 10 ct, 12–20, kitos kainos arčiau (±1, ±2 — reikia tiksliai).
 */
const BUY_LEVELS: Record<number, { coins: number[]; sum: [number, number] }> = {
  1: { coins: [1], sum: [3, 6] },
  2: { coins: [1, 2], sum: [4, 9] },
  3: { coins: [1, 2, 5], sum: [6, 12] },
  4: { coins: [2, 5, 10], sum: [9, 17] },
  5: { coins: [1, 2, 5, 10], sum: [12, 20] },
};
/**
 * Kitų dviejų kainų skirtumai nuo teisingos (bent viena ±1) pagal tai, kur teisinga kaina tarp trijų:
 * pigiausia / vidurinė / brangiausia. Pozicija renkama tolygiai (Codex auditas 2026-12-15: anksčiau vidurinė
 * tiko ~60 % — buvo galima rinktis vidurinę neskaičiavus).
 */
const OFF_BY_RANK: [number, number][][] = [
  [
    [1, 2],
    [1, 3],
  ],
  [
    [-1, 1],
    [-1, 2],
    [-2, 1],
  ],
  [
    [-2, -1],
    [-3, -1],
  ],
];
const MAX_COINS = 7;
const BUY_PROMPT = 'Suskaičiuok savo pinigus. Ką gali nusipirkti už visus?';
const buyExplain = (id: SpriteId, price: number) =>
  `${capitalize(SPRITES[id].noun.nomSg)} kainuoja ${countAcc(price, CENT)} – tiek, kiek turi!`;

/** Atsitiktinės monetos, kurių suma `sum` (≤ MAX_COINS), surikiuotos nuo didžiausios. */
function coinsFor(rng: Rng, sum: number, coins: number[]): number[] {
  for (;;) {
    const out: number[] = [];
    let left = sum;
    while (left > 0) {
      const fit = coins.filter((c) => c <= left);
      // be 1 ct gali nelikti tinkamos — bandom iš naujo
      if (fit.length === 0) {
        break;
      }
      const c = rng.pick(fit);
      out.push(c);
      left -= c;
    }
    // bent dvi monetos (viena — nebėra ką skaičiuoti)
    if (left === 0 && out.length >= 2 && out.length <= MAX_COINS) {
      return out.toSorted((a, b) => b - a);
    }
  }
}

export const shopAfford: Generator = {
  id: BUY_ID,
  skillId: 'money',
  title: 'Ką nupirksi?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(BUY_LEVELS, level, BUY_ID);
    const possible = range(p.sum[0], p.sum[1]).filter((n) =>
      p.coins.includes(1) ? n >= 2 : payableWith(n, p.coins) && !p.coins.includes(n),
    );
    const sum = rng.pick(possible);
    const wallet = coinsFor(rng, sum, p.coins);
    const items = rng.sample(SHOP_ITEMS, 3);
    // dvi kitos kainos: bent viena ±1 (dažniausia klaida); teisinga kaina kartais mažiausia, kartais
    // vidurinė, kartais didžiausia — kad nebūtų triuko „visada vidurinė“
    const ranks = OFF_BY_RANK.map((pairs) =>
      pairs.filter(([a, b]) => sum + a >= 1 && sum + b >= 1),
    ).filter((pairs) => pairs.length > 0);
    const offs = rng.pick(rng.pick(ranks));
    const prices = rng.shuffle([sum, sum + offs[0]!, sum + offs[1]!]);
    const options = items.map((id, i) => ({
      id: `o${i}`,
      item: { kind: 'sprite' as const, sprite: id, price: prices[i]! },
    }));
    const right = prices.indexOf(sum);

    return {
      id: `${BUY_ID}:${seed}`,
      generatorId: BUY_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(BUY_PROMPT),
      visual: { kind: 'coins', coins: wallet },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: `o${right}` },
      explain: speak(buyExplain(items[right]!, sum)),
    };
  },
  phrases() {
    return [BUY_PROMPT, ...SHOP_ITEMS.flatMap((id) => range(1, 20).map((n) => buyExplain(id, n)))];
  },
};
