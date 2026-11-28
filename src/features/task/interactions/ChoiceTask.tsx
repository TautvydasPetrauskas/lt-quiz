'use client';

import { useState } from 'react';

import { AudioButton } from '@/components/AudioButton';
import type { Interaction } from '@/engine/types';
import { actions } from '@/features/progress/store';

import type { TaskViewProps } from '../types';
import { VisualView } from '../visuals/VisualView';
import { OptionTile, type TileState } from './OptionTile';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'choice' }> };

/** Vaizdas viršuje, variantai apačioje. Paspaudus — atsakymas. */
export function ChoiceTask({ task, ia, phase, hint, onAnswer }: Props) {
  const [wrong, addWrong] = useWrongIds();
  const [chosen, setChosen] = useState<string | null>(null);
  const sol = task.solution;
  const correctId = sol.kind === 'choice' ? sol.optionId : null;

  const stateOf = (id: string): TileState => {
    if (phase === 'correct' && id === chosen) {
      return 'correct';
    }
    if (hint && id === correctId) {
      return 'hint';
    }

    return wrong.has(id) ? 'wrong' : 'idle';
  };

  const pick = (id: string) => {
    setChosen(id);
    if (!onAnswer({ kind: 'choice', optionId: id })) {
      addWrong(id);
    }
  };

  return (
    <>
      <div className="flex flex-1 items-center justify-center">
        {task.visual.kind === 'none' ? (
          <AudioButton speech={task.prompt} big beforeSay={() => actions.ensureSoundOn()} />
        ) : (
          <VisualView task={task} celebrate={phase === 'correct'} />
        )}
      </div>
      <div className="flex flex-wrap content-center justify-center gap-gutter-sm pb-2 md:gap-gutter short:max-w-[45%] short:pb-0">
        {ia.options.map((o) => (
          <OptionTile
            key={o.id}
            item={o.item}
            state={stateOf(o.id)}
            shake={wrong.get(o.id) ?? 0}
            disabled={phase !== 'task'}
            onClick={() => pick(o.id)}
            className={task.visual.kind === 'none' ? 'md:min-h-36 md:min-w-36' : undefined}
          />
        ))}
      </div>
    </>
  );
}
