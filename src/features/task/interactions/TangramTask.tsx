'use client';

import { DndContext, DragOverlay, type Modifier } from '@dnd-kit/core';
import { getEventCoordinates } from '@dnd-kit/utilities';
import { useMemo, useRef, useState, type CSSProperties } from 'react';

import { Pop, Pulse, Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { COLORS } from '@/content/sprites';
import {
  distanceToPolygon,
  fitKey,
  placedPoints,
  shapePoints,
  shapeSize,
  type Pt,
  type TanRot,
  type TanShape,
} from '@/content/tangram';
import { tangramDone, tangramHint, tangramStep } from '@/engine/tangram';
import type { Interaction, TanPlacement } from '@/engine/types';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { useKidSensors } from './dnd';
import { Draggable } from './Draggable';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'tangram' }> };
type Slot = Props['ia']['slots'][number];

/** Kraštas aplink siluetą (vienetais) — kad storas kontūras neapsikirptų. */
const PAD = 0.12;
/** Kiek toli nuo vietos (vienetais) dar „prisitraukia“: tempiant — figūros centras, spaudžiant — pirštas. */
const REACH_DRAG = 0.45;
const REACH_TAP = 0.2;

const toPoints = (pts: readonly Pt[]) => pts.map(([x, y]) => `${x},${y}`).join(' ');
const slotPts = (s: Slot) => placedPoints(s.shape, s.rot, s.x, s.y);

/** Tempiama figūra — centre po pirštu (ne kampu), kad būtų aišku, kur ją paleidi. */
const centerOnPointer: Modifier = ({
  activatorEvent,
  draggingNodeRect,
  overlayNodeRect,
  transform,
}) => {
  if (!activatorEvent || !draggingNodeRect || !overlayNodeRect) {
    return transform;
  }
  const p = getEventCoordinates(activatorEvent);
  if (!p) {
    return transform;
  }
  return {
    ...transform,
    x: transform.x + p.x - draggingNodeRect.left - overlayNodeRect.width / 2,
    y: transform.y + p.y - draggingNodeRect.top - overlayNodeRect.height / 2,
  };
};

/**
 * „Dėlionė iš figūrų“: pilkas siluetas, apačioje (gulsčiame telefone — šone) figūros. Tempk figūrą į siluetą
 * ARBA paspausk figūrą → vietą siluete. Tinka (`tangramStep`: telpa ir likusias dar galima sudėti — bet kaip, ne tik pagal kontūrus) — figūra „prisitraukia“; ne — sudreba ir
 * lieka padėkle. 🔄 (★★★★–★★★★★) pasuka pažymėtą figūrą 90°. Pagalba po 3 klaidų: pulsuoja tinkama figūra,
 * jos vieta nusidažo geltonai (ir 🔄, jei reikia pasukti). Sudėjus visas — paveikslėlis „iššoka“ (Pop).
 *
 * Dydžiai — per CSS kintamąjį `--u` (vieneto dydis ekrane): siluetas `w×h` vienetų, figūros padėkle — `--t` (≤ ½ vieneto),
 * kad visos tilptų, bet dydžių santykis (mažas / didelis kvadratas) išliktų.
 */
export function TangramTask({ task, ia, phase, hint, onAnswer, onStep }: Props) {
  const sensors = useKidSensors();
  const [placed, setPlaced] = useState<TanPlacement>({});
  const [rots, setRots] = useState<Record<string, TanRot>>(() =>
    Object.fromEntries(ia.pieces.map((p) => [p.id, p.rot])),
  );
  const [picked, setPicked] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [wrong, addWrong] = useWrongIds();
  const board = useRef<SVGSVGElement>(null);
  const done = phase !== 'task';

  const unplaced = ia.pieces.filter((p) => !placed[p.id]);
  const selected = picked && !placed[picked] ? picked : null;
  const shapeOf = (id: string) => ia.pieces.find((p) => p.id === id)!.shape;
  const help = useMemo(
    () => (hint && !done ? tangramHint(task, placed, selected) : null),
    [hint, done, task, placed, selected],
  );
  // 🔄 suka pažymėtą figūrą; pagalbos metu — ir pulsuojančią
  const rotTarget = selected ?? help?.piece ?? null;
  const rotateHint =
    !!help &&
    fitKey(shapeOf(help.piece), rots[help.piece]!) !== fitKey(shapeOf(help.piece), help.rot);

  /** Ekrano taškas → silueto vienetai. */
  const toBoard = (x: number, y: number): Pt | null => {
    const r = board.current?.getBoundingClientRect();
    if (!r || r.width === 0) {
      return null;
    }
    return [
      ((x - r.left) / r.width) * (ia.w + 2 * PAD) - PAD,
      ((y - r.top) / r.height) * (ia.h + 2 * PAD) - PAD,
    ];
  };

  /**
   * Bando padėti figūrą prie taško: tempiant — figūros centras čia (± REACH_DRAG), spaudžiant — figūra dengia
   * paspaustą tašką. Iš galimų padėčių (½ tinklelyje) — artimiausia, kurią priima `tangramStep`.
   * Netinka nė viena, o taškas ant silueto — klaida (sudreba); šalia silueto — nieko.
   */
  const tryPlace = (pieceId: string, pt: Pt | null, mode: 'drag' | 'tap') => {
    if (!pt || done) {
      return;
    }
    const shape = shapeOf(pieceId);
    const rot = rots[pieceId]!;
    const size = shapeSize(shape, rot);
    const cands: { x: number; y: number; d: number }[] = [];
    for (let y = 0; y <= ia.h - size.h + 1e-9; y += 0.5) {
      for (let x = 0; x <= ia.w - size.w + 1e-9; x += 0.5) {
        const d = Math.hypot(x + size.w / 2 - pt[0], y + size.h / 2 - pt[1]);
        const hit =
          mode === 'drag'
            ? d <= REACH_DRAG
            : distanceToPolygon(pt, placedPoints(shape, rot, x, y)) <= REACH_TAP;
        if (hit) {
          cands.push({ x, y, d });
        }
      }
    }
    const fit = cands
      .toSorted((a, b) => a.d - b.d)
      .find((c) => tangramStep(task, placed, pieceId, { x: c.x, y: c.y, rot }));
    if (!fit) {
      if (ia.slots.some((s) => distanceToPolygon(pt, slotPts(s)) <= REACH_TAP)) {
        onStep(false);
        addWrong(pieceId);
        setPicked(pieceId);
      }
      return;
    }
    onStep(true);
    setPicked(null);
    const next = { ...placed, [pieceId]: { x: fit.x, y: fit.y, rot } };
    setPlaced(next);
    if (tangramDone(task, next)) {
      onAnswer({ kind: 'tangram', placement: next });
    }
  };

  const rotate = () => {
    if (rotTarget && !done) {
      setPicked(rotTarget);
      setRots((r) => ({ ...r, [rotTarget]: ((r[rotTarget]! + 1) % 4) as TanRot }));
    }
  };

  const dragged = ia.pieces.find((p) => p.id === dragging);
  const vars = { '--w': ia.w + 2 * PAD, '--h': ia.h + 2 * PAD } as CSSProperties;

  // padėklo kvadratas — didžiausios figūros didesnė kraštinė (pasukus w ↔ h, tad max nesikeičia)
  const trayBox = Math.max(
    ...ia.pieces.map((p) => {
      const { w, h } = shapeSize(p.shape, p.rot);
      return Math.max(w, h);
    }),
  );

  return (
    <DndContext
      sensors={sensors}
      onDragStart={(e) => {
        setPicked(String(e.active.id));
        setDragging(String(e.active.id));
      }}
      onDragCancel={() => setDragging(null)}
      onDragEnd={(e) => {
        setDragging(null);
        const p = getEventCoordinates(e.activatorEvent);
        if (p) {
          tryPlace(String(e.active.id), toBoard(p.x + e.delta.x, p.y + e.delta.y), 'drag');
        }
      }}
    >
      <div
        style={vars}
        className={cn(
          'flex flex-1 flex-col items-center justify-center gap-4 md:gap-8 short:flex-row short:gap-6',
          // vieneto dydis: siluetas telpa į plotį ir į ~⅓ aukščio (likusi vieta — figūroms)
          // daug figūrų (3 eilės padėkle) — siluetas mažesnis
          ia.pieces.length + (ia.rotate ? 1 : 0) > 6
            ? '[--u:min(calc(84vw/var(--w)),calc(28dvh/var(--h)))]'
            : '[--u:min(calc(84vw/var(--w)),calc(34dvh/var(--h)))]',
          'md:[--u:min(calc(60vw/var(--w)),calc(40dvh/var(--h)))]',
          'short:[--u:min(calc(40vw/var(--w)),calc(54dvh/var(--h)))]',
          // padėklo vienetas: mažesnis, kad 7–8 figūros tilptų dviem eilėmis telefone
          '[--t:min(calc(var(--u)*0.45),7vw)] short:[--t:min(calc(var(--u)*0.45),4.5vw)]',
        )}
      >
        <Pop active={phase === 'correct'}>
          <svg
            ref={board}
            data-testid="tangram-board"
            viewBox={`${-PAD} ${-PAD} ${ia.w + 2 * PAD} ${ia.h + 2 * PAD}`}
            className="h-[calc(var(--u)*var(--h))] w-[calc(var(--u)*var(--w))] touch-none overflow-visible"
            onClick={(e) => selected && tryPlace(selected, toBoard(e.clientX, e.clientY), 'tap')}
            aria-hidden
          >
            {/* išorinis kontūras: storas apvadas po visomis vietomis, užpildas jį uždengia viduje */}
            {ia.slots.map((s) => (
              <polygon
                key={`o${s.id}`}
                points={toPoints(slotPts(s))}
                fill="none"
                stroke="var(--color-line)"
                strokeWidth={0.14}
                strokeLinejoin="round"
              />
            ))}
            {ia.slots.map((s) => (
              <polygon
                key={`f${s.id}`}
                data-slot={s.id}
                points={toPoints(slotPts(s))}
                fill="var(--color-muted-deep)"
                stroke="var(--color-muted-deep)"
                strokeWidth={0.03}
                strokeLinejoin="round"
              />
            ))}
            {ia.slots
              .filter((s) => s.lined)
              .map((s) => (
                <polygon
                  key={`l${s.id}`}
                  points={toPoints(slotPts(s))}
                  fill="none"
                  stroke="var(--color-surface)"
                  strokeWidth={0.05}
                  strokeDasharray="0.12 0.09"
                  strokeLinejoin="round"
                  pointerEvents="none"
                />
              ))}
            {/* pagalba: kur dėti pulsuojančią figūrą */}
            {help ? (
              <polygon
                data-testid="tangram-hint"
                points={toPoints(placedPoints(shapeOf(help.piece), help.rot, help.x, help.y))}
                fill="var(--color-hint)"
                stroke="var(--color-hint-deep)"
                strokeWidth={0.05}
                strokeLinejoin="round"
                pointerEvents="none"
              />
            ) : null}
            {Object.entries(placed).map(([pieceId, p]) => {
              const piece = ia.pieces.find((x) => x.id === pieceId)!;
              return (
                <polygon
                  key={`p${pieceId}`}
                  data-placed={pieceId}
                  points={toPoints(placedPoints(piece.shape, p.rot, p.x, p.y))}
                  fill={COLORS[piece.color].hex}
                  stroke="var(--color-line)"
                  strokeWidth={0.06}
                  strokeLinejoin="round"
                />
              );
            })}
          </svg>
        </Pop>

        <div
          className="flex max-w-full flex-wrap items-center justify-center gap-3 md:gap-5 short:max-w-[60vw] short:gap-2"
          data-testid="tangram-tray"
        >
          {/* visi padėklo mygtukai vienodo dydžio (founderis 2026-12-18): kvadratas pagal didžiausią figūrą,
              figūros tuo pačiu masteliu — dydžių skirtumas matosi */}
          {unplaced.map((p) => (
            <Draggable key={p.id} id={p.id} disabled={done}>
              <Shake tick={wrong.get(p.id) ?? 0}>
                <Pulse active={help?.piece === p.id}>
                  <Pressable
                    size="target"
                    tone={help?.piece === p.id ? 'hint' : p.id === selected ? 'primary' : 'surface'}
                    disabled={done}
                    data-piece={p.id}
                    aria-label="figūra"
                    onClick={() => setPicked((s) => (s === p.id ? null : p.id))}
                    className={cn(p.id === selected && '-translate-y-2 shadow-lift')}
                  >
                    <PieceSvg
                      shape={p.shape}
                      rot={rots[p.id]!}
                      color={p.color}
                      scale="tray"
                      box={trayBox}
                    />
                  </Pressable>
                </Pulse>
              </Shake>
            </Draggable>
          ))}
          {ia.rotate && unplaced.length > 0 ? (
            <Pulse active={rotateHint}>
              <Pressable
                size="target"
                tone={rotateHint ? 'hint' : 'surface'}
                disabled={done || !rotTarget}
                aria-label="pasukti"
                data-testid="tangram-rotate"
                onClick={rotate}
                className="text-4xl disabled:opacity-40 md:text-5xl"
              >
                🔄
              </Pressable>
            </Pulse>
          ) : null}
        </div>
        {/* tame pačiame apvalke — paveldi `--u` */}
        <DragOverlay dropAnimation={null} modifiers={[centerOnPointer]}>
          {dragged ? (
            <PieceSvg
              shape={dragged.shape}
              rot={rots[dragged.id]!}
              color={dragged.color}
              scale="board"
            />
          ) : null}
        </DragOverlay>
      </div>
    </DndContext>
  );
}

/**
 * Figūra: padėkle — `--t` mastelis, tempiant — tikras (kaip siluete).
 * `box` — padėkle figūra centruojama kvadrate `box×box` vienetų (visi mygtukai vienodi).
 */
function PieceSvg({
  shape,
  rot,
  color,
  scale,
  box,
}: {
  shape: TanShape;
  rot: TanRot;
  color: keyof typeof COLORS;
  scale: 'tray' | 'board';
  box?: number;
}) {
  const { w, h } = shapeSize(shape, rot);
  const unit = scale === 'tray' ? 'var(--t)' : 'var(--u)';
  const bw = box ?? w;
  const bh = box ?? h;
  return (
    <svg
      viewBox={`${-PAD - (bw - w) / 2} ${-PAD - (bh - h) / 2} ${bw + 2 * PAD} ${bh + 2 * PAD}`}
      style={{
        width: `calc(${unit} * ${bw + 2 * PAD})`,
        height: `calc(${unit} * ${bh + 2 * PAD})`,
      }}
      className="overflow-visible"
      aria-hidden
    >
      <polygon
        points={toPoints(shapePoints(shape, rot))}
        fill={COLORS[color].hex}
        stroke="var(--color-line)"
        strokeWidth={0.08}
        strokeLinejoin="round"
      />
    </svg>
  );
}
