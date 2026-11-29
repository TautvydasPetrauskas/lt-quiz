import { SPRITE_IDS, SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize, countAcc, nounForCount, numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';

const ID = 'tap-n-objects';

/**
 * NEREGISTRUOTAS atskirai — naudojamas `make-count` 4–5 lygiuose (founderis 2026-11-29: dublikatas su nameliu).
 * „Paspausk keturis obuolius.“ — atvirkščias skaičiavimas: ne „kiek čia?“, o „atskaičiuok N“.
 * Vaikas žymi objektus ir spaudžia ✓ (auto-pabaigos nėra — kitaip užtektų spaudinėti, kol baigsis).
 *  L1–3: visi objektai vienodi, jų daugiau nei N (reikia sustoti laiku).
 *  L4: tarp jų įmaišyta kitokių (tų žymėti negalima — sudreba).
 *  L5: kitokie iš tos pačios kategorijos (obuoliai tarp kriaušių), N iki 9.
 * Viso objektų ≤ 14 — telpa telefone, taikiniai ≥ 56 px.
 */
const LEVELS: Record<
  number,
  { n: [number, number]; spare: [number, number]; extra: [number, number]; sameCategory: boolean }
> = {
  1: { n: [1, 3], spare: [2, 3], extra: [0, 0], sameCategory: false },
  2: { n: [2, 5], spare: [2, 3], extra: [0, 0], sameCategory: false },
  3: { n: [4, 7], spare: [2, 3], extra: [0, 0], sameCategory: false },
  4: { n: [3, 6], spare: [1, 3], extra: [3, 4], sameCategory: false },
  5: { n: [5, 9], spare: [1, 2], extra: [3, 3], sameCategory: true },
};
const N_MAX = 9;

const prompt = (n: number, id: SpriteId) => `Paspausk ${countAcc(n, SPRITES[id].noun)}.`;
const explain = (n: number, id: SpriteId) =>
  `${capitalize(numberToWords(n, SPRITES[id].noun.gender))} ${nounForCount(n, SPRITES[id].noun)}!`;

export const tapNObjects: Generator = {
  id: ID,
  skillId: 'counting',
  title: 'Paspausk N objektų',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const target = rng.pick(SPRITE_IDS);
    const n = rng.int(p.n[0], p.n[1]);
    const targets = n + rng.int(p.spare[0], p.spare[1]);

    const others = SPRITE_IDS.filter((id) => id !== target);
    const near = others.filter((id) => SPRITES[id].category === SPRITES[target].category);
    const pool = p.sameCategory && near.length > 0 ? near : others;
    const extraCount = rng.int(p.extra[0], p.extra[1]);
    const extra = Array.from({ length: extraCount }, () => rng.pick(pool));

    const all = rng.shuffle([...Array.from({ length: targets }, () => target), ...extra]);
    const items = all.map((id, i) => ({
      id: `t${i}`,
      item: { kind: 'sprite' as const, sprite: id },
    }));
    const validIds = items.filter((x) => x.item.sprite === target).map((x) => x.id);

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(n, target)),
      visual: { kind: 'scatter', items },
      interaction: { kind: 'selectCount', count: n },
      solution: { kind: 'selectCount', validIds, count: n },
      explain: speak(explain(n, target)),
    };
  },
  phrases() {
    return SPRITE_IDS.flatMap((id) =>
      Array.from({ length: N_MAX }, (_, i) => [prompt(i + 1, id), explain(i + 1, id)]).flat(),
    );
  },
};
