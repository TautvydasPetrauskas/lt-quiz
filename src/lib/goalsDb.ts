import { type Goal, sanitizeGoal } from '@/engine/goals';

/**
 * Tikslai — IndexedDB (founderis 2026-12-17: „pakol kas IndexedDB, vėliau online“).
 * Vienas objektų sandėlis `goals` (raktas — id), kad vėliau būtų lengva sinchronizuoti po vieną įrašą.
 * Niekas neišeina iš įrenginio (privacy.md). IndexedDB nėra (sena naršyklė, privatus režimas) →
 * veikia atmintyje, be klaidų vaikui.
 */

const DB_NAME = 'uzduoteles';
const DB_VERSION = 1;
const STORE = 'goals';

let dbPromise: Promise<IDBDatabase | null> | null = null;

function open(): Promise<IDBDatabase | null> {
  if (dbPromise) {
    return dbPromise;
  }
  dbPromise = new Promise((resolve) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE)) {
          req.result.createObjectStore(STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

/** `null` — nepavyko (nėra IndexedDB, klaida). Rašymui — ar tikrai įrašyta (tėvai turi žinoti, auditas 2026-12-18). */
function run<T>(
  mode: IDBTransactionMode,
  fn: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T | null> {
  return open().then(
    (db) =>
      new Promise((resolve) => {
        if (!db) {
          resolve(null);
          return;
        }
        try {
          const req = fn(db.transaction(STORE, mode).objectStore(STORE));
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      }),
  );
}

export async function loadGoals(): Promise<Goal[]> {
  const rows = await run<unknown[]>('readonly', (s) => s.getAll());
  return (rows ?? []).map(sanitizeGoal).filter((g): g is Goal => g !== null);
}

/** Ar įrašyta. `false` — lipdukas liks tik atmintyje (dings perkrovus) — UI perspėja tėvus. */
export async function putGoal(goal: Goal): Promise<boolean> {
  return (await run('readwrite', (s) => s.put(goal))) !== null;
}

export async function deleteGoal(id: string): Promise<void> {
  await run('readwrite', (s) => s.delete(id));
}

/**
 * Paprašyti, kad naršyklė neišvalytų saugyklos (Safari išvalo nenaudojamų svetainių duomenis).
 * Kviečiama sukūrus tikslą; jei naršyklė nepalaiko — nieko neatsitinka.
 */
export async function persistStorage(): Promise<void> {
  try {
    if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
      await navigator.storage.persist();
    }
  } catch {
    // nepalaiko — ne klaida vaikui
  }
}
