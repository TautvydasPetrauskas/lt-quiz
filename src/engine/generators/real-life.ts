import { SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize, countAcc, type NounForms, nounForCount, numberToWords } from '../lt';
import { createRng } from '../rng';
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
