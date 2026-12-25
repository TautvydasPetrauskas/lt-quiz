import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { levelParams } from './helpers';

const ID = 'vowels';

/**
 * „Balsės ir priebalsės“ — 1 klasė, lietuvių kalba (1–2 kl. D1: skiria balses ir priebalses). Kaip pirmoje
 * klasėje žymima garsinėje analizėje: balsės — raudonos, priebalsės — mėlynos. Raidės rūšiuojamos į dvi dėžes
 * (paspaudus dėžę, balsas pasako „Balsės.“ / „Priebalsės.“).
 *  L1 4 didžiosios: A O U I / M S T L
 *  L2 6 didžiosios: + E Ė / R K P N
 *  L3 6 mažosios: visos balsės (y ū ą ę į ų) ir priebalsės (j v ž š č…)
 *  L4 trumpo žodžio raidės (katė, ežys) — žodis parašytas viršuje
 *  L5 ilgesnio žodžio raidės (kiškis, voverė, jūra — j priebalsė)
 */
const VOWELS = ['a', 'ą', 'e', 'ę', 'ė', 'i', 'į', 'y', 'o', 'u', 'ų', 'ū'];
export const isVowel = (l: string) => VOWELS.includes(l.toLocaleLowerCase('lt'));

type Lv = { letters?: { v: string[]; c: string[]; n: number; upper: boolean }; words?: string[] };
const LEVELS: Record<number, Lv> = {
  1: { letters: { v: ['a', 'o', 'u', 'i'], c: ['m', 's', 't', 'l'], n: 4, upper: true } },
  2: {
    letters: {
      v: ['a', 'o', 'u', 'i', 'e', 'ė'],
      c: ['m', 's', 't', 'l', 'r', 'k', 'p', 'n'],
      n: 6,
      upper: true,
    },
  },
  3: {
    letters: {
      v: VOWELS,
      c: ['m', 's', 't', 'l', 'r', 'k', 'p', 'n', 'd', 'v', 'j', 'g', 'b', 'ž', 'š', 'z', 'č'],
      n: 6,
      upper: false,
    },
  },
  4: { words: ['katė', 'lapė', 'oras', 'ežys', 'rožė', 'upė', 'sala', 'pelė', 'gėlė', 'namas'] },
  5: {
    words: [
      'žuvis',
      'medis',
      'kiškis',
      'varlė',
      'saulė',
      'obuolys',
      'mokykla',
      'jūra',
      'kojinė',
      'voverė',
    ],
  },
};

export const VOWELS_PROMPT = 'Balsės – į raudoną, priebalsės – į mėlyną.';
const WORD_PROMPT = 'Perskaityk žodį. Balsės – į raudoną, priebalsės – į mėlyną.';
const EXPLAIN = 'Puiku! Balsės raudonos, priebalsės mėlynos.';
const BIN_V = 'Balsės.';
const BIN_C = 'Priebalsės.';

export const vowels: Generator = {
  id: ID,
  skillId: 'vowels',
  title: 'Balsės ir priebalsės',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    let letters: string[];
    let read: string | undefined;
    if (p.letters) {
      const { v, c, n, upper } = p.letters;
      const nv = rng.int(Math.max(1, n / 2 - 1), n / 2 + 1);
      letters = rng
        .shuffle([...rng.sample(v, nv), ...rng.sample(c, n - nv)])
        .map((l) => (upper ? l.toLocaleUpperCase('lt') : l));
    } else {
      read = rng.pick(p.words!);
      letters = rng.shuffle(read.split(''));
    }
    const items = letters.map((l, i) => ({
      id: `l${i}`,
      item: { kind: 'letter', value: l } as Item,
    }));
    const placement: Record<string, string> = {};
    for (const [i, l] of letters.entries()) {
      placement[`l${i}`] = isVowel(l) ? 'v' : 'c';
    }
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(read ? WORD_PROMPT : VOWELS_PROMPT),
      variety: read ?? letters.toSorted().join(''),
      visual: { kind: 'scatter', items, ...(read ? { read } : {}) },
      interaction: {
        kind: 'sortToBins',
        bins: [
          { id: 'v', label: speak(BIN_V), item: { kind: 'shape', shape: 'circle', color: 'red' } },
          { id: 'c', label: speak(BIN_C), item: { kind: 'shape', shape: 'circle', color: 'blue' } },
        ],
      },
      solution: { kind: 'sortToBins', placement },
      explain: speak(EXPLAIN),
    };
  },
  phrases() {
    return [VOWELS_PROMPT, WORD_PROMPT, EXPLAIN, BIN_V, BIN_C];
  },
};
