import type { Level } from './types';

/**
 * Paprastas adaptyvus sunkumas kiekvienam įgūdžiui atskirai.
 *  - 2 teisingi iš eilės iš PIRMO bandymo → lygis aukštyn
 *  - „greitas startas“: kol įgūdis naujas (< 6 bandymų) ir be klaidų — kyla per 2 lygius iškart
 *    (playtest 2026-11-28: sesijoje vienam įgūdžiui tenka tik 2–3 užduotys, tad iki L5 reikėdavo
 *    4–5 sesijų ir vaikas matė tik per lengvas L1 užduotis — docs/product/05-task-expansion.md A1)
 *  - 2 klaidos iš eilės → lygis žemyn (vienu)
 * Tikslas: vaikas sprendžia ~75–85 % teisingai (pakankamai iššūkio, bet nenusivilia).
 * Nėra „fail“ būsenos — žemyn einama tyliai, vaikui nerodoma.
 */
export type SkillState = {
  level: Level;
  streakCorrect: number;
  streakWrong: number;
  totalAttempts: number;
  totalCorrectFirstTry: number;
  lastPlayedAt?: string;
};

export const UP_AFTER = 2;
/** Greitas startas galioja, kol įgūdis turi mažiau bandymų nei tiek ir visi — teisingi. */
export const FAST_START_ATTEMPTS = 6;
export const FAST_START_STEP = 2;
export const DOWN_AFTER = 2;
export const MIN_LEVEL: Level = 1;
export const MAX_LEVEL: Level = 5;

export function initialSkillState(level: Level = 1): SkillState {
  return { level, streakCorrect: 0, streakWrong: 0, totalAttempts: 0, totalCorrectFirstTry: 0 };
}

/** `firstTry` — ar teisingai iš pirmo karto (bandymai po klaidos lygiui įtakos neturi). */
export function updateSkill(
  s: SkillState,
  firstTry: boolean,
  maxLevel: Level = MAX_LEVEL,
  now = new Date(),
): SkillState {
  const next: SkillState = {
    ...s,
    totalAttempts: s.totalAttempts + 1,
    totalCorrectFirstTry: s.totalCorrectFirstTry + (firstTry ? 1 : 0),
    lastPlayedAt: now.toISOString(),
  };
  if (firstTry) {
    next.streakCorrect = s.streakCorrect + 1;
    next.streakWrong = 0;
    if (next.streakCorrect >= UP_AFTER && s.level < maxLevel) {
      const fastStart =
        s.totalAttempts < FAST_START_ATTEMPTS && s.totalCorrectFirstTry === s.totalAttempts;
      next.level = Math.min(maxLevel, s.level + (fastStart ? FAST_START_STEP : 1)) as Level;
      next.streakCorrect = 0;
    }
  } else {
    next.streakWrong = s.streakWrong + 1;
    next.streakCorrect = 0;
    if (next.streakWrong >= DOWN_AFTER && s.level > MIN_LEVEL) {
      next.level = (s.level - 1) as Level;
      next.streakWrong = 0;
    }
  }
  return next;
}
