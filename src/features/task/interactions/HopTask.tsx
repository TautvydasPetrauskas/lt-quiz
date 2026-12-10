'use client';

import { useEffect, useState } from 'react';

import { duration, Hop, Pulse, Shake } from '@/components/motion';
import { NumberTile } from '@/components/NumberTile';
import { Pressable } from '@/components/Pressable';
import { Sprite } from '@/components/Sprite';
import { hopPath } from '@/engine/generators/number-line-hop';
import type { Interaction } from '@/engine/types';

import type { TaskViewProps } from '../types';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'hop' }> };

/**
 * Varlytė ant skaičių tiesės. Skaičiai — mygtukai ant linijos; varlytė sėdi virš `start`.
 * Vaikas paspaudžia, kur ji nusileis: ne tas → skaičius sudreba; teisingai → varlytė nušokuoja ten
 * po vieną šuoliuką (matosi, kad 3 + 4 = 4 šuoliukai), skaičius sužaliuoja.
 * Išdėstymas: planšetėje / gulsčiai — viena eilė (11); telefone stačiai — eilutėmis po 4 (kaip stalo žaidimas),
 * kad skaičiai būtų dideli.
 */
export function HopTask({ task, ia, phase, hint, onAnswer }: Props) {
  const [wrong, addWrong] = useWrongIds();
  const [pos, setPos] = useState(ia.start);
  const end = task.solution.kind === 'hop' ? task.solution.value : ia.start;
  const values = Array.from({ length: ia.to - ia.from + 1 }, (_, i) => ia.from + i);

  // teisingai: šokuoja po vieną skaičių iki galo
  useEffect(() => {
    if (phase !== 'correct') {
      return;
    }
    const path = hopPath(ia.start, end);
    let i = 0;
    const id = setInterval(() => {
      const next = path[i++];
      if (next === undefined) {
        clearInterval(id);
        return;
      }
      setPos(next);
    }, duration.hop * 1000);
    return () => clearInterval(id);
  }, [phase, ia.start, end]);

  const tap = (n: number) => {
    if (!onAnswer({ kind: 'hop', value: n })) {
      addWrong(String(n));
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center">
      <div
        className="grid w-full max-w-5xl grid-cols-4 gap-x-2 gap-y-16 pt-14 md:grid-cols-11 md:gap-x-1 md:pt-20 short:grid-cols-11 short:gap-x-0.5 short:pt-12"
        data-testid="hop-line"
      >
        {values.map((n) => {
          const help = hint && phase === 'task' && n === end;
          const landed = phase === 'correct' && n === end;
          const passed = phase === 'correct' && n !== ia.start && between(n, ia.start, pos);
          return (
            <div key={n} className="relative flex justify-center">
              {/* linija per visą eilę: kiekvienas skaičius nupiešia savo atkarpą (su tarpu) */}
              <span
                aria-hidden
                className="absolute top-1/2 -right-1 -left-1 h-1.5 -translate-y-1/2 bg-line"
              />
              {pos === n ? (
                <span className="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2">
                  <Hop key={n} still={n === ia.start}>
                    <Sprite id="frog" className="size-12 md:size-16 short:size-10" />
                  </Hop>
                </span>
              ) : null}
              <Shake
                tick={wrong.get(String(n)) ?? 0}
                className="flex w-full max-w-24 justify-center"
              >
                <Pulse active={help} className="flex w-full justify-center">
                  <Pressable
                    size="free"
                    tone={landed ? 'correct' : help ? 'hint' : passed ? 'primary' : 'surface'}
                    disabled={phase !== 'task'}
                    onClick={() => tap(n)}
                    aria-label={`Skaičius ${n}`}
                    data-value={n}
                    data-option-state={landed ? 'correct' : help ? 'hint' : 'idle'}
                    className="aspect-square w-full rounded-full"
                  >
                    <NumberTile value={n} className="text-3xl md:text-4xl short:text-2xl" />
                  </Pressable>
                </Pulse>
              </Shake>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Ar `n` jau praeitas kelyje nuo `a` iki `b` (imtinai `b`). */
const between = (n: number, a: number, b: number) => (a <= b ? n > a && n <= b : n < a && n >= b);
