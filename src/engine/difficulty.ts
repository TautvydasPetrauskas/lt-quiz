import type { Level } from './types';

/**
 * Adaptyvus sunkumas kiekvienam įgūdžiui atskirai — **lygis keičiasi tik sesijos pabaigoje**
 * (founderis 2026-11-29: „tik pradėjau ir iškart aukščiausias? lygiai turi kilti, kai visą praeini“).
 * Visa sesija sprendžiama tame pačiame lygyje; pabaigoje kiekvienam sesijos įgūdžiui:
 *  - ≥ 75 % teisingai iš PIRMO karto (pvz. 6 iš 8) → lygis +1 („Kitas lygis!“)
 *  - ≤ 40 % (pvz. 3 iš 8) → lygis −1 (tyliai, vaikui nerodoma)
 *  - įgūdis sesijoje tik 2 kartus: abu teisingai → +1, abu ne → −1; vienas kartas — nekeičiama.
 * Anksčiau (2026-11-28) lygis kilo sesijos viduryje „greitu startu“ per 2 lygius — kortelėse, kur visa sesija
 * vieno įgūdžio, per 4 užduotis pasiekdavo L5.
 * Nėra „fail“ būsenos — žemyn einama tyliai.
 */
export type SkillState = {
  level: Level;
  streakCorrect: number;
  streakWrong: number;
  totalAttempts: number;
  totalCorrectFirstTry: number;
  lastPlayedAt?: string;
};

export const UP_RATIO = 0.75;
export const DOWN_RATIO = 0.4;
export const MIN_LEVEL: Level = 1;
export const MAX_LEVEL: Level = 5;

export function initialSkillState(level: Level = 1): SkillState {
  return { level, streakCorrect: 0, streakWrong: 0, totalAttempts: 0, totalCorrectFirstTry: 0 };
}

/** Vienas bandymas — tik statistika (lygis sesijos metu nekinta). `firstTry` — teisingai iš pirmo karto. */
export function updateSkill(s: SkillState, firstTry: boolean, now = new Date()): SkillState {
  return {
    ...s,
    totalAttempts: s.totalAttempts + 1,
    totalCorrectFirstTry: s.totalCorrectFirstTry + (firstTry ? 1 : 0),
    streakCorrect: firstTry ? s.streakCorrect + 1 : 0,
    streakWrong: firstTry ? 0 : s.streakWrong + 1,
    lastPlayedAt: now.toISOString(),
  };
}

/** Kiek keičiasi lygis po sesijos: `n` — kiek šio įgūdžio užduočių buvo, `firstTry` — kiek iš pirmo karto. */
export function sessionLevelChange(n: number, firstTry: number): -1 | 0 | 1 {
  if (n < 2) {
    return 0;
  }
  if (n === 2) {
    return firstTry === 2 ? 1 : firstTry === 0 ? -1 : 0;
  }
  const ratio = firstTry / n;
  return ratio >= UP_RATIO ? 1 : ratio <= DOWN_RATIO ? -1 : 0;
}

export function applyLevelChange(
  s: SkillState,
  change: -1 | 0 | 1,
  maxLevel: Level = MAX_LEVEL,
): SkillState {
  const level = Math.max(MIN_LEVEL, Math.min(maxLevel, s.level + change)) as Level;
  return { ...s, level, streakCorrect: 0, streakWrong: 0 };
}
