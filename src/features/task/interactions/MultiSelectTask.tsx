'use client';

import { useState } from 'react';

import { isStepCorrect } from '@/engine/check';
import type { Visual } from '@/engine/types';

import type { TaskViewProps } from '../types';
import { OptionTile, type TileState } from './OptionTile';
import { ScatterField } from './ScatterField';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { v: Extract<Visual, { kind: 'scatter' }> };

/**
 * „Rask visus trikampius“: spaudinėk objektus. Teisingas lieka pažymėtas (✓ spalva),
 * klaidingas — pilkšvas. Kai visi rasti — atsakymas.
 */
export function MultiSelectTask({ task, v, phase, hint, onAnswer, onStep }: Props) {
  const [picked, setPicked] = useState<string[]>([]);
  const [wrong, addWrong] = useWrongIds();
  const sol = task.solution;
  const targets = sol.kind === 'multiSelect' ? sol.ids : [];

  const tap = (id: string) => {
    if (picked.includes(id)) {
      return;
    }
    const ok = isStepCorrect(task, { itemId: id });
    onStep(ok);
    if (!ok) {
      addWrong(id);

      return;
    }
    const next = [...picked, id];
    setPicked(next);
    if (targets.every((t) => next.includes(t))) {
      onAnswer({ kind: 'multiSelect', selectedIds: next });
    }
  };

  const stateOf = (id: string): TileState => {
    if (picked.includes(id)) {
      return 'correct';
    }
    if (hint && targets.includes(id)) {
      return 'hint';
    }

    return wrong.has(id) ? 'wrong' : 'idle';
  };

  return (
    <div className="flex flex-1 items-center justify-center">
      <ScatterField
        items={v.items}
        layoutKey={task.id}
        render={({ id, item }) => (
          <OptionTile
            item={item}
            size="free"
            state={stateOf(id)}
            shake={wrong.get(id) ?? 0}
            disabled={phase !== 'task'}
            onClick={() => tap(id)}
          />
        )}
      />
    </div>
  );
}
