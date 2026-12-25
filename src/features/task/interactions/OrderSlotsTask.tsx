'use client';

import { useState } from 'react';

import { isStepCorrect } from '@/engine/check';
import type { Interaction } from '@/engine/types';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { Slot } from '../visuals/Slot';
import { VisualView } from '../visuals/VisualView';
import { OptionTile, type TileState } from './OptionTile';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'orderSlots' }> };

/**
 * Surikiuok: viršuje tuščios vietos □□□, apačioje objektai. Spaudi kitą teisingą — jis nukeliauja
 * į kitą tuščią vietą (kairėje pirmoji). Ne tas — sudreba. Pagalba po 3 klaidų — pulsuoja kitas teisingas.
 * Tik paspaudimai (be tempimo) — 5-mečiui patikimiau (kids-ux.md 7).
 */
export function OrderSlotsTask({ task, ia, phase, hint, onAnswer, onStep }: Props) {
  const [placed, setPlaced] = useState<string[]>([]);
  const [wrong, addWrong] = useWrongIds();
  const sol = task.solution;
  /** kuriame žingsnyje (placed.length) variantas paskutinį kartą buvo klaidingas */
  const [wrongAt, setWrongAt] = useState<ReadonlyMap<string, number>>(() => new Map());
  const order = sol.kind === 'order' ? sol.ids : [];
  const nextId = order[placed.length];
  const byId = new Map(ia.options.map((o) => [o.id, o]));

  const tap = (id: string) => {
    if (placed.includes(id)) {
      return;
    }
    const ok = isStepCorrect(task, { itemId: id, index: placed.length });
    onStep(ok);
    if (!ok) {
      addWrong(id);
      setWrongAt((m) => new Map(m).set(id, placed.length));
      return;
    }
    const next = [...placed, id];
    setPlaced(next);
    if (next.length === order.length) {
      onAnswer({ kind: 'order', ids: next });
    }
  };

  // pilkas tik dabartiniam žingsniui: per anksti paspaustas skiemuo (KAS prieš KIU) vėliau reikalingas —
  // po teisingo žingsnio vėl atrodo kaip visi (founderis 2026-12-18: „lyg nebūtų galima rinktis“)
  const stateOf = (id: string): TileState =>
    hint && id === nextId ? 'hint' : wrongAt.get(id) === placed.length ? 'wrong' : 'idle';
  // skiemenys („Sudėk žodį“) — tekstas, plotis pagal skiemenį; kitur — kvadratiniai paveikslėliai
  // žodžiai („Sudėliok sakinį“, 1 kl.) — kaip skiemenys, tik mažesnis šriftas ir vietos laužiasi į kelias eilutes
  const words = ia.options.some((o) => o.item.kind === 'word');
  const syllables = words || ia.options.some((o) => o.item.kind === 'letter');
  // size-auto: plotis pagal skiemenį (KRIAU), ne kvadratas — kitaip raidės išlenda
  const big = words
    ? 'size-auto px-1 text-2xl max-[380px]:text-xl md:size-auto md:text-4xl short:size-auto short:text-xl'
    : syllables
      ? 'size-auto px-1 text-4xl md:size-auto md:text-6xl short:size-auto short:text-3xl'
      : 'size-16 md:size-24 short:size-12';

  return (
    <>
      <div
        className={cn(
          'flex min-w-0 flex-1 flex-col items-center justify-center gap-gutter-sm md:gap-gutter short:flex-row',
          task.visual.kind === 'story' && 'short:flex-col',
        )}
      >
        {task.visual.kind !== 'none' && <VisualView task={task} />}
        <div
          className={cn(
            'flex items-center justify-center gap-gutter-sm md:gap-gutter',
            words && 'max-w-full flex-wrap gap-2 md:gap-3',
          )}
          data-testid="slots"
        >
          {order.map((_, i) => {
            const o = placed[i] ? byId.get(placed[i]) : undefined;
            return (
              <Slot
                key={i}
                filled={o?.item}
                hint={hint && i === placed.length}
                wide={syllables}
                className={syllables ? 'md:h-28' : 'md:size-36'}
                itemClassName={big}
              />
            );
          })}
        </div>
      </div>
      <div className="flex flex-wrap content-center justify-center gap-gutter-sm pb-2 md:gap-gutter short:pb-0">
        {ia.options.map((o) =>
          placed.includes(o.id) ? (
            // vieta lieka — kiti objektai nepašoka
            <span key={o.id} className="invisible" aria-hidden>
              <OptionTile item={o.item} itemClassName={big} />
            </span>
          ) : (
            <OptionTile
              key={o.id}
              item={o.item}
              state={stateOf(o.id)}
              shake={wrong.get(o.id) ?? 0}
              disabled={phase !== 'task'}
              onClick={() => tap(o.id)}
              itemClassName={big}
            />
          ),
        )}
      </div>
    </>
  );
}
