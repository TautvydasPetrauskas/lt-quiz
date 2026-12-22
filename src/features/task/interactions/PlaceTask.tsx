'use client';

import { DndContext, DragOverlay, pointerWithin, useDroppable } from '@dnd-kit/core';
import { useState } from 'react';

import { ItemView } from '@/components/ItemView';
import { Pulse } from '@/components/motion';
import { Sprite } from '@/components/Sprite';
import { FURNITURE } from '@/content/space';
import { isStepCorrect } from '@/engine/check';
import type { Interaction, Item } from '@/engine/types';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { useKidSensors } from './dnd';
import { Draggable } from './Draggable';
import { OptionTile, type TileState } from './OptionTile';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'place' }> };
type Spot = Props['ia']['spots'][number];

/**
 * „Kur padėti?“ — scena su baldais; vietos (ant, po, šalia, tarp) — punktyriniai ratukai.
 * Tempk daiktą į vietą ARBA paspausk vietą (kai daiktas vienas — jis jau „paimtas“; kai du — pirma paspausk daiktą).
 * Kiekvienas padėjimas tikrinamas iškart (isStepCorrect): teisingai — daiktas lieka vietoje, ne — sudreba ir grįžta.
 */
export function PlaceTask({ task, ia, phase, hint, onAnswer, onStep }: Props) {
  const sensors = useKidSensors();
  const [placement, setPlacement] = useState<Record<string, string>>({});
  const [picked, setPicked] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [wrong, addWrong] = useWrongIds();
  const done = phase !== 'task';
  const sol = task.solution;
  const want = sol.kind === 'sortToBins' ? sol.placement : {};

  const unplaced = ia.items.filter((e) => !placement[e.id]);
  // vienas likęs daiktas — paimtas savaime (užtenka paspausti vietą)
  const selected = picked ?? (unplaced.length === 1 ? unplaced[0]!.id : null);
  const hintItem = hint ? (selected ?? unplaced[0]?.id ?? null) : null;
  const hintSpot = hintItem ? want[hintItem] : undefined;
  const itemAt = (spotId: string) => ia.items.find((e) => placement[e.id] === spotId)?.item;

  const place = (itemId: string, spotId: string) => {
    if (Object.values(placement).includes(spotId)) {
      return;
    }
    const ok = isStepCorrect(task, { itemId, binId: spotId });
    onStep(ok);
    setPicked(null);
    if (!ok) {
      addWrong(itemId);
      return;
    }
    const next = { ...placement, [itemId]: spotId };
    setPlacement(next);
    if (ia.items.every((e) => next[e.id])) {
      onAnswer({ kind: 'sortToBins', placement: next });
    }
  };

  const tapSpot = (spot: Spot) => {
    if (selected) {
      place(selected, spot.id);
    }
  };

  const stateOf = (id: string): TileState =>
    id === selected && unplaced.length > 1 ? 'selected' : id === hintItem ? 'hint' : 'idle';
  const spotOf = (rel: Spot['rel'], ref: string) =>
    ia.spots.find((s) => s.rel === rel && s.ref === ref);
  const two = ia.furniture.length > 1;
  const dragged = ia.items.find((e) => e.id === dragging);

  const spotProps = (spot: Spot) => ({
    spot,
    item: itemAt(spot.id),
    hint: hintSpot === spot.id,
    disabled: done,
    onClick: () => tapSpot(spot),
  });

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={(e) => {
        setPicked(null);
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
      <div className="flex flex-1 flex-col items-center justify-center gap-4 md:gap-8 short:flex-row short:gap-6">
        <div className="flex items-end justify-center gap-1 sm:gap-3" data-testid="place-scene">
          {ia.furniture.map((f) => {
            const left = spotOf('left', f.id);
            const right = spotOf('right', f.id);
            const between = spotOf('between', f.id);
            const on = spotOf('on', f.id);
            const under = spotOf('under', f.id);
            const above = spotOf('above', f.id);
            const geo = FURNITURE.find((x) => x.sprite === f.sprite);
            return (
              <div
                key={f.id}
                // „virš“ vieta kyšo virš baldo — palikti jai vietos
                className={cn(
                  'flex items-end gap-1 sm:gap-3',
                  above && 'pt-14 md:pt-20 short:pt-10',
                )}
              >
                {left ? <SideSpot {...spotProps(left)} /> : null}
                <div
                  className={cn(
                    'relative shrink-0',
                    two
                      ? 'size-36 max-[380px]:size-28 sm:size-44 md:size-64 short:size-32'
                      : 'size-56 max-[380px]:size-48 md:size-80 short:size-40',
                  )}
                >
                  {/* po baldu padėtas daiktas — už baldo (kojos jį uždengia) */}
                  {under && itemAt(under.id) && geo ? (
                    <Anchored at={geo.under} size={geo.under.s} className="z-0">
                      <span className="size-full" data-spot={under.id} data-placed="true">
                        <ItemView item={itemAt(under.id)!} className="size-full" />
                      </span>
                    </Anchored>
                  ) : null}
                  <Sprite id={f.sprite} className="relative z-10 size-full" />
                  {on && geo ? (
                    <Anchored at={geo.on} className="z-20">
                      <SpotButton {...spotProps(on)} />
                    </Anchored>
                  ) : null}
                  {above && geo ? (
                    <Anchored at={geo.above} className="z-20">
                      <SpotButton {...spotProps(above)} />
                    </Anchored>
                  ) : null}
                  {under && geo && !itemAt(under.id) ? (
                    <Anchored at={geo.under} className="z-20">
                      <SpotButton {...spotProps(under)} />
                    </Anchored>
                  ) : null}
                </div>
                {right ? <SideSpot {...spotProps(right)} /> : null}
                {between ? <SideSpot {...spotProps(between)} /> : null}
              </div>
            );
          })}
        </div>
        <div
          className="flex min-h-20 items-center justify-center gap-4 md:min-h-28 md:gap-8"
          data-testid="place-tray"
        >
          {unplaced.map((e) => (
            <Draggable key={e.id} id={e.id} disabled={done}>
              <OptionTile
                item={e.item}
                size="target"
                state={stateOf(e.id)}
                shake={wrong.get(e.id) ?? 0}
                disabled={done}
                onClick={() => setPicked((s) => (s === e.id ? null : e.id))}
              />
            </Draggable>
          ))}
        </div>
      </div>
      <DragOverlay dropAnimation={null}>
        {dragged ? (
          <OptionTile item={dragged.item} size="target" state="selected" className="scale-110" />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

/** Vieta paveikslėlio viduje: centras `at` (dalimis), dydis ~⅖ baldo, bet ne mažiau nei taikinys. */
function Anchored({
  at,
  size = 0.38,
  className,
  children,
}: {
  at: { x: number; y: number };
  /** dalis baldo dydžio */
  size?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        'absolute flex min-h-14 min-w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center',
        className,
      )}
      style={{
        left: `${at.x * 100}%`,
        top: `${at.y * 100}%`,
        width: `${size * 100}%`,
        height: `${size * 100}%`,
      }}
    >
      {children}
    </span>
  );
}

type SpotViewProps = {
  spot: Spot;
  item: Item | undefined;
  hint: boolean;
  disabled: boolean;
  onClick: () => void;
};

/** Šalia baldo (kairėje, dešinėje, tarp) — ant „grindų“, baldo apačios lygyje. */
function SideSpot(props: SpotViewProps) {
  return (
    <span className="flex size-16 shrink-0 items-center justify-center sm:size-20 md:size-28">
      <SpotButton {...props} />
    </span>
  );
}

function SpotButton({ spot, item, hint, disabled, onClick }: SpotViewProps) {
  const { setNodeRef, isOver } = useDroppable({ id: spot.id, disabled: disabled || !!item });
  if (item) {
    return (
      <span
        ref={setNodeRef}
        className="flex size-full items-center justify-center"
        data-spot={spot.id}
        data-placed="true"
      >
        <ItemView item={item} className="size-full" />
      </span>
    );
  }
  return (
    <Pulse active={hint && !disabled} className="flex size-full items-center justify-center">
      <button
        ref={setNodeRef}
        type="button"
        aria-label="vieta"
        data-spot={spot.id}
        disabled={disabled}
        onClick={onClick}
        className={cn(
          'size-full min-h-14 min-w-14 rounded-full border-4 border-dashed transition-colors duration-100',
          isOver || hint ? 'border-hint-deep bg-hint/60' : 'border-ink-soft/60 bg-surface/50',
        )}
      />
    </Pulse>
  );
}
