'use client';

import { useEffect } from 'react';

/** `<html data-hydrated>` po hidratacijos — Playwright testai laukia jo, o ne „tinklo tylos“ (dev HMR jos neturi). */
export function HydrationMark() {
  useEffect(() => {
    document.documentElement.dataset.hydrated = '1';
  }, []);

  return null;
}
