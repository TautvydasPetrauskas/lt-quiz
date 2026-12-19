'use client';

import { useSyncExternalStore } from 'react';

import { dayKey, type Goal } from '@/engine/goals';
import { deleteGoal, loadGoals, persistStorage, putGoal } from '@/lib/goalsDb';

/**
 * Tikslų store'as: atmintyje + IndexedDB (rašoma po kiekvieno pakeitimo, po vieną įrašą).
 * UI atnaujinamas iškart, neatsižvelgiant į IndexedDB greitį.
 */
/** `saveFailed` — paskutinis įrašymas nepavyko (lipdukai tik atmintyje) — rodoma tėvams. */
type State = { goals: Goal[]; loaded: boolean; saveFailed: boolean };

const SERVER: State = { goals: [], loaded: false, saveFailed: false };
let state: State = SERVER;
let loading = false;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) {
    l();
  }
}

/**
 * Keli skirtukai (tėvai viename, vaikas kitame): po įrašymo kiti skirtukai perkrauna iš IndexedDB, kad senas
 * vaizdas neperrašytų naujesnio lipduko (auditas 2026-12-19: liko tik paskutinis įrašas). Taip pat perkraunama
 * grįžus į skirtuką.
 */
const channel =
  typeof window !== 'undefined' && 'BroadcastChannel' in window
    ? new BroadcastChannel('uzduoteles-goals')
    : null;

function reload() {
  // įrašymas nepavyko → lipdukai tik atmintyje; perkrovus iš saugyklos jie dingtų
  if (state.saveFailed) {
    return;
  }
  void loadGoals().then((goals) => {
    state = { ...state, goals, loaded: true };
    emit();
  });
}

function ensureLoaded() {
  if (loading || typeof window === 'undefined') {
    return;
  }
  loading = true;
  channel?.addEventListener('message', reload);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      reload();
    }
  });
  void loadGoals().then((goals) => {
    // jei kol krovėsi kažkas jau pakeista — nepamesti
    const known = new Set(state.goals.map((g) => g.id));
    state = {
      ...state,
      goals: [...state.goals, ...goals.filter((g) => !known.has(g.id))],
      loaded: true,
    };
    emit();
  });
}

export function useGoals(): State {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      ensureLoaded();
      return () => listeners.delete(l);
    },
    () => state,
    () => SERVER,
  );
}

export const goalActions = {
  save(goal: Goal) {
    const exists = state.goals.some((g) => g.id === goal.id);
    state = {
      ...state,
      goals: exists
        ? state.goals.map((g) => (g.id === goal.id ? goal : g))
        : [...state.goals, goal],
    };
    emit();
    if (!exists) {
      void persistStorage();
    }
    void putGoal(goal).then((ok) => {
      if (ok) {
        channel?.postMessage('changed');
      }
      if (ok !== !state.saveFailed) {
        state = { ...state, saveFailed: !ok };
        emit();
      }
    });
  },
  remove(id: string) {
    state = { ...state, goals: state.goals.filter((g) => g.id !== id) };
    emit();
    void deleteGoal(id).then(() => channel?.postMessage('changed'));
  },
};

/** „Šiandien“ — vietinė data. Funkcija (ne konstanta), kad po vidurnakčio atidarius būtų nauja diena. */
export const today = () => dayKey(new Date());

/**
 * „Šiandien“ ekranams, kurie lieka atverti: po vidurnakčio ir grįžus į programėlę persipiešia su nauja diena
 * (auditas 2026-12-19: nauja diena pasirodydavo tik perkrovus).
 */
function subscribeDay(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  const schedule = () => {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
    timer = setTimeout(() => {
      onChange();
      schedule();
    }, midnight.getTime() - now.getTime());
  };
  schedule();
  document.addEventListener('visibilitychange', onChange);
  return () => {
    clearTimeout(timer);
    document.removeEventListener('visibilitychange', onChange);
  };
}

export function useToday(): string {
  return useSyncExternalStore(subscribeDay, today, today);
}

export const newGoalId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `g-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
