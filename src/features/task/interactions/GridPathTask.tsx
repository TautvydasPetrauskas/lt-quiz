'use client';

import { useState } from 'react';

import { Pulse, Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { isPathDone, isPathStepOk } from '@/engine/check';
import type { Interaction } from '@/engine/types';

import type { TaskViewProps } from '../types';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'gridPath' }> };

/**
 * Skaičių labirintas: 🐜 eina per langelius su reikiamu skaičiumi iki 🧺.
 * Gretimas su tinkamu skaičiumi → nusidažo, skruzdėlytė peršoka. Ne tas → sudreba.
 * Paspaudus jau eitą langelį — kelias sutrumpėja iki jo (grįžti iš aklavietės, be baudos).
 * Pagalba po 2 klaidų — pulsuoja kitas teisingo kelio langelis.
 */
export function GridPathTask({ task, ia, phase, hint, onAnswer, onStep }: Props) {
  const [path, setPath] = useState<number[]>([]);
  const [wrong, addWrong] = useWrongIds();
  const sol = task.solution;
  const canonical = sol.kind === 'path' ? sol.cells : [];
  const head = path.at(-1) ?? ia.start;

  // pagalba: jei einama teisingu keliu — kitas jo langelis; jei nuklysta (aklavietė) — grįžimo taškas
  const matched = path.findIndex((c, i) => canonical[i] !== c);
  const onTrack = matched === -1;
  const hintCell = !hint
    ? -1
    : onTrack
      ? (canonical[path.length] ?? -1)
      : (canonical[matched - 1] ?? ia.start);

  const tap = (i: number) => {
    const at = path.indexOf(i);
    if (at >= 0) {
      setPath(path.slice(0, at + 1));
      return;
    }
    const ok = isPathStepOk(task, head, i);
    onStep(ok);
    if (!ok) {
      addWrong(String(i));
      return;
    }
    const next = [...path, i];
    setPath(next);
    if (isPathDone(task, i)) {
      onAnswer({ kind: 'path', cells: next });
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center">
      <div
        className="grid gap-1.5 md:gap-2"
        style={{ gridTemplateColumns: `repeat(${ia.cols}, auto)` }}
        data-testid="maze"
      >
        {ia.cells.map((v, i) => {
          if (v === null) {
            const isAnt = i === ia.start;
            return (
              <span
                key={i}
                aria-hidden
                className="flex size-14 items-center justify-center text-4xl md:size-20 md:text-6xl"
              >
                {isAnt ? (path.length === 0 ? '🐜' : '🚩') : '🧺'}
              </span>
            );
          }
          const inPath = path.includes(i);
          const isHead = inPath && i === head;
          return (
            <Shake key={i} tick={wrong.get(String(i)) ?? 0}>
              <Pulse active={i === hintCell && phase === 'task'}>
                <Pressable
                  size="free"
                  tone={
                    inPath
                      ? 'correct'
                      : i === hintCell
                        ? 'hint'
                        : wrong.has(String(i))
                          ? 'muted'
                          : 'surface'
                  }
                  disabled={phase !== 'task'}
                  onClick={() => tap(i)}
                  data-cell={i}
                  data-option-state={inPath ? 'correct' : wrong.has(String(i)) ? 'wrong' : 'idle'}
                  className="relative size-14 text-3xl tabular-nums disabled:opacity-100 md:size-20 md:text-5xl"
                >
                  {isHead ? (
                    <span aria-hidden className="text-4xl md:text-6xl">
                      🐜
                    </span>
                  ) : (
                    v
                  )}
                </Pressable>
              </Pulse>
            </Shake>
          );
        })}
      </div>
    </div>
  );
}
