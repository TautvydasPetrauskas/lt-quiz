import { browserStore, type KeyValueStore, memoryStore } from '@/engine/progress';

/** Vienintelė saugykla app'e: localStorage (Safari private mode → veikia be išsaugojimo). */
export const store: KeyValueStore = typeof window === 'undefined' ? memoryStore() : browserStore();

// ─── Tėvų nustatymai (atskirai nuo vaiko progreso) ───────────────────────────

export const SESSION_LENGTHS = [5, 8, 12] as const;
export type SessionLength = (typeof SESSION_LENGTHS)[number];

/**
 * Kas po teisingo atsakymo: pereiti automatiškai po N sekundžių arba laukti mygtuko ▶
 * (founderis 2026-11-29: sujungtas paveikslėlis „labai trumpam pasirodo“). Numatyta — automatiškai po 2 s.
 */
export const ADVANCE_OPTIONS = [1, 2, 3, 'button'] as const;
export type Advance = (typeof ADVANCE_OPTIONS)[number];

export type SettingsV1 = {
  v: 1;
  sessionLength: SessionLength;
  sfx: boolean;
  voice: boolean;
  advance: Advance;
};

const SETTINGS_KEY = 'uzduoteles:settings';

export const defaultSettings = (): SettingsV1 => ({
  v: 1,
  sessionLength: 8,
  sfx: true,
  voice: true,
  advance: 2,
});

export function loadSettings(): SettingsV1 {
  try {
    const raw = store.get(SETTINGS_KEY);
    const data: unknown = raw ? JSON.parse(raw) : null;
    if (data && typeof data === 'object' && 'v' in data && data.v === 1) {
      return { ...defaultSettings(), ...(data as Partial<SettingsV1>) };
    }
  } catch {
    /* sugadinti duomenys → numatytieji */
  }

  return defaultSettings();
}

export function saveSettings(s: SettingsV1) {
  store.set(SETTINGS_KEY, JSON.stringify(s));
}
