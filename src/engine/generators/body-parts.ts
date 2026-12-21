import { type BodyPart, PART_USES, PART_WORDS } from '@/content/body';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';

/**
 * „Kūno dalys“ (pasaulio pažinimas; founderis 2026-12-20: „reikia kūno dalių 5 metų vaikui čia lengva“).
 * Didelė vaiko figūra, balsas: „Paspausk nosį.“ Porinės dalys — tinka bet kuri (abi ausys).
 *
 *  L1 akis, nosis, burna, ausis, plaukai, ranka, koja, pilvas
 *  L2 tik naujos: galva, kaklas, delnas, pėda, kelis, alkūnė, skruostas, petys
 *     (founderis 2026-12-21: „antram lvl daug kartojasi“ — anksčiau L2 = L1 + 4)
 *  L3 smulkios: kakta, krūtinė, pirštai, šlaunis, blauzda + petys, alkūnė, kelis
 *  L4 kam reikalinga: „Kuo girdime?“, „Kur sulinksta koja?“, „Kur plaka širdis?“ (22 klausimai)
 *  L5 pakaitomis: smulkios dalys ir sunkieji „kam reikalinga“
 */
const ID = 'body-parts';
type Mode = { parts: BodyPart[]; uses: number; hardUses?: boolean };
const L1: BodyPart[] = ['akis', 'nosis', 'burna', 'ausis', 'plaukai', 'ranka', 'koja', 'pilvas'];
const L3: BodyPart[] = [
  'kakta',
  'krūtinė',
  'pirštai',
  'šlaunis',
  'blauzda',
  'petys',
  'alkūnė',
  'kelis',
];
const LEVELS: Record<Level, Mode> = {
  1: { parts: L1, uses: 0 },
  2: {
    parts: ['galva', 'kaklas', 'delnas', 'pėda', 'kelis', 'alkūnė', 'skruostas', 'petys'],
    uses: 0,
  },
  3: { parts: L3, uses: 0 },
  4: { parts: [], uses: 1 },
  5: { parts: L3, uses: 0.5, hardUses: true },
};
/** ★★★★★ — klausimai ne apie pirmo lygio dalis (ne „Kuo girdime?“). */
const HARD_USES = PART_USES.filter((u) => !L1.includes(u.part));

const tapText = (p: BodyPart) => `Paspausk ${PART_WORDS[p].acc}.`;
const hereText = (p: BodyPart) => `${capitalize(PART_WORDS[p].nom)}!`;

export const bodyParts: Generator = {
  id: ID,
  skillId: 'body',
  title: 'Kūno dalys',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const useQ = p.parts.length === 0 || rng.next() < p.uses;
    const q = useQ ? rng.pick(p.hardUses ? HARD_USES : PART_USES) : null;
    const part: BodyPart = q ? q.part : rng.pick(p.parts);
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(q ? q.ask : tapText(part)),
      visual: { kind: 'none' },
      interaction: { kind: 'tapPart', figure: 'kid' },
      solution: { kind: 'tapPart', part },
      explain: speak(hereText(part)),
      variety: q ? q.ask : part,
    };
  },
  phrases() {
    const all = Object.keys(PART_WORDS) as BodyPart[];
    return [...all.map(tapText), ...all.map(hereText), ...PART_USES.map((u) => u.ask)];
  },
};
