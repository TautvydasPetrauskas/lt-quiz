'use client';

import { motion, useAnimate, useReducedMotion } from 'motion/react';
import { type ReactNode, useEffect } from 'react';

import { cn } from '@/lib/cn';

import { duration, spring, staggerDelay } from './tokens';

/**
 * Animacijų primityvai. Feature komponentai naudoja TIK juos (oxlint draudžia motion/react
 * feature'uose). Visi — `inline-flex` apvalkalai, animuoja tik transform / opacity.
 */

type Wrap = { children: ReactNode; className?: string };

/** Klaida: sudreba kiekvieną kartą, kai `tick` padidėja (0 — nieko). Vaikai nepersikrauna. */
export function Shake({ tick, children, className }: Wrap & { tick: number }) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (tick > 0 && !reduce && scope.current) {
      void animate(
        scope.current,
        { x: [0, -10, 10, -6, 6, 0] },
        { duration: duration.shake, ease: 'easeOut' },
      );
    }
  }, [tick, reduce, animate, scope]);

  return (
    <span ref={scope} className={className ?? 'inline-flex'}>
      {children}
    </span>
  );
}

/** Teisingai: scale 1 → 1.2 → 1, kai `active` tampa true (ir iškart, jei true jau nuo pradžių). */
export function Pop({ active, children, className }: Wrap & { active: boolean }) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (active && !reduce && scope.current) {
      void animate(
        scope.current,
        { scale: [1, 1.2, 1] },
        { duration: duration.pop, ease: 'easeOut' },
      );
    }
  }, [active, reduce, animate, scope]);

  return (
    <span ref={scope} className={className ?? 'inline-flex'}>
      {children}
    </span>
  );
}

/** Pagalba po 3 klaidų: švelniai pulsuoja, kol `active`. */
export function Pulse({ active: wanted, children, className }: Wrap & { active: boolean }) {
  const reduce = useReducedMotion();
  const active = wanted && !reduce;

  return (
    <motion.span
      className={className ?? 'inline-flex'}
      initial={false}
      animate={active ? { scale: [1, 1.08, 1] } : { scale: 1 }}
      transition={active ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' } : spring.soft}
    >
      {children}
    </motion.span>
  );
}

/** Objektai atsiranda po vieną: scale 0.6 → 1, opacity 0 → 1. */
export function StaggerIn({
  index,
  total,
  children,
  className,
  style,
}: Wrap & { index: number; total: number; style?: React.CSSProperties }) {
  return (
    <motion.span
      className={className ?? 'inline-flex'}
      style={style}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...spring.bouncy, delay: staggerDelay(index, total) }}
    >
      {children}
    </motion.span>
  );
}

/**
 * Atimtis: atimamas objektas **lieka vietoje**, pablykšta ir perbraukiamas raudonu ✕ — kaip darželio
 * pratybose. (Founderis 2026-11-28: „nuskrendantys“ objektai — vaikas nesupranta, kad buvo 3 − 2.)
 * prefers-reduced-motion — iškart galutinė būsena.
 */
export function CrossOut({ delay = 0, children, className }: Wrap & { delay?: number }) {
  const reduce = useReducedMotion();
  const t = {
    duration: reduce ? 0 : duration.flyAway,
    ease: 'easeOut' as const,
    delay: reduce ? 0 : delay,
  };

  return (
    <span className={cn('relative inline-flex', className)}>
      <motion.span
        className="inline-flex"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0.35 }}
        transition={t}
      >
        {children}
      </motion.span>
      <motion.svg
        viewBox="0 0 40 40"
        className="pointer-events-none absolute inset-0 size-full"
        aria-hidden
        initial={{ opacity: 0, scale: 1.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={t}
      >
        <path
          d="M8 8 L32 32 M32 8 L8 32"
          stroke="var(--color-wrong-mark)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </motion.svg>
    </span>
  );
}

/**
 * Sudėtis, teisingai: grupė pasislenka link centro (`toward` 1 — į dešinę, −1 — į kairę).
 * Ženklai tarp grupių tuo metu išnyksta (`Fade`).
 */
export function Merge({
  active: wanted,
  toward,
  children,
  className,
}: Wrap & { active: boolean; toward: 1 | -1 }) {
  const reduce = useReducedMotion();
  const active = wanted && !reduce;

  return (
    <motion.span
      className={className ?? 'inline-flex'}
      initial={false}
      animate={active ? { x: `${toward * 25}%` } : { x: 0 }}
      transition={{ ...spring.soft, duration: duration.merge }}
    >
      {children}
    </motion.span>
  );
}

/** Išnyksta (opacity), kai `hidden`. Išdėstymas nejuda. */
export function Fade({ hidden, children, className }: Wrap & { hidden: boolean }) {
  return (
    <motion.span
      className={className ?? 'inline-flex'}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1 }}
      transition={{ duration: duration.exit }}
    >
      {children}
    </motion.span>
  );
}

/**
 * Skaičiavimas, teisingai: objektai sužimba po vieną su skaičiumi virš (1, 2, 3…), viso ≤ 1,2 s.
 */
export function CountUp({
  active,
  index,
  total,
  children,
  className,
}: Wrap & { active: boolean; index: number; total: number }) {
  const reduce = useReducedMotion();
  const step = Math.min(0.15, duration.countUpMax / Math.max(total, 1));
  const delay = index * step;

  return (
    <span className={className ?? 'relative inline-flex'}>
      <motion.span
        className="inline-flex"
        initial={false}
        animate={active && !reduce ? { scale: [1, 1.25, 1] } : { scale: 1 }}
        transition={{ duration: 0.3, delay: active ? delay : 0 }}
      >
        {children}
      </motion.span>
      {active ? (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-full bg-ink px-2 text-sm leading-6 font-black text-surface md:text-base md:leading-7"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15, delay }}
        >
          {index + 1}
        </motion.span>
      ) : null}
    </span>
  );
}

/** Perėjimas tarp užduočių / ekranų: įšliaužia ≤ 250 ms. Naudoti su `key`. */
export function Appear({ children, className }: Wrap) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: duration.enter, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Šuoliukas: atsiradęs naujoje vietoje, objektas „nusileidžia“ iš viršaus lanku (varlytė ant tiesės).
 * Naudoti su `key` — kiekvienas naujas key = vienas šuolis. `still` — be animacijos (pradinė vieta).
 */
export function Hop({ still, children, className }: Wrap & { still?: boolean }) {
  const reduce = useReducedMotion();
  const animate = !still && !reduce;

  return (
    <motion.span
      className={className ?? 'inline-flex'}
      initial={animate ? { y: '-60%', scale: 0.9 } : false}
      animate={{ y: 0, scale: 1 }}
      transition={{ duration: duration.hop, ease: 'easeOut' }}
    >
      {children}
    </motion.span>
  );
}
