import type { Generator } from '../types';
import { arith100 } from './arith-100';
import { addition, subtraction } from './arithmetic';
import { bodyParts } from './body-parts';
import { buildSentence } from './build-sentence';
import { chart } from './chart';
import { clockGen } from './clock';
import { compare100 } from './compare-100';
import { compareGroups } from './compare-groups';
import { compareNumbers } from './compare-numbers';
import { connectDots } from './connect-dots';
import { copyGrid } from './copy-grid';
import { countObjects } from './count-objects';
import { daytime } from './daytime';
import { feelings } from './feelings';
import { findName } from './find-name';
import { findNumber } from './find-number';
import { healthy } from './healthy';
import { hundredChart } from './hundred-chart';
import { jobs } from './jobs';
import { layers } from './layers';
import { letterMaze } from './letter-maze';
import {
  buildWord,
  findLetter,
  findSyllable,
  firstLetter,
  missingLetter,
  readWord,
} from './letters';
import { listen } from './listen';
import { matchSame, oddOneOut } from './logic';
import { makeCount } from './make-count';
import { sinkFloat } from './materials';
import { mirror } from './mirror';
import { missingInSet } from './missing-in-set';
import { numberNeighbors } from './neighbors';
import { numberBonds } from './number-bonds';
import { numberLineHop } from './number-line-hop';
import { numberMaze } from './number-maze';
import { numberPairs } from './number-pairs';
import { opposites } from './opposites';
import { ordinalPosition } from './ordinal-position';
import { overlayCards } from './overlay';
import { patternError } from './pattern-error';
import { patterns } from './patterns';
import { payTwice } from './pay-twice';
import { placeItem } from './place-item';
import { linePlace } from './place-value';
import { problem100 } from './problem-100';
import { readCount } from './read-count';
import { readSentence } from './read-sentence';
import { readStory } from './read-story';
import { shop, shopAfford } from './real-life';
import { riddles } from './riddles';
import { robotPath } from './robot';
import { sentenceEnd } from './sentence-end';
import { sequenceOrder } from './sequence-order';
import { findShapes, sortByCategory, sortByColor, sortByShape } from './shapes';
import { shadowMatch, sizeOrder } from './sizes';
import { skipCount } from './skip-count';
import { snowmanRule } from './snowmen';
import { solids } from './solids';
import { tangram } from './tangram';
import { time24 } from './time-24';
import { vowels } from './vowels';
import { wasteSort } from './waste';
import { weekdays } from './weekdays';
import { whatMissing } from './what-missing';
import { tapResult, wordProblems } from './word-problems';
import {
  animalBaby,
  animalHome,
  animalName,
  birdName,
  waterName,
  bugName,
  animalWinter,
  living,
  seasons,
  transport,
  treeName,
} from './world';

/**
 * Registras. Naujas generatorius = naujas failas + eilutė čia + įgūdis content/catalog.ts.
 * Testai automatiškai patikrina visus registruotus generatorius (tests/generators.test.ts).
 */
export const GENERATORS: Generator[] = [
  countObjects,
  makeCount,
  findNumber,
  numberMaze,
  compareGroups,
  compareNumbers,
  numberNeighbors,
  missingInSet,
  ordinalPosition,
  numberLineHop,
  clockGen,
  connectDots,
  addition,
  subtraction,
  numberBonds,
  numberPairs,
  wordProblems,
  tapResult,
  shop,
  shopAfford,
  sequenceOrder,
  weekdays,
  patterns,
  patternError,
  findShapes,
  sortByColor,
  sortByShape,
  sortByCategory,
  matchSame,
  oddOneOut,
  shadowMatch,
  whatMissing,
  placeItem,
  // founderis 2026-12-20 išsirinko iš pratybų kandidatų
  layers,
  overlayCards,
  snowmanRule,
  copyGrid,
  // priešmokyklinio programa, Mat. B2–B3 (20 dok. #1)
  robotPath,
  // Sveikata A2 — jausmai (20 dok. #2)
  feelings,
  // Kalbinis A6 — priešingybės (20 dok. #3)
  opposites,
  // Gamtamokslinis A3 — skęsta, plūduriuoja, magnetas (20 dok. #4)
  sinkFloat,
  // Gamtamokslinis C3 — atliekų rūšiavimas (20 dok. #5)
  wasteSort,
  // Mat. C1 — kubas ir rutulys (20 dok. #6)
  solids,
  // Visuom. B4 — profesijos (20 dok. #7)
  jobs,
  // Gamt. A1 + Visuom. C2 — paros dalys (20 dok. #8)
  daytime,
  // Kalbinis B5 — mįslės (20 dok. #9)
  riddles,
  // Mat. B4 — duomenys, paveikslėlių diagrama (20 dok. #10)
  chart,
  // Pažinimas C1.3, Sveikata B3 — sveikas maistas, rankų plovimas (20 dok. #11)
  healthy,
  // Kalbinis A3 — klausyk ir atsakyk (20 dok. #12)
  listen,
  // pasaulio pažinimas (founderis 2026-12-20; 19-pasaulis-programa.md)
  bodyParts,
  animalName,
  birdName,
  waterName,
  bugName,
  animalHome,
  animalWinter,
  animalBaby,
  treeName,
  transport,
  living,
  seasons,
  mirror,
  tangram,
  sizeOrder,
  findLetter,
  letterMaze,
  missingLetter,
  firstLetter,
  findSyllable,
  readWord,
  buildWord,
  readSentence,
  readStory,
  hundredChart,
  sentenceEnd,
  arith100,
  payTwice,
  findName,
  time24,
  compare100,
  buildSentence,
  problem100,
  vowels,
  skipCount,
  readCount,
  // 1 klasė — „Iš ko sudėtas skaičius?“ (2026-12-18)
  linePlace,
];

const byId = new Map(GENERATORS.map((g) => [g.id, g]));

export function getGenerator(id: string): Generator {
  const g = byId.get(id);
  if (!g) {
    throw new Error(`Nežinomas generatorius: ${id}`);
  }
  return g;
}

export function generatorsForSkill(skillId: string): Generator[] {
  return GENERATORS.filter((g) => g.skillId === skillId);
}
