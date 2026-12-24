'use client';

import { useSyncExternalStore } from 'react';

import { initialSkillState } from '@/engine/difficulty';
import {
  emptyProgress,
  loadProgress,
  type ProgressV1,
  recordAttempt,
  recordSessionDone,
  resetProgress,
  saveProgress,
  type SessionResult,
} from '@/engine/progress';
import type { Level } from '@/engine/types';
import { audio } from '@/lib/audio';
import { defaultSettings, loadSettings, saveSettings, type SettingsV1, store } from '@/lib/storage';

/**
 * Vaiko progresas + tėvų nustatymai — vienas klientinis store'as (localStorage).
 * Visa logika — engine/progress.ts; čia tik laikymas, išsaugojimas ir React prenumerata.
 */
type State = { progress: ProgressV1; settings: SettingsV1; loaded: boolean };

const SERVER_STATE: State = {
  progress: emptyProgress(),
  settings: defaultSettings(),
  loaded: false,
};

let state: State = SERVER_STATE;
const listeners = new Set<() => void>();

function ensureLoaded() {
  if (!state.loaded && typeof window !== 'undefined') {
    state = { progress: loadProgress(store), settings: loadSettings(), loaded: true };
    audio.setSettings({ voice: state.settings.voice, sfx: state.settings.sfx });
  }
}

function set(next: Partial<State>) {
  state = { ...state, ...next };
  saveProgress(store, state.progress);
  saveSettings(state.settings);
  audio.setSettings({ voice: state.settings.voice, sfx: state.settings.sfx });
  for (const l of listeners) {
    l();
  }
}

function subscribe(l: () => void) {
  listeners.add(l);

  return () => listeners.delete(l);
}

function getSnapshot() {
  ensureLoaded();

  return state;
}

/** `loaded === false` per SSR / pirmą render'į — tada rodom neutralią būseną (pvz. be žvaigždučių skaičiaus). */
export function useAppState(): State {
  return useSyncExternalStore(subscribe, getSnapshot, () => SERVER_STATE);
}

/** Dabartinė būsena ne React kode (pvz. sesijos eigoje). */
export const getAppState = getSnapshot;

export const actions = {
  recordAttempt(skillId: string, firstTry: boolean, generatorId?: string, hinted = false) {
    ensureLoaded();
    set({
      progress: recordAttempt(state.progress, skillId, firstTry, generatorId, new Date(), hinted),
    });
  },
  /** Sesijos pabaiga: lygiai keičiami čia (ne per sesiją). Grąžina įgūdžius, kurių lygis pakilo. */
  recordSessionDone(results: readonly SessionResult[]): string[] {
    ensureLoaded();
    const { progress, leveledUp } = recordSessionDone(state.progress, results);
    set({ progress });
    return leveledUp;
  },
  /** Tėvų zona: rankinis lygio keitimas. */
  setSkillLevel(skillId: string, level: Level) {
    ensureLoaded();
    const prev = state.progress.skills[skillId] ?? initialSkillState();
    set({
      progress: {
        ...state.progress,
        skills: {
          ...state.progress.skills,
          [skillId]: { ...prev, level, streakCorrect: 0, streakWrong: 0 },
        },
      },
    });
  },
  /** Tėvų zona: visiems įgūdžiams vienu paspaudimu (pvz. vaikui, kuriam L1 per lengva). */
  setAllLevels(skillIds: readonly string[], level: Level) {
    ensureLoaded();
    const skills = { ...state.progress.skills };
    for (const id of skillIds) {
      const prev = skills[id] ?? initialSkillState();
      skills[id] = { ...prev, level, streakCorrect: 0, streakWrong: 0 };
    }
    set({ progress: { ...state.progress, skills } });
  },
  /** Vaiko kampo 🔊/🔇: įjungia / išjungia VISĄ garsą (balsą ir efektus) — founderio sprendimas 2026-11-28. */
  setSound(on: boolean) {
    ensureLoaded();
    set({ settings: { ...state.settings, voice: on, sfx: on } });
  },
  /** 🔁 „kartoti“, kai garsas išjungtas: įjungiam, kitaip vaikas (neskaitantis) liktų be užduoties. */
  ensureSoundOn() {
    ensureLoaded();
    if (!state.settings.voice) {
      set({ settings: { ...state.settings, voice: true, sfx: true } });
    }
  },
  updateSettings(patch: Partial<Omit<SettingsV1, 'v'>>) {
    ensureLoaded();
    set({ settings: { ...state.settings, ...patch } });
  },
  resetProgress() {
    resetProgress(store);
    set({ progress: emptyProgress() });
  },
};
