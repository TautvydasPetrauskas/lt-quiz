'use client';

import { useState } from 'react';

import { ItemView } from '@/components/ItemView';
import { Shake } from '@/components/motion';
import { NumberTile } from '@/components/NumberTile';
import { Pressable } from '@/components/Pressable';
import type { Interaction } from '@/engine/types';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { CheckIcon } from './CheckIcon';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'makeCount' }> };

/**
 * Namelis su skaičiumi ant stogo (pratybų 04b). Langeliai namelyje — paspaudi tuščią, atsiranda objektas;
 * paspaudi pilną — dingsta. ✓ — atsakymas; ne tiek → sudreba ✓, objektai lieka, vaikas taiso.
 * Pagalba po 3 klaidų — paryškinama tiek langelių, koks skaičius ant stogo.
 */
export function MakeCountTask({ ia, phase, hint, onAnswer }: Props) {
  const [filled, setFilled] = useState<ReadonlySet<number>>(() => new Set());
  const [doneShake, setDoneShake] = useState(0);
  const cols = ia.max <= 6 ? 3 : 4;

  const toggle = (i: number) => {
    const next = new Set(filled);
    if (next.has(i)) {
      next.delete(i);
    } else {
      next.add(i);
    }
    setFilled(next);
  };

  const done = () => {
    if (!onAnswer({ kind: 'makeCount', count: filled.size })) {
      setDoneShake((n) => n + 1);
    }
  };

  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center">
        {/* stogas su skaičiumi */}
        <div className="relative -mb-1 flex w-full max-w-sm justify-center md:max-w-md short:max-w-xs">
          <svg viewBox="0 0 200 80" className="h-20 w-full md:h-28 short:h-14" aria-hidden>
            <path
              d="M8 76 L100 6 L192 76 Z"
              fill="var(--color-primary)"
              stroke="var(--color-line)"
              strokeWidth={6}
              strokeLinejoin="round"
            />
          </svg>
          <span className="absolute inset-x-0 bottom-1 flex justify-center">
            <NumberTile value={ia.roof} className="text-number-sm md:text-number short:text-3xl" />
          </span>
        </div>
        {/* namelis: langeliai */}
        <div
          className={cn(
            'grid gap-2 rounded-tile border-chunky border-line bg-surface p-3 md:gap-3 md:p-4 short:p-2',
            // žemame ekrane (telefonas gulsčiai) — platus namelis, mažiau eilių
            cols === 3
              ? 'grid-cols-3 short:grid-cols-6'
              : 'grid-cols-4 md:grid-cols-6 short:grid-cols-6',
          )}
          data-testid="house"
        >
          {Array.from({ length: ia.max }, (_, i) => {
            const on = filled.has(i);
            const help = hint && !on && i < ia.roof && filled.size < ia.roof;
            return (
              <Pressable
                key={i}
                size="free"
                tone={on ? (phase === 'correct' ? 'correct' : 'surface') : help ? 'hint' : 'muted'}
                disabled={phase !== 'task'}
                onClick={() => toggle(i)}
                data-option-state={on ? 'selected' : help ? 'hint' : 'idle'}
                className="size-14 md:size-20 short:size-14"
              >
                {on ? (
                  <ItemView item={ia.item} className="size-10 md:size-14 short:size-10" />
                ) : null}
              </Pressable>
            );
          })}
        </div>
      </div>
      <div className="flex items-center justify-center pb-2 short:pb-0">
        <Shake tick={doneShake}>
          <Pressable
            tone={filled.size > 0 ? 'correct' : 'muted'}
            disabled={phase !== 'task' || filled.size === 0}
            onClick={done}
            aria-label="Gatava"
            data-testid="select-done"
            className="disabled:opacity-60"
          >
            <CheckIcon className="size-12 md:size-16" />
          </Pressable>
        </Shake>
      </div>
    </>
  );
}
