'use client';

import { DndContext, DragOverlay, rectIntersection, useDroppable } from '@dnd-kit/core';
import { useState } from 'react';

import { ItemView } from '@/components/ItemView';
import { StaggerIn } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { isStepCorrect } from '@/engine/check';
import type { Interaction, Visual } from '@/engine/types';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { useKidSensors } from './dnd';
import { Draggable } from './Draggable';
import { OptionTile, type TileState } from './OptionTile';
import { ScatterField } from './ScatterField';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & {
  v: Extract<Visual, { kind: 'scatter' }>;
  ia: Extract<Interaction, { kind: 'sortToBins' }>;
};
type Bin = Props['ia']['bins'][number];

/**
 * Rūšiavimas į krepšelius: tempk objektą į krepšelį ARBA paspausk objektą → paspausk krepšelį.
 * Kiekvienas žingsnis tikrinamas iškart (isStepCorrect); teisingai — objektas lieka krepšelyje.
 */
export function SortToBinsTask({ task, v, ia, phase, hint, onAnswer, onStep }: Props) {
  const sensors = useKidSensors();
  const [placement, setPlacement] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [wrong, addWrong] = useWrongIds();
  const done = phase !== 'task';
  const sol = task.solution;
  const want = sol.kind === 'sortToBins' ? sol.placement : {};

  const unplaced = v.items.filter((e) => !placement[e.id]);
  /** pagalba: rodom vieną objektą (pažymėtą arba pirmą) ir jo krepšelį */
  const hintItem = hint ? (selected ?? unplaced[0]?.id ?? null) : null;

  const place = (itemId: string, binId: string) => {
    const ok = isStepCorrect(task, { itemId, binId });
    onStep(ok);
    setSelected(null);
    if (!ok) {
      addWrong(itemId);

      return;
    }
    const next = { ...placement, [itemId]: binId };
    setPlacement(next);
    if (v.items.every((e) => next[e.id])) {
      onAnswer({ kind: 'sortToBins', placement: next });
    }
  };

  const tapBin = (bin: Bin) => {
    if (selected) {
      place(selected, bin.id);
    } else {
      void audio.say(bin.label);
    }
  };

  const stateOf = (id: string): TileState =>
    id === selected ? 'selected' : id === hintItem ? 'hint' : 'idle';

  const dragged = v.items.find((e) => e.id === dragging);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={rectIntersection}
      onDragStart={(e) => {
        setSelected(null);
        setDragging(String(e.active.id));
      }}
      onDragCancel={() => setDragging(null)}
      onDragEnd={(e) => {
        setDragging(null);
        if (e.over) {
          place(String(e.active.id), String(e.over.id));
        }
      }}
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-2 max-[380px]:gap-0 short:gap-0">
        {v.read ? (
          // „Balsės ir priebalsės“: žodis, kurio raidės rūšiuojamos (pirmokas skaito pats)
          <span
            className="rounded-card border-chunky border-line bg-surface px-5 py-1 text-4xl leading-tight font-black tracking-wider text-ink max-[380px]:py-0 max-[380px]:text-3xl md:px-8 md:text-4xl short:py-0 short:text-xl"
            data-testid="read-word"
          >
            {v.read}
          </span>
        ) : null}
        <ScatterField
          items={v.items}
          layoutKey={task.id}
          render={({ id, item }) =>
            placement[id] ? (
              <span className="size-16 md:size-24" />
            ) : (
              <Draggable id={id} disabled={done}>
                <OptionTile
                  item={item}
                  size="free"
                  state={stateOf(id)}
                  shake={wrong.get(id) ?? 0}
                  disabled={done}
                  onClick={() => setSelected((s) => (s === id ? null : id))}
                  // 12+ daiktų ir krepšeliai — planšetėje gulsčiai didesni netelpa
                  // raidės — šriftu, mažesnės (kartu su žodžiu viršuje planšetėje gulsčiai turi tilpti)
                  itemClassName={
                    item.kind === 'letter'
                      ? 'size-10 text-4xl md:size-12 md:text-5xl'
                      : 'md:size-16'
                  }
                />
              </Draggable>
            )
          }
        />
      </div>
      <div className="flex flex-wrap content-center justify-center gap-2 pb-2 sm:gap-gutter-sm md:gap-gutter short:max-w-[45%] short:pb-0">
        {ia.bins.map((bin) => (
          <BinView
            key={bin.id}
            bin={bin}
            items={v.items.filter((e) => placement[e.id] === bin.id)}
            hint={hintItem !== null && want[hintItem] === bin.id}
            wide={ia.bins.length <= 2}
            disabled={done}
            onClick={() => tapBin(bin)}
          />
        ))}
      </div>
      <DragOverlay dropAnimation={null}>
        {dragged ? (
          <OptionTile item={dragged.item} size="free" state="selected" className="scale-110" />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

function BinView({
  bin,
  items,
  hint,
  wide,
  disabled,
  onClick,
}: {
  bin: Bin;
  items: Props['v']['items'];
  hint: boolean;
  /** tik 2 dėžės — telefone telpa platesnės (raidės dėžėje — po 3 eilutėje, ne po 2) */
  wide: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: bin.id, disabled });

  return (
    <div ref={setNodeRef} className="inline-flex">
      <Pressable
        size="card"
        tone={isOver ? 'primary' : hint ? 'hint' : 'surface'}
        disabled={disabled}
        onClick={onClick}
        className={cn(
          'min-h-24 w-[4.75rem] flex-col justify-start gap-1 p-1 sm:min-h-32 sm:w-36 sm:gap-2 sm:p-4 md:min-h-40 md:w-48 short:min-h-24 short:w-28 short:p-2',
          wide && 'w-32',
        )}
      >
        {bin.item ? (
          <ItemView
            item={bin.item}
            className={cn('size-10 md:size-16', wide && 'size-7 sm:size-10')}
          />
        ) : null}
        <span className="flex flex-wrap justify-center gap-1">
          {items.map((e) => (
            <StaggerIn key={e.id} index={0} total={1}>
              <ItemView
                item={e.item}
                // raidė („Balsės ir priebalsės“) — šriftas mažesnis, kad dėžėje tilptų 4–5
                className={cn(
                  'size-7 md:size-11',
                  e.item.kind === 'letter' && 'text-2xl leading-none md:text-4xl',
                )}
              />
            </StaggerIn>
          ))}
        </span>
      </Pressable>
    </div>
  );
}
