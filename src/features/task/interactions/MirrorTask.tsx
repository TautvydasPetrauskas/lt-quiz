'use client';

import {
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

import { Pop, Pulse, Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { COLORS, type ColorId } from '@/content/sprites';
import { cubeLanding, inMirrorFill, mirrorDone, mirrorStep } from '@/engine/check';
import type { Interaction } from '@/engine/types';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'mirror' }> };
type Cells = readonly (ColorId | null)[];

/** Matavimai išdėstymui (ne tokenai — skaičiuojamas langelio dydis): tarpas tarp langelių, ašies juosta, paletė. */
const GAP = 4; // gap-1
const AXIS = 16; // w-4 / h-4
const SWATCH = { sm: 56, md: 80 }; // size-14 / md:size-20
const MIN_CELL = 56;
const MAX_CELL = { sm: 64, md: 80 };

/**
 * „Simetrija“: tinklelis su ašimi (stora punktyrinė linija). Pavyzdinė pusė nuspalvinta, kitą vaikas spalvina
 * veidrodžiu: (spalva paletėje →) langelis. Teisingas → nusidažo; ne ta vieta / spalva → sudreba (kids-ux.md 3).
 * Kubeliai: spaudžiamas stulpelis — kubelis krenta į viršų bokšto. Viską padarius — atsakymas (`checkAnswer`).
 * Pagalba po 3 klaidų — pulsuoja kitas reikalingas langelis / stulpelis (ir spalva, jei pasirinkta kita).
 *
 * Langelio dydis skaičiuojamas pagal laisvą vietą (≥ 56 px). Jei platus tinklelis netelpa (telefonas stačiai) —
 * rodomas pasuktas: vertikali ašis tampa horizontali (simetrija ta pati, indeksai — tie patys). Kubeliai nesukami.
 */
export function MirrorTask({ task, ia, phase, hint, onAnswer, onStep }: Props) {
  const [painted, setPainted] = useState<Cells>(ia.cells);
  const [color, setColor] = useState<ColorId>(ia.colors[0]!);
  const [wrong, addWrong] = useWrongIds();
  const [last, setLast] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  const view = useFit(box, ia);
  const sol = task.solution.kind === 'mirror' ? task.solution.cells : [];
  const done = phase !== 'task';
  const palette = ia.colors.length > 1;

  // pagalba: kitas reikalingas langelis (kubeliuose — žemiausias nepastatytas)
  const need = (i: number) =>
    inMirrorFill(ia, i) && (sol[i] ?? null) !== null && (painted[i] ?? null) === null;
  const hintCell = !hint
    ? -1
    : ia.cubes
      ? (Array.from({ length: ia.cols }, (_, c) => cubeLanding(ia, painted, c)).find(
          (i) => i >= 0 && need(i),
        ) ?? -1)
      : sol.findIndex((_, i) => need(i));
  const hintColor = hintCell >= 0 ? sol[hintCell]! : null;

  /** `cell` -1 — kubelis netelpa (stulpelis pilnas): irgi klaida */
  const put = (cell: number, key: string) => {
    if (done) {
      return;
    }
    const ok = cell >= 0 && mirrorStep(task, cell, color);
    onStep(ok);
    if (!ok) {
      addWrong(key);
      return;
    }
    const next = painted.map((c, i) => (i === cell ? color : c));
    setPainted(next);
    setLast(cell);
    if (mirrorDone(task, next)) {
      onAnswer({ kind: 'mirror', cells: next });
    }
  };

  const style = { '--cell': `${view?.cell ?? MIN_CELL}px` } as CSSProperties;

  return (
    <div ref={box} className="relative min-h-0 min-w-0 flex-1 self-stretch">
      {view && (
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center gap-4',
            view.paletteSide ? 'flex-row' : 'flex-col',
          )}
          style={style}
        >
          <div
            className={cn('flex', view.axis === 'vertical' ? 'flex-row' : 'flex-col')}
            data-testid="mirror"
            data-transposed={view.transposed}
          >
            {[0, 1].map((half) => (
              <Half
                key={half}
                half={half}
                axisLine={half === 1 && !ia.hideModel}
                view={view}
                ia={ia}
                render={(i) =>
                  !inMirrorFill(ia, i) ? (
                    <ModelCell color={ia.cells[i] ?? null} />
                  ) : ia.cubes ? null : (
                    <Shake tick={wrong.get(String(i)) ?? 0}>
                      <Pulse active={i === hintCell && !done}>
                        <Pop active={last === i}>
                          <Pressable
                            size="free"
                            tone={i === hintCell ? 'hint' : 'surface'}
                            tapSound={!done}
                            disabled={done || (painted[i] ?? null) !== null}
                            onClick={() => put(i, String(i))}
                            data-cell={i}
                            data-option-state={
                              (painted[i] ?? null) !== null
                                ? 'correct'
                                : i === hintCell
                                  ? 'hint'
                                  : wrong.has(String(i))
                                    ? 'wrong'
                                    : 'idle'
                            }
                            aria-label={painted[i] ? COLORS[painted[i]].label : 'Tuščias langelis'}
                            className="size-(--cell) rounded-lg disabled:opacity-100"
                            style={
                              painted[i] ? { backgroundColor: COLORS[painted[i]].hex } : undefined
                            }
                          >
                            {/* pagalba: kokios spalvos čia reikia (geltonas fonas — ne spalva) */}
                            {i === hintCell && hintColor && (
                              <span
                                aria-hidden
                                className="size-1/2 rounded-full border-chunky border-line"
                                style={{ backgroundColor: COLORS[hintColor].hex }}
                              />
                            )}
                          </Pressable>
                        </Pop>
                      </Pulse>
                    </Shake>
                  )
                }
                column={(c) =>
                  ia.cubes && inMirrorFill(ia, c) ? (
                    <Shake key={c} tick={wrong.get(`col${c}`) ?? 0}>
                      <Pulse active={hintCell >= 0 && hintCell % ia.cols === c && !done}>
                        <Pressable
                          size="free"
                          tone={hintCell >= 0 && hintCell % ia.cols === c ? 'hint' : 'surface'}
                          disabled={done}
                          onClick={() => put(cubeLanding(ia, painted, c), `col${c}`)}
                          data-col={c}
                          data-cubes={
                            painted.filter((x, i) => x !== null && i % ia.cols === c).length
                          }
                          aria-label="Stulpelis"
                          className="flex-col justify-end gap-1 rounded-lg disabled:opacity-100"
                        >
                          {Array.from({ length: ia.rows }, (_, r) => {
                            const i = r * ia.cols + c;
                            return (
                              <Pop key={r} active={last === i}>
                                <Cube color={painted[i] ?? null} slot />
                              </Pop>
                            );
                          })}
                        </Pressable>
                      </Pulse>
                    </Shake>
                  ) : null
                }
              />
            ))}
          </div>

          {palette && (
            <div
              className={cn('flex gap-4 short:gap-2', view.paletteSide ? 'flex-col' : 'flex-row')}
              data-testid="palette"
            >
              {ia.colors.map((c) => (
                <Pulse key={c} active={hintColor === c && color !== c && !done}>
                  <Pressable
                    size="free"
                    tone="surface"
                    disabled={done}
                    onClick={() => setColor(c)}
                    aria-label={COLORS[c].label}
                    aria-pressed={color === c}
                    data-color={c}
                    className={cn(
                      'size-14 rounded-full disabled:opacity-100 md:size-20',
                      color === c && 'scale-110 outline-4 outline-offset-4 outline-line',
                    )}
                    style={{ backgroundColor: COLORS[c].hex }}
                  />
                </Pulse>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

type View = {
  cell: number;
  /** rodoma ašis (pasukus — kita nei užduotyje) */
  axis: 'vertical' | 'horizontal';
  transposed: boolean;
  paletteSide: boolean;
};

/** Viena pusė: tinklelis (ir ašies linija prieš antrą pusę). Kubeliuose spalvinama pusė — stulpelių mygtukai. */
function Half({
  half,
  axisLine,
  view,
  ia,
  render,
  column,
}: {
  half: number;
  axisLine: boolean;
  view: View;
  ia: Props['ia'];
  render: (i: number) => ReactNode;
  column: (c: number) => ReactNode;
}) {
  // rodomas tinklelis: pasuktame eilutės ↔ stulpeliai
  const rows = view.transposed ? ia.cols : ia.rows;
  const cols = view.transposed ? ia.rows : ia.cols;
  const src = (r: number, c: number) => (view.transposed ? c * ia.cols + r : r * ia.cols + c);
  const vertical = view.axis === 'vertical';
  const rs = vertical ? [0, rows] : half === 0 ? [0, rows / 2] : [rows / 2, rows];
  const cs = vertical ? (half === 0 ? [0, cols / 2] : [cols / 2, cols]) : [0, cols];
  const colIdx = Array.from({ length: cs[1]! - cs[0]! }, (_, k) => cs[0]! + k);
  const rowIdx = Array.from({ length: rs[1]! - rs[0]! }, (_, k) => rs[0]! + k);
  const fillHalf = inMirrorFill(ia, src(rowIdx[0]!, colIdx[0]!));
  // „be pavyzdžio“ (vėliava ★★★★★) — pavyzdžio pusė nerodoma, vaikas spalvina iš atminties
  if (ia.hideModel && !fillHalf) {
    return null;
  }

  return (
    <>
      {axisLine &&
        (ia.copy ? (
          // „Kopijuok tinklelyje“: ne veidrodis — tarp pusių rodyklė „→“ (pasukus — „↓“), ne ašis
          <div
            aria-hidden
            data-testid="copy-arrow"
            className={cn(
              'flex items-center justify-center text-3xl font-black text-ink-soft',
              vertical ? 'w-4 self-stretch' : 'h-4 self-stretch',
            )}
          >
            {vertical ? '→' : '↓'}
          </div>
        ) : (
          <div
            aria-hidden
            className={cn(
              'flex items-center justify-center',
              vertical ? 'w-4 self-stretch' : 'h-4 self-stretch',
            )}
          >
            <div
              className={cn(
                'border-dashed border-line',
                vertical ? 'h-full border-l-4' : 'w-full border-t-4',
              )}
            />
          </div>
        ))}
      {ia.cubes ? (
        // kubeliai: stulpeliai iš apačios
        <div className="flex gap-1">
          {colIdx.map((c) =>
            fillHalf ? (
              column(c)
            ) : (
              <div
                key={c}
                className="flex flex-col justify-end gap-1 border-chunky border-transparent"
              >
                {rowIdx.map((r) => (
                  <Cube key={r} color={ia.cells[src(r, c)] ?? null} />
                ))}
              </div>
            ),
          )}
        </div>
      ) : (
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: `repeat(${colIdx.length}, var(--cell))` }}
        >
          {rowIdx.flatMap((r) =>
            colIdx.map((c) => (
              <span key={`${r}:${c}`} className="inline-flex">
                {render(src(r, c))}
              </span>
            )),
          )}
        </div>
      )}
    </>
  );
}

/** Pavyzdinės pusės langelis: spalvotas arba tuščias (blyškus tinklelis). */
function ModelCell({ color }: { color: ColorId | null }) {
  return (
    <span
      aria-hidden
      className={cn(
        'size-(--cell) rounded-lg',
        color ? 'border-chunky border-line' : 'bg-muted/60',
      )}
      style={color ? { backgroundColor: COLORS[color].hex } : undefined}
    />
  );
}

/** Kubelis: spalvotas kvadratas su šviesesniu viršumi (`slot` — tuščia vieta stulpelio mygtuke). */
function Cube({ color, slot = false }: { color: ColorId | null; slot?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'relative block size-(--cell) shrink-0 rounded-md',
        color ? 'border-chunky border-line' : slot ? 'bg-muted/40' : '',
      )}
      style={color ? { backgroundColor: COLORS[color].hex } : undefined}
    >
      {color && <span className="absolute inset-x-1 top-1 h-1/4 rounded-sm bg-surface/40" />}
    </span>
  );
}

/**
 * Langelio dydis pagal laisvą vietą: tinklelis + ašis + paletė (šone, kai plotis > aukštis). Jei langelis
 * išeitų < 56 px — bandoma pasukti (ne kubeliams).
 */
function useFit(box: RefObject<HTMLDivElement | null>, ia: Props['ia']): View | null {
  const [view, setView] = useState<View | null>(null);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) {
      return;
    }
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const md = window.matchMedia('(width >= 48rem) and (height >= 32.5rem)').matches;
      const max = md ? MAX_CELL.md : MAX_CELL.sm;
      const paletteSide = w > h;
      const pal = ia.colors.length > 1 ? (md ? SWATCH.md : SWATCH.sm) + 24 : 0;
      // kubelių mygtukai turi rėmelį — kiekvienam stulpeliui + 6 px
      const frame = ia.cubes ? 6 : 0;
      const fit = (rows: number, cols: number, axis: 'vertical' | 'horizontal') => {
        const aw = w - (paletteSide ? pal : 0) - (axis === 'vertical' ? AXIS : 0) - cols * frame;
        const ah = h - (paletteSide ? 0 : pal) - (axis === 'horizontal' ? AXIS : 0) - frame;
        const cw = (aw - (cols - 2) * GAP) / cols;
        const ch = (ah - (rows - (axis === 'horizontal' ? 2 : 1)) * GAP) / rows;
        return Math.floor(Math.min(max, cw, ch));
      };
      const other = ia.axis === 'vertical' ? 'horizontal' : 'vertical';
      const straight = fit(ia.rows, ia.cols, ia.axis);
      const turned = ia.cubes ? 0 : fit(ia.cols, ia.rows, other);
      const transposed = straight < MIN_CELL && turned > straight;
      setView({
        cell: transposed ? turned : straight,
        axis: transposed ? other : ia.axis,
        transposed,
        paletteSide,
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [box, ia]);

  return view;
}
