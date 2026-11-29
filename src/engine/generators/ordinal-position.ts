import { SPRITE_IDS, SPRITES } from '@/content/sprites';

import { capitalize, ordinal } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option } from '../types';
import { levelParams } from './helpers';

const ID = 'ordinal-position';

/**
 * Eilė objektų (🚩 kairėje — eilės pradžia). „Kas eilėje trečias?“ — objektai patys yra mygtukai.
 * Visi objektai skirtingi, kad paspaudimas būtų vienareikšmis.
 *  L1 3 objektai, pirmas–antras · L2 4, pirmas–trečias · L3 5, bet kuris
 *  L4 5, + „paskutinis“ · L5 5, + „priešpaskutinis“.
 * Daugiau nei 5 netelpa telefone stačiai (5 × 56 px + 🚩 ≈ 340 px).
 *
 * Klausiama „Kas …?“ + vyr. g. kelintinis: eilėje maišosi giminės (obuolys, kriaušė),
 * „kas“ derinamas su vyr. g. — „Kas pirmas?“. Po teisingo: „Trečia — kriaušė!“ (pagal daiktavardį).
 */
type Ask = number | 'last' | 'penultimate';
const LEVELS: Record<number, { count: number; asks: Ask[] }> = {
  1: { count: 3, asks: [1, 2] },
  2: { count: 4, asks: [1, 2, 3] },
  3: { count: 5, asks: [1, 2, 3, 4, 5] },
  4: { count: 5, asks: [2, 3, 4, 5, 'last'] },
  5: { count: 5, asks: [3, 4, 5, 'last', 'penultimate'] },
};
const MAX = 5;

const word = (a: Ask, g: 'm' | 'f') =>
  a === 'last'
    ? g === 'f'
      ? 'paskutinė'
      : 'paskutinis'
    : a === 'penultimate'
      ? g === 'f'
        ? 'priešpaskutinė'
        : 'priešpaskutinis'
      : ordinal(a, g);
const prompt = (a: Ask) => `Kas eilėje ${word(a, 'm')}?`;
const ASKS: Ask[] = [...Array.from({ length: MAX }, (_, i) => i + 1), 'last', 'penultimate'];

export const ordinalPosition: Generator = {
  id: ID,
  skillId: 'number-order',
  title: 'Kelintas eilėje',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const row = rng.sample(SPRITE_IDS, p.count);
    const ask = rng.pick(p.asks);
    const index = ask === 'last' ? p.count - 1 : ask === 'penultimate' ? p.count - 2 : ask - 1;
    const options: Option[] = row.map((id, i) => ({
      id: `p${i}`,
      item: { kind: 'sprite', sprite: id },
    }));
    const noun = SPRITES[row[index]!].noun;

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(ask)),
      visual: { kind: 'none' },
      interaction: { kind: 'choice', options, layout: 'queue' },
      solution: { kind: 'choice', optionId: `p${index}` },
      explain: speak(`${capitalize(word(ask, noun.gender))} – ${noun.nomSg}!`),
    };
  },
  phrases() {
    return ASKS.flatMap((a) => [
      prompt(a),
      ...SPRITE_IDS.map((id) => {
        const noun = SPRITES[id].noun;
        return `${capitalize(word(a, noun.gender))} – ${noun.nomSg}!`;
      }),
    ]);
  },
};
