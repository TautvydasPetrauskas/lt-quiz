'use client';

import { useState, type CSSProperties } from 'react';

import { Fade, Pulse, Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { DOT_PICTURES } from '@/content/dots';
import { COLORS } from '@/content/sprites';
import { isStepCorrect } from '@/engine/check';
import type { Interaction } from '@/engine/types';

import type { TaskViewProps } from '../types';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'connectDots' }> };

/** 0–100 → 8–92 %: kraštiniai taškų mygtukai neišlenda už piešinio ribų. */
const pos = (v: number) => 8 + v * 0.84;

/**
 * Sujunk taškus: skaičiai — dideli apvalūs mygtukai. Teisingas kitas → linija nusitęsia iki jo,
 * taškas tampa žalias. Ne tas → sudreba. Sujungus visus — užsidaro ir nusidažo (paveikslėlis).
 * Pagalba po 3 klaidų — pulsuoja kitas taškas.
 */
export function ConnectDotsTask({ task, ia, phase, hint, onAnswer, onStep }: Props) {
  const [done, setDone] = useState<string[]>([]);
  const [wrong, addWrong] = useWrongIds();
  const sol = task.solution;
  const order = sol.kind === 'order' ? sol.ids : [];
  const byId = new Map(ia.dots.map((d) => [d.id, d]));
  const complete = done.length === order.length;
  const nextId = order[done.length];
  const details = DOT_PICTURES.find((p) => p.id === ia.picture)?.details ?? [];

  const tap = (id: string) => {
    if (done.includes(id) || complete) {
      return;
    }
    const ok = isStepCorrect(task, { itemId: id, index: done.length });
    onStep(ok);
    if (!ok) {
      addWrong(id);
      return;
    }
    const next = [...done, id];
    setDone(next);
    if (next.length === order.length) {
      onAnswer({ kind: 'order', ids: next });
    }
  };

  const path = done.map((id) => `${pos(byId.get(id)!.x)},${pos(byId.get(id)!.y)}`).join(' ');
  const all = order.map((id) => `${pos(byId.get(id)!.x)},${pos(byId.get(id)!.y)}`).join(' ');

  return (
    // kvadratas pagal ekraną: telpa ir į plotį, ir į aukštį (be viršutinės juostos ir užduoties teksto)
    <div className="flex flex-1 items-center justify-center">
      <div
        className="relative size-[min(88vw,56dvh)] md:size-[min(80vw,60dvh)] short:size-[min(80vw,62dvh)]"
        data-testid="dots-board"
      >
        <Fade hidden={!complete} className="absolute inset-0">
          <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
            <polygon points={all} fill={COLORS[ia.fill].hex} strokeLinejoin="round" />
            {/* detalės (akys, langai) koordinatėmis 0–100 → kaip taškai (8–92 %) */}
            <g transform="translate(8 8) scale(0.84)" data-testid="dots-details">
              {details.map((d, i) => (
                <path
                  key={i}
                  d={d.d}
                  fill={
                    d.fill === 'line'
                      ? 'var(--color-line)'
                      : d.fill === 'white'
                        ? 'var(--color-surface)'
                        : 'none'
                  }
                  stroke="var(--color-line)"
                  strokeWidth={d.fill === 'line' ? 0 : 2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </g>
          </svg>
        </Fade>
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
          {complete ? (
            <polygon
              points={all}
              fill="none"
              stroke="var(--color-line)"
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
          ) : (
            <polyline
              points={path}
              fill="none"
              stroke="var(--color-line)"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
        {ia.dots.map((d) => {
          const isDone = done.includes(d.id);
          return (
            <span
              key={d.id}
              className="absolute -translate-1/2"
              style={{ left: `${pos(d.x)}%`, top: `${pos(d.y)}%` } as CSSProperties}
            >
              {/* sujungus — skaičiai pranyksta, lieka paveikslėlis */}
              <Fade hidden={complete}>
                <Shake tick={wrong.get(d.id) ?? 0}>
                  <Pulse active={hint && d.id === nextId && phase === 'task'}>
                    <Pressable
                      size="free"
                      tone={isDone ? 'correct' : hint && d.id === nextId ? 'hint' : 'surface'}
                      disabled={phase !== 'task' || isDone}
                      onClick={() => tap(d.id)}
                      data-option-state={isDone ? 'correct' : wrong.has(d.id) ? 'wrong' : 'idle'}
                      data-dot={d.label}
                      className="size-14 rounded-full text-2xl tabular-nums disabled:opacity-100 md:size-16 md:text-3xl"
                    >
                      {d.label}
                    </Pressable>
                  </Pulse>
                </Shake>
              </Fade>
            </span>
          );
        })}
      </div>
    </div>
  );
}
