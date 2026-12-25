'use client';

import { useState } from 'react';

import { AudioButton } from '@/components/AudioButton';
import { TrainEngine } from '@/components/TrainEngine';
import type { Interaction } from '@/engine/types';
import { actions } from '@/features/progress/store';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { VisualView } from '../visuals/VisualView';
import { OptionTile, type TileState } from './OptionTile';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'choice' }> };

/** Vaizdas viršuje, variantai apačioje. Paspaudus — atsakymas. */
export function ChoiceTask({ task, ia, phase, hint, mark, wrongTick, onAnswer }: Props) {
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

  if (ia.layout === 'train') {
    // Traukinukas: garvežys + vagonėliai, skaičiuojama nuo garvežio (founderis 2026-11-29).
    // options[0] — prie garvežio; garvežys dešinėje → visa eilė apverčiama.
    const right = ia.engineSide === 'right';
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className={cn('flex flex-nowrap items-end', right && 'flex-row-reverse')}>
          <TrainEngine
            facing={right ? 'right' : 'left'}
            className="h-14 w-10 md:h-28 md:w-24 short:h-20 short:w-16"
          />
          {ia.options.map((o) => (
            <div key={o.id} className={cn('flex items-end', right && 'flex-row-reverse')}>
              {/* sukabinimas */}
              <span aria-hidden className="mb-3 h-1.5 w-0.5 shrink-0 bg-line md:mb-6 md:w-3" />
              <div className="flex flex-col items-center">
                <OptionTile
                  item={o.item}
                  size="free"
                  state={stateOf(o.id)}
                  shake={wrong.get(o.id) ?? 0}
                  disabled={phase !== 'task'}
                  onClick={() => pick(o.id)}
                  className="p-1.5 md:p-2"
                  itemClassName="size-10 md:size-20 short:size-14"
                />
                {/* ratukai */}
                <span aria-hidden className="flex w-full justify-around">
                  <span className="size-3 rounded-full bg-ink md:size-5" />
                  <span className="size-3 rounded-full bg-ink md:size-5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (ia.layout === 'strip') {
    // „Kur suklydo?“: variantai patys yra dėsningumo eilė — tankiai, eilutėmis kaip knygoje
    return (
      <div className="flex flex-1 items-center justify-center">
        <div
          className="flex max-w-5xl flex-wrap content-center justify-center gap-2 md:gap-3"
          data-testid="strip"
        >
          {ia.options.map((o) => (
            <OptionTile
              key={o.id}
              item={o.item}
              size="free"
              state={stateOf(o.id)}
              shake={wrong.get(o.id) ?? 0}
              disabled={phase !== 'task'}
              onClick={() => pick(o.id)}
              className="p-1.5 md:p-2"
              itemClassName="size-12 md:size-20 short:size-11"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-1 items-center justify-center">
        {task.visual.kind === 'none' ? (
          <AudioButton speech={task.prompt} big beforeSay={() => actions.ensureSoundOn()} />
        ) : (
          <VisualView
            task={task}
            celebrate={phase === 'correct'}
            mark={mark}
            markTick={wrongTick}
          />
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
            // dydžių palyginimui paveikslėlis didesnis — 10 % skirtumas turi matytis
            itemClassName={
              o.item.kind === 'sprite' && o.item.scale !== undefined
                ? 'size-20 md:size-28 short:size-14'
                : o.item.kind === 'sprite' && o.item.price !== undefined
                  ? 'size-14 md:size-20 short:size-9'
                  : o.item.kind === 'flag'
                    ? 'h-14 w-24 md:h-24 md:w-40 short:h-10 short:w-16'
                    : o.item.kind === 'digital'
                      ? 'size-auto text-4xl whitespace-nowrap max-[380px]:text-3xl md:size-auto md:text-6xl short:size-auto short:text-3xl'
                      : o.item.kind === 'clock'
                        ? 'size-24 md:size-40 short:size-20'
                        : // kortelė — kad figūros aiškiai matytųsi
                          o.item.kind === 'card'
                          ? 'size-20 max-[380px]:size-16 md:size-32 short:size-20'
                          : // scena („KATĖ ANT LOVOS“): 4 plytelės 2×2 turi tilpti telefone gulsčiai
                            o.item.kind === 'scene' ||
                              o.item.kind === 'face' ||
                              o.item.kind === 'wasteBin' ||
                              o.item.kind === 'sky'
                            ? 'size-24 md:size-40 short:size-20'
                            : // skiemuo („MA“) — mažesnis šriftas, kad tilptų plytelėje
                              o.item.kind === 'letter' && o.item.value.length > 1
                              ? 'size-auto px-1 text-5xl md:size-auto md:text-7xl short:size-auto short:text-4xl'
                              : // žodis („Kur vardas?“) — plati plytelė, žodis vienoje eilutėje
                                o.item.kind === 'word'
                                ? 'size-auto px-2 whitespace-nowrap md:size-auto short:size-auto max-[380px]:text-xl'
                                : undefined
            }
          />
        ))}
      </div>
    </>
  );
}
