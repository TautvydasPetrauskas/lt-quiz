/**
 * Animacijų trukmės (sekundėmis) — VIENINTELIS šaltinis (docs/design/motion-spec.md).
 * motion.md: reakcija ≤ 100 ms, teisinga ≤ 700 ms, klaida 300 ms, perėjimas ≤ 400 ms.
 */
export const duration = {
  tap: 0.1,
  enter: 0.25,
  pop: 0.35,
  shake: 0.3,
  exit: 0.2,
  flyAway: 0.6,
  merge: 0.5,
  /** varlytė: vienas šuoliukas (≤ 6 šuoliai ≈ 0,7 s) */
  hop: 0.12,
  /** robotukas: vienas langelis (≤ 6 rodyklės ≈ 0,9 s — vaikas neblokuojamas ilgiau nei 1 s) */
  robotStep: 0.15,
  /** CountUp: visų objektų „sužibimas“ kartu — ne ilgiau */
  countUpMax: 1.2,
} as const;

export const spring = {
  bouncy: { type: 'spring', stiffness: 500, damping: 18 },
  soft: { type: 'spring', stiffness: 260, damping: 24 },
} as const;

/** Objektų įšokimas po vieną; bendra trukmė ≤ 0.6 s (daug objektų → mažesnis žingsnis). */
export const stagger = 0.05;
export const STAGGER_MAX = 0.6;
export const staggerDelay = (index: number, total: number) =>
  index * Math.min(stagger, STAGGER_MAX / Math.max(total, 1));
