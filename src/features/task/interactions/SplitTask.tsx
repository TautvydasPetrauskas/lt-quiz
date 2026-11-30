'use client';

import { useState } from 'react';

import { Pop, Pulse, Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { Shape } from '@/components/Shape';
import { splitStep } from '@/engine/check';
import { SPLIT_REPEAT, splitSay } from '@/engine/generators/number-split';
import { speak } from '@/engine/speech';
import type { Interaction } from '@/engine/types';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { CheckIcon } from './CheckIcon';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'split' }> };

/**
 * „Rask visus būdus“: viršuje — rastų būdų juostelės (ir tušti langeliai — kiek dar liko), viduryje N kaladėlių.
 * Paspaudus kaladėlę — perdažoma kita spalva; ✓ — būdas tikrinamas (`splitStep`): naujas → juostelė + balsas
 * („Trys ir keturi!“), kaladėlės grąžinamos; jau rastas → ✓ sudreba, „Tokį jau radai“ (klaida).
 * Pagalba po 3 klaidų: pulsuoja tiek kaladėlių, kiek reikia perdažyti, kad būtų naujas būdas.
 */
export function SplitTask({ task, ia, phase, hint, onAnswer, onStep }: Props) {
  const [painted, setPainted] = useState<ReadonlySet<number>>(() => new Set());
  const [found, setFound] = useState<number[]>([]);
  const [shake, setShake] = useState(0);
  const done = phase !== 'task';
  const [a, b] = ia.colors;
  const count = painted.size;
  const canCheck = !done && count > 0 && count < ia.total;
  // pagalba: mažiausias dar nerastas būdas — kiek kaladėlių turi būti perdažyta
  const missing = Array.from({ length: ia.need }, (_, i) => i + 1).find(
    (k) => splitStep(task, found, k) === 'new',
  );
  const helpCount = hint && missing !== undefined ? missing : null;

  const toggle = (i: number) => {
    const next = new Set(painted);
    if (next.has(i)) {
      next.delete(i);
    } else {
      next.add(i);
    }
    setPainted(next);
  };

  const check = () => {
    const step = splitStep(task, found, count);
    if (step !== 'new') {
      onStep(false);
      setShake((n) => n + 1);
      void audio.say(speak(SPLIT_REPEAT));
      return;
    }
    onStep(true);
    const next = [...found, count];
    setFound(next);
    setPainted(new Set());
    if (next.length === ia.need) {
      onAnswer({ kind: 'split', ways: next });
    } else {
      void audio.say(speak(splitSay(ia.total - count, count)));
    }
  };

  const block = (color: typeof a, className: string) => (
    <Shape shape="square" color={color} className={className} />
  );

  return (
    <>
      {/* rasti būdai + kaladėlės — vienas blokas (telefone gulsčiai — kairėje, ✓ dešinėje) */}
      <div className="flex min-h-0 flex-1 flex-col gap-4 short:gap-2">
        {/* rasti būdai ir kiek dar liko */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 md:gap-3"
          data-testid="ways"
        >
          {Array.from({ length: ia.need }, (_, w) => {
            const k = found[w];
            return (
              <Pop key={w} active={k !== undefined}>
                <span
                  className={cn(
                    'flex h-8 items-center gap-px rounded-lg border-chunky px-1 md:h-10',
                    k === undefined
                      ? 'border-dashed border-ink-soft bg-surface'
                      : 'border-line bg-surface',
                    phase === 'correct' && 'bg-correct',
                  )}
                  data-way={k ?? ''}
                >
                  {Array.from({ length: ia.total }, (_, i) =>
                    k === undefined ? (
                      <span key={i} className="size-3 md:size-4" />
                    ) : (
                      <span key={i} className="inline-flex">
                        {block(i < ia.total - k ? a : b, 'size-3 md:size-4')}
                      </span>
                    ),
                  )}
                </span>
              </Pop>
            );
          })}
        </div>
        {/* kaladėlės */}
        <div className="flex flex-1 items-center justify-center">
          <div className="flex max-w-xl flex-wrap justify-center gap-2 md:gap-3">
            {Array.from({ length: ia.total }, (_, i) => {
              const on = painted.has(i);
              const help = helpCount !== null && i < helpCount && !on && count < helpCount;
              return (
                <Pulse key={i} active={help && !done}>
                  <Pressable
                    size="free"
                    tone={help ? 'hint' : 'surface'}
                    disabled={done}
                    aria-label={`Kaladėlė ${i + 1}`}
                    onClick={() => toggle(i)}
                    data-option-state={on ? 'selected' : help ? 'hint' : 'idle'}
                    className="p-1.5 md:p-2"
                  >
                    {block(on ? b : a, 'size-11 md:size-16 short:size-10')}
                  </Pressable>
                </Pulse>
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center pb-2 short:pb-0">
        <Shake tick={shake}>
          <Pressable
            tone={canCheck ? 'correct' : 'muted'}
            disabled={!canCheck}
            onClick={check}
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
