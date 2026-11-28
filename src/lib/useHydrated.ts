import { useSyncExternalStore } from 'react';

const noop = () => () => {};

/**
 * false serveryje ir pirmo hidratacijos render'io metu, true — naršyklėje.
 * Komponentams, kurie skaito localStorage `useState(() => load())` — kad nebūtų hidratacijos neatitikimų.
 */
export const useHydrated = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
