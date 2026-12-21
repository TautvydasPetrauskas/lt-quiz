import { SPRITE_IDS, SPRITES } from '@/content/sprites';

import { capitalize, ordinalLocative } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option } from '../types';
import { levelParams } from './helpers';

const ID = 'ordinal-position';

/**
 * Traukinukas: garvežys ir 3–5 vagonėliai, kiekviename — vis kitas objektas (paspaudimas vienareikšmis).
 * „Kas važiuoja trečiame vagonėlyje?“ — skaičiuojama nuo garvežio. Founderis 2026-11-29: 🚩 ir parduotuvė
 * buvo neaiškūs; traukinys — „kartais iš vienos, kartais iš kitos pusės“.
 *  L1 3 vagonėliai, bet kuris, garvežys kairėje · L2 4, bet kuris, kairėje
 *  L3 5, bet kuris, garvežys kairėje ARBA dešinėje · L4 + „paskutinis“ · L5 + „priešpaskutinis“.
 * Auditas 2026-12-20 (P2): ★ trečias niekada nebūdavo teisingas, ★★★★★ — pirmi du; dabar kiekviena vieta
 * kartais teisinga, aukštesniuose lygiuose ankstesni klausimai lieka retesni (vienas iš 6–7).
 * Daugiau nei 5 netelpa telefone stačiai (5 × 56 px + garvežys).
 *
 * Vietininkas vyr. g. (vagonėlis): „pirmame“, „paskutiniame“. Po teisingo: „Trečiame — kriaušė!“
 */
type Ask = number | 'last' | 'penultimate';
const LEVELS: Record<number, { count: number; asks: Ask[]; bothSides: boolean }> = {
  1: { count: 3, asks: [1, 2, 3], bothSides: false },
  2: { count: 4, asks: [1, 2, 3, 4], bothSides: false },
  3: { count: 5, asks: [1, 2, 3, 4, 5], bothSides: true },
  4: { count: 5, asks: [1, 2, 3, 4, 5, 'last'], bothSides: true },
  5: { count: 5, asks: [1, 2, 3, 4, 5, 'last', 'penultimate'], bothSides: true },
};
const MAX = 5;

/** Vietininkas, vyr. g.: pirmame, trečiame, paskutiniame… */
const where = (a: Ask) =>
  a === 'last' ? 'paskutiniame' : a === 'penultimate' ? 'priešpaskutiniame' : ordinalLocative(a);
const prompt = (a: Ask) => `Kas važiuoja ${where(a)} vagonėlyje?`;
const explain = (a: Ask, noun: string) => `${capitalize(where(a))} – ${noun}!`;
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
    const engineSide = p.bothSides && rng.int(0, 1) === 1 ? 'right' : 'left';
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
      interaction: { kind: 'choice', options, layout: 'train', engineSide },
      solution: { kind: 'choice', optionId: `p${index}` },
      explain: speak(explain(ask, noun.nomSg)),
    };
  },
  phrases() {
    return ASKS.flatMap((a) => [
      prompt(a),
      ...SPRITE_IDS.map((id) => explain(a, SPRITES[id].noun.nomSg)),
    ]);
  },
};
