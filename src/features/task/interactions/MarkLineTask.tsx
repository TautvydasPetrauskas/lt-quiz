'use client';

import { type PointerEvent, useRef, useState } from 'react';

import { Hop, Pop, Pulse, Shake } from '@/components/motion';
import { NumberTile } from '@/components/NumberTile';
import { Pressable } from '@/components/Pressable';
import { Sprite } from '@/components/Sprite';
import type { Interaction } from '@/engine/types';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { CheckIcon } from './CheckIcon';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'markLine' }> };

/** Tiesės kraštai (%) — kad galų skaičiai tilptų. */
const EDGE = 7;
const TICKS = 10;
const pct = (i: number) => `${EDGE + (i * (100 - 2 * EDGE)) / TICKS}%`;

/**
 * „Kur skaičius tiesėje?“ (1 klasė): tiesė su 11 brūkšnelių, skaičiai parašyti tik kai kur. Vaikas paspaudžia
 * (ar tempia pirštu) bet kur tiesėje — varlytė nušoka ant artimiausio brūkšnelio; ✓ — atsakymas. Visa tiesė —
 * vienas didelis taikinys (11 atskirų mygtukų telefone stačiai būtų per maži). Ne ten → ✓ sudreba, varlytė lieka.
 * Pagalba po 3 klaidų — teisingas brūkšnelis pulsuoja geltonai. Teisingai — virš varlytės atsiranda skaičius.
 */
export function MarkLineTask({ task, ia, phase, hint, onAnswer }: Props) {
  const [mark, setMark] = useState<number | null>(null);
  const [shake, setShake] = useState(0);
  const lineRef = useRef<HTMLDivElement>(null);
  const done = phase !== 'task';
  const answer = task.solution.kind === 'hop' ? task.solution.value : ia.from;
  const answerIdx = (answer - ia.from) / ia.step;

  const place = (e: PointerEvent<HTMLButtonElement>) => {
    const r = lineRef.current?.getBoundingClientRect();
    if (!r || done) {
      return;
    }
    const f = ((e.clientX - r.left) / r.width) * 100;
    const i = Math.round(((f - EDGE) / (100 - 2 * EDGE)) * TICKS);
    setMark(Math.max(0, Math.min(TICKS, i)));
  };

  const check = () => {
    if (mark !== null && !onAnswer({ kind: 'hop', value: ia.from + mark * ia.step })) {
      setShake((n) => n + 1);
    }
  };

  return (
    <>
      <div className="flex flex-1 items-center justify-center">
        <Pressable
          size="free"
          tone="surface"
          disabled={done}
          onPointerDown={place}
          onPointerMove={(e) => {
            if (e.buttons === 1) {
              place(e);
            }
          }}
          aria-label="Skaičių tiesė"
          data-testid="mark-line"
          data-from={ia.from}
          data-step={ia.step}
          className="w-full max-w-4xl touch-none p-0"
        >
          <div ref={lineRef} className="relative h-44 w-full md:h-56 short:h-36">
            {/* linija */}
            <span
              aria-hidden
              className="absolute top-[66%] h-1.5 -translate-y-1/2 rounded-full bg-line"
              style={{ left: pct(0), right: pct(0) }}
            />
            {Array.from({ length: TICKS + 1 }, (_, i) => {
              const value = ia.from + i * ia.step;
              const labelled = ia.labels.includes(value);
              const helpHere = hint && !done && i === answerIdx;
              return (
                <span key={i}>
                  <span
                    aria-hidden
                    className={cn(
                      'absolute top-[66%] w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-line md:w-1.5',
                      labelled ? 'h-10 md:h-14' : 'h-6 md:h-8',
                    )}
                    style={{ left: pct(i) }}
                  />
                  {helpHere ? (
                    <span
                      className="absolute top-[66%] -translate-x-1/2 -translate-y-1/2"
                      style={{ left: pct(i) }}
                    >
                      <Pulse active>
                        <span
                          data-testid="line-hint"
                          className="block size-7 rounded-full border-chunky border-line bg-hint md:size-9"
                        />
                      </Pulse>
                    </span>
                  ) : null}
                  {labelled ? (
                    <span className="absolute top-[80%] -translate-x-1/2" style={{ left: pct(i) }}>
                      <NumberTile value={value} className="text-2xl md:text-4xl short:text-xl" />
                    </span>
                  ) : null}
                </span>
              );
            })}
            {mark !== null ? (
              <>
                <span
                  aria-hidden
                  className={cn(
                    'absolute top-[66%] size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-chunky border-line md:size-7',
                    done ? 'bg-correct' : 'bg-primary',
                  )}
                  style={{ left: pct(mark) }}
                />
                <span
                  className="pointer-events-none absolute bottom-[36%] flex -translate-x-1/2 flex-col items-center"
                  style={{ left: pct(mark) }}
                  data-testid="frog"
                  data-value={ia.from + mark * ia.step}
                >
                  {done ? (
                    <Pop active>
                      <span className="rounded-full border-chunky border-line bg-correct px-2">
                        <NumberTile
                          value={ia.from + mark * ia.step}
                          className="text-2xl md:text-4xl short:text-xl"
                        />
                      </span>
                    </Pop>
                  ) : null}
                  <Hop key={mark}>
                    <Sprite id="frog" className="size-12 md:size-16 short:size-10" />
                  </Hop>
                </span>
              </>
            ) : null}
          </div>
        </Pressable>
      </div>
      <div className="flex items-center justify-center pb-2 short:pb-0">
        <Shake tick={shake}>
          <Pressable
            tone={mark !== null ? 'correct' : 'muted'}
            disabled={done || mark === null}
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
