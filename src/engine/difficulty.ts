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
 *
 * **Mišrios sesijos kaupia** (auditas 2026-12-15, `13-uzduoteliu-auditas.md`): „Visko po truputį“, temose su
 * keliais įgūdžiais ir 🔁 Kartojime įgūdis gauna tik 1–3 užduotis — „≥ 75 %“ iš tiek per daug atsitiktinis
 * (23 iš 100 pirmų „Visko po truputį“ sesijų kiekvienas įgūdis buvo po kartą — net 8 iš 8 nekeisdavo nieko).
 * Todėl sesijoje su keliais įgūdžiais rezultatai kaupiami `pooled` (to paties lygio, paskutiniai `POOL_MAX`) per
 * kelias sesijas, o lygis sprendžiamas, kai jų ≥ `POOL_MIN` (žr. `pooledLevelChange`). Sesija, kur VISOS
 * užduotys vieno įgūdžio (atskiro tipo kortelė, „Kiek bus?“) — kaip anksčiau, iš tos sesijos.
 *
 * **Greitesnis kritimas** (founderis 2026-12-14: „iki 10 gerai, o paskui staiga sunku“): jei per sesiją to paties
 * įgūdžio 2 užduotys IŠ EILĖS ne iš pirmo karto (`stumbled`) — likusios šios sesijos užduotys vienu lygiu
 * lengvesnės, o pabaigoje lygis −1, nebent visa sesija vis tiek ≥ 75 % (tada lieka). Aukštyn per sesiją — niekada.
 */
export type SkillState = {
  level: Level;
  streakCorrect: number;
  streakWrong: number;
  totalAttempts: number;
  totalCorrectFirstTry: number;
  lastPlayedAt?: string;
  /**
   * Mišrių sesijų rezultatai (iš pirmo karto?), dar nepakeitę lygio. Galioja tik tam `level` — pasikeitus lygiui
   * (taip pat tėvų zonoje) ignoruojami. Seni išsaugoti duomenys — be jo (= tuščia).
   */
  pooled?: { level: Level; firstTries: boolean[] };
};

export const UP_RATIO = 0.75;
export const DOWN_RATIO = 0.4;
/**
 * Kiek sukauptų mišrių sesijų bandymų reikia sprendimui — 6: tiek pat, kiek „≥ 75 %“ reikalauja 8 užduočių
 * sesijoje iš pirmo karto, ir mažiausias skaičius, kai tos pačios ribos dar prasmingos (aukštyn 5 iš 6, žemyn
 * ≤ 2 iš 6). Spėliojant iš 3 variantų 5+ iš 6 pasitaiko ~2 % (iš 2 — vis dar ~23 %, todėl ne mažiau).
 * „Visko po truputį“ įgūdis gauna ~1 užduotį per sesiją → sprendžiama maždaug kas 4–6 sesijas, temoje
 * „Sudėtis ir atimtis“ (po 1–2) — kas 3–4.
 */
export const POOL_MIN = 6;
/** Kaupiama ne daugiau kaip tiek paskutinių (kaip viena pilna sesija) — senesni nebesvarbūs. */
export const POOL_MAX = 8;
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

/** Ar šio įgūdžio rezultatuose (sesijos tvarka) yra 2 iš eilės ne iš pirmo karto. */
export function stumbled(firstTries: readonly boolean[]): boolean {
  return firstTries.some((ok, i) => i > 0 && !ok && !firstTries[i - 1]);
}

/** Lygis likusiai sesijai: suklupus — vienu žemiau (ne žemiau 1). */
export function sessionLevel(level: Level, firstTries: readonly boolean[]): Level {
  return stumbled(firstTries) ? (Math.max(MIN_LEVEL, level - 1) as Level) : level;
}

/**
 * Kiek keičiasi lygis po sesijos: `n` — kiek šio įgūdžio užduočių buvo, `firstTry` — kiek iš pirmo karto,
 * `didStumble` — ar buvo 2 klaidingos iš eilės (`stumbled`).
 */
export function sessionLevelChange(n: number, firstTry: number, didStumble = false): -1 | 0 | 1 {
  if (didStumble) {
    return n > 0 && firstTry / n >= UP_RATIO ? 0 : -1;
  }
  if (n < 2) {
    return 0;
  }
  if (n === 2) {
    return firstTry === 2 ? 1 : firstTry === 0 ? -1 : 0;
  }
  const ratio = firstTry / n;
  return ratio >= UP_RATIO ? 1 : ratio <= DOWN_RATIO ? -1 : 0;
}

/**
 * Mišri sesija: prie to paties lygio sukauptų rezultatų prideda šios sesijos ir sprendžia, kai jų ≥ `POOL_MIN`.
 * Grąžina pokytį ir ką kaupti toliau (`undefined` — lygis pasikeitė, kaupiama iš naujo).
 * Suklupus (2 klaidos iš eilės, `stumbled`) — kaip vieno įgūdžio sesijoje: −1 iškart, nebent sesija ≥ 75 %.
 */
export function pooledLevelChange(
  s: SkillState,
  firstTries: readonly boolean[],
): { change: -1 | 0 | 1; pooled?: { level: Level; firstTries: boolean[] } } {
  const ok = firstTries.filter(Boolean).length;
  if (stumbled(firstTries) && sessionLevelChange(firstTries.length, ok, true) === -1) {
    return { change: -1 };
  }
  const prev = s.pooled;
  const carried =
    prev && prev.level === s.level && Array.isArray(prev.firstTries) ? prev.firstTries : [];
  const all = [...carried, ...firstTries].slice(-POOL_MAX);
  const change =
    all.length >= POOL_MIN ? sessionLevelChange(all.length, all.filter(Boolean).length) : 0;

  return change === 0 ? { change, pooled: { level: s.level, firstTries: all } } : { change };
}

export function applyLevelChange(
  s: SkillState,
  change: -1 | 0 | 1,
  maxLevel: Level = MAX_LEVEL,
): SkillState {
  const level = Math.max(MIN_LEVEL, Math.min(maxLevel, s.level + change)) as Level;
  return { ...s, level, streakCorrect: 0, streakWrong: 0 };
}
