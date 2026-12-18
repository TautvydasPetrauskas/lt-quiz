'use client';

import { useState } from 'react';

import { Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { dayNameSpeech } from '@/engine/generators/weekdays';
import type { Interaction } from '@/engine/types';
import { audio } from '@/lib/audio';

import type { TaskViewProps } from '../types';
import { CheckIcon } from './CheckIcon';
import { OptionTile, type TileState } from './OptionTile';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'choice' }> };

/**
 * „Savaitės dienos“: 7 spalvoti vagonėliai iš eilės (pirmadienis kairėje). Vaikas neskaito — paspaudus vagonėlį
 * balsas pasako dienos pavadinimą ir vagonėlis pakyla (pažymėtas); ✓ — atsakymas. Taip galima „paklausyti“
 * dienų be baudos, o klaida skaičiuojama tik paspaudus ✓. Siaurame ekrane — 4 + 3 (skaitymo tvarka).
 */
export function WeekTask({ task, ia, phase, hint, onAnswer }: Props) {
  const [wrong, addWrong] = useWrongIds();
  const [selected, setSelected] = useState<string | null>(null);
  const [doneShake, setDoneShake] = useState(0);
  const sol = task.solution;
  const correctId = sol.kind === 'choice' ? sol.optionId : null;

  const stateOf = (id: string): TileState => {
    if (id === selected) {
      return phase === 'correct' ? 'correct' : 'selected';
    }
    if (hint && id === correctId) {
      return 'hint';
    }
    return wrong.has(id) ? 'wrong' : 'idle';
  };

  const tap = (id: string, day: number) => {
    setSelected(id);
    void audio.say(dayNameSpeech(day));
  };

  const done = () => {
    if (!selected) {
      return;
    }
    if (!onAnswer({ kind: 'choice', optionId: selected })) {
      addWrong(selected);
      setDoneShake((n) => n + 1);
      setSelected(null);
    }
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-gutter-sm md:gap-gutter">
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7 md:gap-3" data-testid="week">
        {ia.options.map((o) => (
          <div key={o.id} className="flex flex-col items-center gap-1">
            {ia.marked ? (
              // rodyklė virš dienos, apie kurią klausiama (L1)
              <svg
                viewBox="0 0 20 20"
                aria-hidden
                className={
                  o.id === ia.marked
                    ? 'size-6 md:size-8 short:size-5'
                    : 'invisible size-6 md:size-8 short:size-5'
                }
                data-testid={o.id === ia.marked ? 'week-marker' : undefined}
              >
                <path
                  d="M10 18 L3 9 H7.5 V2 H12.5 V9 H17 Z"
                  fill="var(--color-primary)"
                  stroke="var(--color-line)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            ) : null}
            <OptionTile
              item={o.item}
              size="free"
              state={stateOf(o.id)}
              shake={wrong.get(o.id) ?? 0}
              disabled={phase !== 'task'}
              onClick={() => tap(o.id, o.item.kind === 'day' ? o.item.day : 0)}
              className="p-1 md:p-2"
              itemClassName="size-14 max-[400px]:size-12 md:size-16 lg:size-20 short:size-11"
            />
          </div>
        ))}
      </div>
      <Shake tick={doneShake}>
        <Pressable
          tone={selected ? 'correct' : 'muted'}
          disabled={phase !== 'task' || !selected}
          onClick={done}
          aria-label="Gatava"
          data-testid="week-done"
          className="disabled:opacity-60"
        >
          <CheckIcon className="size-12 md:size-16" />
        </Pressable>
      </Shake>
    </div>
  );
}
