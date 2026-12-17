'use client';

import { DndContext, DragOverlay, rectIntersection, useDroppable } from '@dnd-kit/core';
import { useState } from 'react';

import type { Interaction, Item } from '@/engine/types';

import type { TaskViewProps } from '../types';
import { Slot } from '../visuals/Slot';
import { VisualView } from '../visuals/VisualView';
import { useKidSensors } from './dnd';
import { Draggable } from './Draggable';
import { OptionTile, type TileState } from './OptionTile';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'dragToSlot' }> };

const SLOT_ID = 'slot';

function DropSlot({ filled, hint }: { filled?: Item; hint: boolean }) {
  const { setNodeRef, isOver } = useDroppable({ id: SLOT_ID });

  return (
    <span ref={setNodeRef} className="inline-flex">
      <Slot filled={filled} over={isOver} hint={hint} />
    </span>
  );
}

/** Įtempk variantą į □ — arba tiesiog paspausk jį (tada „nuskrenda“ į □). */
export function DragToSlotTask({ task, ia, phase, hint, help = false, onAnswer }: Props) {
  const sensors = useKidSensors();
  const [wrong, addWrong] = useWrongIds();
  const [dragging, setDragging] = useState<string | null>(null);
  const sol = task.solution;
  const correctId = sol.kind === 'dragToSlot' ? sol.optionId : null;
  const done = phase !== 'task';
  const filled = done ? ia.options.find((o) => o.id === correctId)?.item : undefined;

  const submit = (id: string) => {
    if (!onAnswer({ kind: 'dragToSlot', optionId: id })) {
      addWrong(id);
    }
  };

  const stateOf = (id: string): TileState => {
    if (done && id === correctId) {
      return 'correct';
    }
    if (hint && id === correctId) {
      return 'hint';
    }

    return wrong.has(id) ? 'wrong' : 'idle';
  };

  const dragged = ia.options.find((o) => o.id === dragging);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={rectIntersection}
      onDragStart={(e) => setDragging(String(e.active.id))}
      onDragCancel={() => setDragging(null)}
      onDragEnd={(e) => {
        setDragging(null);
        if (e.over?.id === SLOT_ID) {
          submit(String(e.active.id));
        }
      }}
    >
      <div className="flex flex-1 items-center justify-center">
        <VisualView
          task={task}
          celebrate={done}
          help={help}
          slot={<DropSlot filled={filled} hint={hint} />}
        />
      </div>
      <div className="flex flex-wrap content-center justify-center gap-gutter-sm pb-2 md:gap-gutter short:max-w-[45%] short:pb-0">
        {ia.options.map((o) => (
          <Draggable key={o.id} id={o.id} disabled={done}>
            <OptionTile
              item={o.item}
              state={stateOf(o.id)}
              shake={wrong.get(o.id) ?? 0}
              disabled={done}
              onClick={() => submit(o.id)}
              className={done && o.id === correctId ? 'opacity-0' : undefined}
            />
          </Draggable>
        ))}
      </div>
      <DragOverlay dropAnimation={null}>
        {dragged ? <OptionTile item={dragged.item} state="selected" className="scale-110" /> : null}
      </DragOverlay>
    </DndContext>
  );
}
