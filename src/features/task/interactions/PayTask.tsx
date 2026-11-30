'use client';

import { useState } from 'react';

import { Coin } from '@/components/Coin';
import { ItemView } from '@/components/ItemView';
import { Pop, Pulse, Shake } from '@/components/motion';
import { NumberTile } from '@/components/NumberTile';
import { Pressable } from '@/components/Pressable';
import type { Interaction } from '@/engine/types';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { CheckIcon } from './CheckIcon';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'pay' }> };

/**
 * Parduotuvė (G1): prekė su kaina, apačioje piniginė (monetos neribotai). Paspaudi monetą — ji nukrenta į
 * lėkštelę; paspaudi monetą lėkštelėje — grįžta. ✓ — moki; ne ta suma → ✓ sudreba, monetos lieka, taisai.
 * Suma nerodoma — vaikas skaičiuoja pats. Pagalba po 3 klaidų: pulsuoja moneta, kurią verta dėti
 * (didžiausia, telpanti į likutį), arba — jei permokėta — lėkštelė.
 */
export function PayTask({ ia, phase, hint, onAnswer }: Props) {
  const [paid, setPaid] = useState<number[]>([]);
  const [shake, setShake] = useState(0);
  const sum = paid.reduce((a, b) => a + b, 0);
  const left = ia.price - sum;
  const helpCoin = hint && left > 0 ? Math.max(...ia.coins.filter((c) => c <= left)) : null;
  const tooMuch = hint && left < 0;
  const done = phase !== 'task';

  const pay = () => {
    if (!onAnswer({ kind: 'pay', coins: paid })) {
      setShake((n) => n + 1);
    }
  };

  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 md:gap-6 short:gap-2">
        {/* prekė ir kaina */}
        <div className="flex items-center gap-3 md:gap-5">
          <ItemView item={ia.item} className="size-20 md:size-32 short:size-16" />
          <span className="flex items-baseline gap-1 rounded-tile border-chunky border-line bg-surface px-3 py-1 shadow-press-sm md:px-4">
            <NumberTile value={ia.price} className="text-number-sm md:text-number short:text-3xl" />
            <span className="text-xl font-black text-ink-soft md:text-3xl">ct</span>
          </span>
        </div>
        {/* lėkštelė su sumokėtomis monetomis */}
        <div
          className={cn(
            'flex min-h-20 w-full max-w-md flex-wrap content-center items-center justify-center gap-1 rounded-card border-chunky border-dashed border-line p-2 md:min-h-28 md:max-w-xl md:gap-2',
            tooMuch ? 'bg-hint' : 'bg-surface',
            phase === 'correct' && 'bg-correct',
          )}
          data-testid="tray"
        >
          {paid.map((c, i) => (
            <Pressable
              key={i}
              size="free"
              tone="ghost"
              disabled={done}
              aria-label={`${c} ct`}
              onClick={() => setPaid((p) => p.filter((_, j) => j !== i))}
              data-option-state="selected"
              className="shadow-none"
            >
              <Coin value={c} className="size-10 md:size-14 short:size-9" />
            </Pressable>
          ))}
        </div>
      </div>
      {/* piniginė ir ✓ */}
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm pb-2 md:gap-gutter short:pb-0">
        {ia.coins.map((c) => (
          <Pulse key={c} active={helpCoin === c && !done}>
            <Pressable
              size="free"
              tone={helpCoin === c ? 'hint' : 'surface'}
              disabled={done}
              aria-label={`Moneta ${c} ct`}
              onClick={() => setPaid((p) => [...p, c])}
              data-option-state={helpCoin === c ? 'hint' : 'idle'}
              className="p-1.5 md:p-2"
            >
              <Coin value={c} className="size-14 md:size-20 short:size-12" />
            </Pressable>
          </Pulse>
        ))}
        <Shake tick={shake}>
          <Pop active={phase === 'correct'}>
            <Pressable
              tone={paid.length > 0 ? 'correct' : 'muted'}
              disabled={done || paid.length === 0}
              onClick={pay}
              aria-label="Sumokėti"
              data-testid="select-done"
              className="disabled:opacity-60"
            >
              <CheckIcon className="size-12 md:size-16" />
            </Pressable>
          </Pop>
        </Shake>
      </div>
    </>
  );
}
