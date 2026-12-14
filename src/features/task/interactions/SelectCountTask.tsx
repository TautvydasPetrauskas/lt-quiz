'use client';

import { useState } from 'react';

import { Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { isStepCorrect } from '@/engine/check';
import type { Interaction, Visual } from '@/engine/types';

import type { TaskViewProps } from '../types';
import { CheckIcon } from './CheckIcon';
import { OptionTile, type TileState } from './OptionTile';
import { ScatterField } from './ScatterField';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & {
  v: Extract<Visual, { kind: 'scatter' }>;
  ia: Extract<Interaction, { kind: 'selectCount' }>;
};

/**
 * „Paspausk keturis obuolius.“ Paspaudus objektas pakyla (pažymėtas), paspaudus dar kartą — nuimamas.
 * Ne tos rūšies — sudreba (žingsnio klaida). ✓ — atsakymas; per mažai / per daug → „bandyk dar“,
 * pažymėjimai lieka, vaikas taiso. Pagalba po 3 klaidų — pulsuoja tiek tinkamų, kiek reikia.
 */
export function SelectCountTask({ task, v, ia, phase, hint, onAnswer, onStep }: Props) {
  const [picked, setPicked] = useState<string[]>([]);
  const [wrong, addWrong] = useWrongIds();
  const [doneShake, setDoneShake] = useState(0);
  const sol = task.solution;
  const valid = sol.kind === 'selectCount' ? sol.validIds : [];

  const tap = (id: string) => {
    if (picked.includes(id)) {
      setPicked(picked.filter((x) => x !== id));
      return;
    }
    if (!isStepCorrect(task, { itemId: id })) {
      onStep(false);
      addWrong(id);
      return;
    }
    setPicked([...picked, id]);
  };

  const done = () => {
    if (!onAnswer({ kind: 'selectCount', selectedIds: picked })) {
      setDoneShake((n) => n + 1);
    }
  };

  // pagalba: jau pažymėti tinkami + kiti tinkami, kol bus `count`
  const hintIds = hint
    ? [...picked, ...valid.filter((id) => !picked.includes(id))].slice(0, ia.count)
    : [];

  const stateOf = (id: string): TileState => {
    if (picked.includes(id)) {
      return phase === 'correct' ? 'correct' : 'selected';
    }
    if (hintIds.includes(id)) {
      return 'hint';
    }
    return wrong.has(id) ? 'wrong' : 'idle';
  };

  return (
    <>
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
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm pb-2 md:gap-gutter short:pb-0">
        {v.read ? (
          // „Perskaityk ir paspausk“: frazė skaitymui (balsas jos nesako), šalia ✓ — kad tilptų gulsčiai
          <span
            className="rounded-card border-chunky border-line bg-surface px-5 py-1 text-4xl leading-tight font-black tracking-wider text-ink md:px-8 md:text-5xl short:py-0 short:text-3xl"
            data-testid="read-word"
          >
            {v.read}
          </span>
        ) : null}
        <Shake tick={doneShake}>
          <Pressable
            tone={picked.length > 0 ? 'correct' : 'muted'}
            disabled={phase !== 'task' || picked.length === 0}
            onClick={done}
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
