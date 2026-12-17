'use client';

import { useSyncExternalStore } from 'react';

import { dayKey, type Goal } from '@/engine/goals';
import { deleteGoal, loadGoals, putGoal } from '@/lib/goalsDb';

/**
 * Tikslų store'as: atmintyje + IndexedDB (rašoma po kiekvieno pakeitimo, po vieną įrašą).
 * UI atnaujinamas iškart, neatsižvelgiant į IndexedDB greitį.
 */
type State = { goals: Goal[]; loaded: boolean };

const SERVER: State = { goals: [], loaded: false };
let state: State = SERVER;
let loading = false;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) {
    l();
  }
}

function ensureLoaded() {
  if (loading || typeof window === 'undefined') {
    return;
  }
  loading = true;
  void loadGoals().then((goals) => {
    // jei kol krovėsi kažkas jau pakeista — nepamesti
    const known = new Set(state.goals.map((g) => g.id));
    state = { goals: [...state.goals, ...goals.filter((g) => !known.has(g.id))], loaded: true };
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
    void putGoal(goal);
  },
  remove(id: string) {
    state = { ...state, goals: state.goals.filter((g) => g.id !== id) };
    emit();
    void deleteGoal(id);
  },
};

/** „Šiandien“ — vietinė data. Funkcija (ne konstanta), kad po vidurnakčio atidarius būtų nauja diena. */
export const today = () => dayKey(new Date());

export const newGoalId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `g-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
