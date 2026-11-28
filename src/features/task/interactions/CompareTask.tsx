'use client';

import { useState } from 'react';

import { Pop, Pulse, Shake } from '@/components/motion';
import { NumberTile } from '@/components/NumberTile';
import { Pressable } from '@/components/Pressable';
import type { Visual } from '@/engine/types';
import { cn } from '@/lib/cn';

import { itemSize } from '../layout';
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
  const size = itemSize(Math.max(v.left.count, v.right.count));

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
              className="min-h-40 flex-1 flex-col gap-4 md:min-h-64"
              onClick={() => {
                setChosen(id);
                if (!onAnswer({ kind: 'choice', optionId: id })) {
                  addWrong(id);
                }
              }}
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
      {side('right')}
    </div>
  );
}
