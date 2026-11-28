import { browserStore, type KeyValueStore, memoryStore } from '@/engine/progress';

/** Vienintelė saugykla app'e: localStorage (Safari private mode → veikia be išsaugojimo). */
export const store: KeyValueStore = typeof window === 'undefined' ? memoryStore() : browserStore();

// ─── Tėvų nustatymai (atskirai nuo vaiko progreso) ───────────────────────────

export const SESSION_LENGTHS = [5, 8, 12] as const;
export type SessionLength = (typeof SESSION_LENGTHS)[number];

export type SettingsV1 = { v: 1; sessionLength: SessionLength; sfx: boolean; voice: boolean };

const SETTINGS_KEY = 'uzduoteles:settings';

export const defaultSettings = (): SettingsV1 => ({
  v: 1,
  sessionLength: 8,
  sfx: true,
  voice: true,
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
