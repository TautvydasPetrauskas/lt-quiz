import type { Generator } from '../types';
import { addition, subtraction } from './arithmetic';
import { compareGroups } from './compare-groups';
import { compareNumbers } from './compare-numbers';
import { countObjects } from './count-objects';
import { findNumber } from './find-number';
import { matchSame, oddOneOut } from './logic';
import { missingInSet } from './missing-in-set';
import { numberNeighbors } from './neighbors';
import { numberBonds } from './number-bonds';
import { patterns } from './patterns';
import { findShapes, sortByCategory, sortByColor, sortByShape } from './shapes';

/**
 * Registras. Naujas generatorius = naujas failas + eilutė čia + įgūdis content/catalog.ts.
 * Testai automatiškai patikrina visus registruotus generatorius (tests/generators.test.ts).
 */
export const GENERATORS: Generator[] = [
  countObjects,
  findNumber,
  compareGroups,
  compareNumbers,
  numberNeighbors,
  missingInSet,
  addition,
  subtraction,
  numberBonds,
  patterns,
  findShapes,
  sortByColor,
  sortByShape,
  sortByCategory,
  matchSame,
  oddOneOut,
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
