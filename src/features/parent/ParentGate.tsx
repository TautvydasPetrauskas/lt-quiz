'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';

import { cn } from '@/lib/cn';

const HOLD_MS = 3000;

/**
 * Tėvų vartai: laikyti 🔒 3 s. Vaikas, trumpai paspaudęs, nieko nepasiekia (ir negirdi jokio garso —
 * kad neįdomu būtų spaudinėti). Paleidus anksčiau — atsistato.
 */
export function ParentGate({ className }: { className?: string }) {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [holding, setHolding] = useState(false);

  const cancel = () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    setHolding(false);
  };

  return (
    <button
      type="button"
      aria-label="Tėvams: laikykite 3 sekundes"
      className={cn(
        'flex touch-none items-center gap-2 rounded-full py-1 pr-4 pl-1 text-ink-soft select-none',
        className,
      )}
      onContextMenu={(e) => e.preventDefault()}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setHolding(true);
        timer.current = setTimeout(() => {
          timer.current = null;
          router.push('/tevams');
        }, HOLD_MS);
      }}
      onPointerUp={cancel}
      onPointerCancel={cancel}
      onLostPointerCapture={cancel}
    >
      <span className="relative flex size-14 items-center justify-center text-2xl">
        <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle
            cx="28"
            cy="28"
            r="25"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="157"
            strokeDashoffset={holding ? 0 : 157}
            style={{
              transition: holding ? `stroke-dashoffset ${HOLD_MS}ms linear` : 'none',
            }}
          />
        </svg>
        🔒
      </span>
      {/* tėvams: kad zoną būtų galima rasti (vaikas neskaito, trumpas paspaudimas nieko nedaro) */}
      <span className="flex flex-col items-start text-sm leading-tight font-bold" aria-hidden>
        <span>Tėvams</span>
        <span className="font-normal">laikyk 3 s</span>
      </span>
    </button>
  );
}
