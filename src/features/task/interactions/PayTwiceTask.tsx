'use client';

import { useState } from 'react';

import { ItemView } from '@/components/ItemView';
import { Money } from '@/components/Money';
import { Pop, Pulse, Shake } from '@/components/motion';
import { NumberTile } from '@/components/NumberTile';
import { Pressable } from '@/components/Pressable';
import { payStep, payWay } from '@/engine/check';
import { PAY_AGAIN, PAY_SAME } from '@/engine/generators/pay-twice';
import { speak } from '@/engine/speech';
import type { Interaction, Speech } from '@/engine/types';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { CheckIcon } from './CheckIcon';

type Props = TaskViewProps & {
  ia: Extract<Interaction, { kind: 'payTwice' }>;
  onPrompt: (s: Speech) => void;
};

const AGAIN = speak(PAY_AGAIN);
const SAME = speak(PAY_SAME);

/**
 * „Sumokėk dviem būdais“ (1 kl.): kaip Parduotuvė, tik eurais ir du kartus. Pirmas teisingas mokėjimas lieka
 * mažesnėje lėkštelėje viršuje („taip jau mokėjai“), tada mokama dar kartą. Tikrina `payStep` (engine), ne UI.
 * Pagalba po 3 klaidų: pulsuoja pinigas iš `payWay` (kitas būdas), arba lėkštelė, jei įdėta ne tai.
 */
export function PayTwiceTask({ ia, phase, hint, onAnswer, onStep, onPrompt }: Props) {
  const [first, setFirst] = useState<number[] | null>(null);
  const [paid, setPaid] = useState<number[]>([]);
  const [shake, setShake] = useState(0);
  const done = phase !== 'task';

  // pagalba: kurio pinigo dar trūksta iki „teisingo“ būdo (jei įdėta tai, ko tame būde nėra — lėkštelė pulsuoja)
  const target = payWay(ia.price, ia.money, first ?? undefined);
  const rest = [...target];
  let extra = false;
  for (const m of paid) {
    const i = rest.indexOf(m);
    if (i < 0) {
      extra = true;
    } else {
      rest.splice(i, 1);
    }
  }
  const helpMoney = hint && !extra && rest.length > 0 ? Math.max(...rest) : null;
  const clearTray = hint && extra;

  const pay = () => {
    const r = payStep(ia.price, paid, first ?? undefined);
    if (r !== 'ok') {
      setShake((n) => n + 1);
      onStep(false, r === 'same' ? { say: SAME, mark: '' } : undefined);
      return;
    }
    if (!first) {
      onStep(true);
      setFirst(paid);
      setPaid([]);
      onPrompt(AGAIN);
      void audio.say(AGAIN);
      return;
    }
    onAnswer({ kind: 'payTwice', first, second: paid });
  };

  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 md:gap-5 short:gap-1">
        <div className="flex items-center gap-3 md:gap-5">
          <ItemView item={ia.item} className="size-16 md:size-28 short:size-12" />
          <span className="flex items-baseline gap-1 rounded-tile border-chunky border-line bg-surface px-3 py-1 shadow-press-sm md:px-4">
            <NumberTile value={ia.price} className="text-number-sm md:text-number short:text-3xl" />
            <span className="text-xl font-black text-ink-soft md:text-3xl">€</span>
          </span>
        </div>
        {first && (
          <div
            className="flex flex-wrap items-center justify-center gap-1 rounded-card bg-muted/50 px-3 py-1"
            data-testid="first-way"
          >
            <span className="mr-1 text-xl" aria-hidden>
              ✔
            </span>
            {first.map((m, i) => (
              <Money key={i} value={m} className="h-8 md:h-10 short:h-6" />
            ))}
          </div>
        )}
        <div
          className={cn(
            'flex min-h-20 w-full max-w-md flex-wrap content-center items-center justify-center gap-1 rounded-card border-chunky border-dashed border-line p-2 md:min-h-28 md:max-w-xl md:gap-2',
            clearTray ? 'bg-hint' : 'bg-surface',
            phase === 'correct' && 'bg-correct',
          )}
          data-testid="tray"
        >
          {paid.map((m, i) => (
            <Pressable
              key={i}
              size="free"
              tone="ghost"
              disabled={done}
              aria-label={`${m} €`}
              onClick={() => setPaid((p) => p.filter((_, j) => j !== i))}
              data-option-state="selected"
              className="min-h-target-sm min-w-target-sm shadow-none"
            >
              <Money value={m} className="h-10 md:h-14 short:h-9" />
            </Pressable>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm pb-2 md:gap-gutter short:pb-0">
        {ia.money.map((m) => (
          <Pulse key={m} active={helpMoney === m && !done}>
            <Pressable
              size="free"
              tone={helpMoney === m ? 'hint' : 'surface'}
              disabled={done}
              aria-label={`${m} €`}
              onClick={() => setPaid((p) => [...p, m])}
              data-option-state={helpMoney === m ? 'hint' : 'idle'}
              data-money={m}
              className="min-h-target min-w-target p-1.5 md:p-2"
            >
              <Money value={m} className="h-12 md:h-16 short:h-10" />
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
