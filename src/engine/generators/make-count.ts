import { SPRITE_IDS, SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize, nounForCount, numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';
import { tapNObjects } from './tap-n-objects';

const ID = 'make-count';

/**
 * „Įdėk tiek, kiek reikia“ — atvirkščias skaičiavimas: vaikas pats sukuria kiekį. Baigia ✓.
 * Founderis 2026-11-29: „Paspausk N“ ir „namelis“ buvo dublikatai → sujungta į vieną užduotį:
 *  L1–3 — namelis su skaičiumi ant stogo (pratybų pavyzdys 04b): mato skaitmenį. L1 1–3 · L2 2–5 · L3 4–7.
 *  L4–5 — skaičius tik balsu, „Paspausk aštuonis grybus“ tarp kitokių objektų (`tap-n-objects` L4–5;
 *         L5 kitokie iš tos pačios kategorijos). Vietų namelyje — daugiau nei reikia.
 */
const LEVELS: Record<number, { roof: [number, number]; max: number }> = {
  1: { roof: [1, 3], max: 5 },
  2: { roof: [2, 5], max: 6 },
  3: { roof: [4, 7], max: 8 },
};
const TAP_FROM_LEVEL = 4;
const prompt = (id: SpriteId) =>
  `Įdėk į namelį tiek ${SPRITES[id].noun.genPl}, koks skaičius ant stogo.`;
const explain = (n: number, id: SpriteId) =>
  `${capitalize(numberToWords(n, SPRITES[id].noun.gender))} ${nounForCount(n, SPRITES[id].noun)}!`;

export const makeCount: Generator = {
  id: ID,
  skillId: 'counting',
  title: 'Įdėk tiek, kiek reikia',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    if (level >= TAP_FROM_LEVEL) {
      const t = tapNObjects.generate(seed, level);
      return { ...t, id: `${ID}:${seed}`, generatorId: ID, skillId: this.skillId };
    }
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const sprite = rng.pick(SPRITE_IDS);
    const roof = rng.int(p.roof[0], p.roof[1]);

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(sprite)),
      visual: { kind: 'none' },
      interaction: { kind: 'makeCount', item: { kind: 'sprite', sprite }, roof, max: p.max },
      solution: { kind: 'makeCount', count: roof },
      explain: speak(explain(roof, sprite)),
    };
  },
  phrases() {
    return [
      ...SPRITE_IDS.flatMap((id) => [
        prompt(id),
        ...Array.from({ length: 7 }, (_, i) => explain(i + 1, id)),
      ]),
      ...tapNObjects.phrases(),
    ];
  },
};
