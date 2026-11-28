'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

/**
 * prefers-reduced-motion → Motion praleidžia transform animacijas (shake, pop, skrydis),
 * palieka opacity / spalvas (motion.md).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
