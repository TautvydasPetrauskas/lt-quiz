'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useSyncExternalStore } from 'react';

/**
 * Tėvų zona atrakinama tik per vartus (laikyti 3 s, kids-ux.md 5). Be šito naršyklės „atgal“ (iPad —
 * perbraukimas nuo krašto) iš vaiko lentos grąžindavo į tikslų redagavimą (auditas 2026-12-19, 17 dok.).
 *
 * Atrakinimas — tik šiam skirtukui (sessionStorage) ir trumpam; išeinant į vaiko ekraną užrakinama.
 */
const KEY = 'parent-unlocked-until';
const TTL_MS = 15 * 60 * 1000;

export function unlockParent() {
  try {
    sessionStorage.setItem(KEY, String(Date.now() + TTL_MS));
  } catch {
    // privatus režimas be saugyklos — zona tiesiog vėl paprašys vartų
  }
}

export function lockParent() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // nieko
  }
}

function isUnlocked(): boolean {
  try {
    return Number(sessionStorage.getItem(KEY) ?? 0) > Date.now();
  } catch {
    return false;
  }
}

const noSubscribe = () => () => {};

/** Tėvų puslapiams: be atrakinimo — į pradžią (`replace`, kad „atgal“ nesuktų ratu). Kol tikrinama — `false`. */
export function useParentGuard(): boolean {
  const router = useRouter();
  const allowed = useSyncExternalStore(noSubscribe, isUnlocked, () => false);
  useEffect(() => {
    if (isUnlocked()) {
      unlockParent(); // pratęsti, kol tėvai dirba
    } else {
      router.replace('/');
    }
  }, [router]);
  return allowed;
}

/**
 * Bet kuriame ne tėvų puslapyje (pradžia, lenta, sesija) — užrakinti. Taip užrakinama ir tada, kai tėvai išeina
 * naršyklės „atgal“, o ne mygtuku.
 */
export function ParentAutoLock() {
  const pathname = usePathname();
  useEffect(() => {
    if (!pathname.startsWith('/tevams')) {
      lockParent();
    }
  }, [pathname]);
  return null;
}
