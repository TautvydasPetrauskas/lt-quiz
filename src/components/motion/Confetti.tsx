'use client';

import { useEffect } from 'react';

/**
 * Sesijos pabaiga: canvas-confetti (lazy import — ne pradiniame bundle'e). ≤ 2,5 s.
 * prefers-reduced-motion → nieko. Canvas nepriima paspaudimų (mygtukai po juo veikia).
 */
export function Confetti() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    let reset: (() => void) | undefined;
    let cancelled = false;
    void import('canvas-confetti').then(({ default: confetti }) => {
      if (cancelled) {
        return;
      }
      reset = () => confetti.reset();
      const end = Date.now() + 1200;
      const shot = () => {
        void confetti({
          particleCount: 40,
          spread: 70,
          startVelocity: 45,
          origin: { x: 0.15, y: 0.7 },
          angle: 60,
          ticks: 140,
        });
        void confetti({
          particleCount: 40,
          spread: 70,
          startVelocity: 45,
          origin: { x: 0.85, y: 0.7 },
          angle: 120,
          ticks: 140,
        });
        if (Date.now() < end && !cancelled) {
          setTimeout(shot, 300);
        }
      };
      shot();
    });

    return () => {
      cancelled = true;
      reset?.();
    };
  }, []);

  return null;
}
