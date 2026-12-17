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

export async function putGoal(goal: Goal): Promise<void> {
  await run('readwrite', (s) => s.put(goal));
}

export async function deleteGoal(id: string): Promise<void> {
  await run('readwrite', (s) => s.delete(id));
}
