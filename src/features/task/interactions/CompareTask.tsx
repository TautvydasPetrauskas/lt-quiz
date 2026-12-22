'use client';

import { useState } from 'react';

import { Pop, Pulse, Shake } from '@/components/motion';
import { NumberTile } from '@/components/NumberTile';
import { Pressable } from '@/components/Pressable';
import type { Visual } from '@/engine/types';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { ItemGroup } from '../visuals/ItemGroup';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { v: Extract<Visual, { kind: 'compare' }> };

/** „Kur daugiau?“ — pačios grupės yra mygtukai (choice: 'left' / 'right'). */
export function CompareTask({ task, v, phase, hint, onAnswer }: Props) {
  const [wrong, addWrong] = useWrongIds();
  const [chosen, setChosen] = useState<string | null>(null);
  const sol = task.solution;
  const correctId = sol.kind === 'choice' ? sol.optionId : null;
  // dvi grupės greta — vienu dydžiu mažiau nei viena grupė (iPad stačiai 2×10 netilpo į plotį)
  const max = Math.max(v.left.count, v.right.count);
  const size =
    max > 10
      ? 'size-8 md:size-10 lg:size-11'
      : max > 5
        ? 'size-10 md:size-12 lg:size-14'
        : 'size-12 md:size-16 lg:size-24';

  const hasEqual =
    task.interaction.kind === 'choice' && task.interaction.options.some((o) => o.id === 'equal');
  const toneOf = (id: string) =>
    phase === 'correct' && chosen === id
      ? 'correct'
      : hint && correctId === id
        ? 'hint'
        : wrong.has(id)
          ? 'muted'
          : 'surface';
  const choose = (id: string) => {
    setChosen(id);
    if (!onAnswer({ kind: 'choice', optionId: id })) {
      addWrong(id);
    }
  };

  // „Po lygiai“ — apvalus „=“ tarp grupių (balsas klausia „O gal po lygiai?“)
  const equal = () => {
    const tone = toneOf('equal');
    return (
      <Shake key="equal" tick={wrong.get('equal') ?? 0} className="flex justify-center">
        <Pulse active={tone === 'hint'}>
          <Pop active={tone === 'correct'}>
            <Pressable
              size="target"
              tone={tone}
              disabled={phase !== 'task'}
              data-option="equal"
              aria-label="Po lygiai"
              className="rounded-full text-number-sm md:text-number"
              onClick={() => choose('equal')}
            >
              =
            </Pressable>
          </Pop>
        </Pulse>
      </Shake>
    );
  };

  const side = (id: 'left' | 'right') => {
    const g = v[id];
    const tone =
      phase === 'correct' && chosen === id
        ? 'correct'
        : hint && correctId === id
          ? 'hint'
          : wrong.has(id)
            ? 'muted'
            : 'surface';

    return (
      <Shake key={id} tick={wrong.get(id) ?? 0} className="flex flex-1">
        <Pulse active={tone === 'hint'} className="flex flex-1">
          <Pop active={tone === 'correct'} className="flex flex-1">
            <Pressable
              size="card"
              tone={tone}
              disabled={phase !== 'task'}
              className="min-h-40 flex-1 flex-col gap-4 md:min-h-64 short:min-h-0 short:gap-1 short:p-2"
              onClick={() => choose(id)}
            >
              <ItemGroup item={g.item} count={g.count} size={size} />
              {v.showNumbers ? (
                <NumberTile value={g.count} className={cn('text-number-sm md:text-number')} />
              ) : null}
            </Pressable>
          </Pop>
        </Pulse>
      </Shake>
    );
  };

  return (
    <div className="flex flex-1 flex-col items-stretch justify-center gap-gutter-sm sm:flex-row sm:items-center md:gap-gutter">
      {side('left')}
      {hasEqual ? equal() : null}
      {side('right')}
    </div>
  );
}
