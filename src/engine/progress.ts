import {
  applyLevelChange,
  initialSkillState,
  sessionLevelChange,
  type SkillState,
  stumbled,
  updateSkill,
} from './difficulty';

/**
 * Progresas v1 — tik įrenginyje (localStorage). Jokie duomenys neišeina iš įrenginio.
 * Struktūra versijuota (`v`), kad vėliau migruotume į serverį (tėvo paskyra) be duomenų praradimo.
 *
 * Storage abstrahuotas — testuose naudojamas memory, naršyklėje localStorage, vėliau — API.
 */
export type ProgressV1 = {
  v: 1;
  profileName?: string; // tik vardas/slapyvardis ekrane, ne asmens duomenys
  skills: Record<string, SkillState>;
  stars: number; // surinktos žvaigždutės (motyvacija, ne valiuta)
  sessionsCompleted: number;
  createdAt: string;
  /** Kiek kartų išspręstas kiekvienas užduoties tipas (generatorId) — sesija pirmiausia duoda mažiausiai matytus. */
  played?: Record<string, number>;
  /**
   * Kiekvieno užduoties tipo bandymai, iš pirmo karto ir kada žaista — 🔁 Kartojimui (Codex auditas 2026-12-15:
   * įgūdžio data ir klaidos bendros — „Sudėk žodį“ atnaujindavo ir „Perskaityk“). Seni duomenys — be jo.
   */
  types?: Record<string, TypeStats>;
};

export type TypeStats = { attempts: number; firstTry: number; lastPlayedAt: string };

export interface KeyValueStore {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

export const memoryStore = (): KeyValueStore => {
  const m = new Map<string, string>();
  return {
    get: (k) => m.get(k) ?? null,
    set: (k, v) => void m.set(k, v),
    remove: (k) => void m.delete(k),
  };
};

/** Naršyklėje. Apsaugota nuo Safari private mode / išjungtos saugyklos — tada veikia be išsaugojimo. */
export const browserStore = (): KeyValueStore => {
  const safe = <T>(fn: () => T, fallback: T): T => {
    try {
      return fn();
    } catch {
      return fallback;
    }
  };
  return {
    get: (k) => safe(() => window.localStorage.getItem(k), null),
    set: (k, v) => safe(() => window.localStorage.setItem(k, v), undefined),
    remove: (k) => safe(() => window.localStorage.removeItem(k), undefined),
  };
};

const KEY = 'uzduoteles:progress';

export function emptyProgress(now = new Date()): ProgressV1 {
  return { v: 1, skills: {}, stars: 0, sessionsCompleted: 0, createdAt: now.toISOString() };
}

export function loadProgress(store: KeyValueStore): ProgressV1 {
  const raw = store.get(KEY);
  if (!raw) {
    return emptyProgress();
  }
  try {
    const data = JSON.parse(raw) as ProgressV1;
    return data?.v === 1 ? data : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(store: KeyValueStore, p: ProgressV1): void {
  store.set(KEY, JSON.stringify(p));
}

export function recordAttempt(
  p: ProgressV1,
  skillId: string,
  firstTry: boolean,
  generatorId?: string,
  now = new Date(),
): ProgressV1 {
  const prev = p.skills[skillId] ?? initialSkillState();
  const played = generatorId
    ? { ...p.played, [generatorId]: (p.played?.[generatorId] ?? 0) + 1 }
    : p.played;
  const t = generatorId ? p.types?.[generatorId] : undefined;
  const types = generatorId
    ? {
        ...p.types,
        [generatorId]: {
          attempts: (t?.attempts ?? 0) + 1,
          firstTry: (t?.firstTry ?? 0) + (firstTry ? 1 : 0),
          lastPlayedAt: now.toISOString(),
        },
      }
    : p.types;
  return {
    ...p,
    ...(played ? { played } : {}),
    ...(types ? { types } : {}),
    skills: { ...p.skills, [skillId]: updateSkill(prev, firstTry) },
    stars: p.stars + (firstTry ? 1 : 0),
  };
}

/** Vienos sesijos užduoties rezultatas (lygiui pabaigoje). */
export type SessionResult = { skillId: string; firstTry: boolean };

/**
 * Sesijos pabaiga: kiekvienam sesijos įgūdžiui pritaikomas lygio pokytis (`sessionLevelChange`).
 * Grąžina naują progresą ir įgūdžius, kurių lygis pakilo („Kitas lygis!“).
 */
export function recordSessionDone(
  p: ProgressV1,
  results: readonly SessionResult[] = [],
): { progress: ProgressV1; leveledUp: string[] } {
  const skills = { ...p.skills };
  const leveledUp: string[] = [];
  for (const skillId of new Set(results.map((r) => r.skillId))) {
    const mine = results.filter((r) => r.skillId === skillId);
    const change = sessionLevelChange(
      mine.length,
      mine.filter((r) => r.firstTry).length,
      stumbled(mine.map((r) => r.firstTry)),
    );
    const prev = skills[skillId] ?? initialSkillState();
    const next = applyLevelChange(prev, change);
    if (next.level > prev.level) {
      leveledUp.push(skillId);
    }
    skills[skillId] = next;
  }

  return {
    progress: { ...p, skills, sessionsCompleted: p.sessionsCompleted + 1 },
    leveledUp,
  };
}

export function resetProgress(store: KeyValueStore): void {
  store.remove(KEY);
}
