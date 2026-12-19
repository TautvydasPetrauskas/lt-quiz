'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { Pressable } from '@/components/Pressable';
import {
  BRUSH_SIZES,
  DRAW_BOARD_PHRASE,
  ERASER_PHRASE,
  MORE_COLORS_PHRASE,
  type Paint,
  paintHex,
  RAINBOW_PHRASE,
  RAINBOW_SWATCH,
  rainbowColor,
  STICKERS,
  STICKERS_PHRASE,
} from '@/content/drawing';
import { speak } from '@/engine/speech';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

import { GalleryButton } from './GalleryButton';
import { ColorSheet, Palette, type Tool } from './Palette';
import {
  type BoardOp,
  downloadPng,
  loadBoard,
  saveBoard,
  type StickerOp,
  type Stroke,
} from './storage';
import { UndoIcon } from './UndoIcon';

const INTRO = speak(DRAW_BOARD_PHRASE);
const SAY_RAINBOW = speak(RAINBOW_PHRASE);
const SAY_STICKERS = speak(STICKERS_PHRASE);
const SAY_ERASER = speak(ERASER_PHRASE);
const SAY_COLORS = speak(MORE_COLORS_PHRASE);
const ACTIVE = 'scale-110 outline-4 outline-offset-2 outline-line';
const isPaint = (t: Tool): t is Paint => t !== 'eraser' && t !== 'rainbow' && t !== 'sticker';
/** Lipduko dydis pagal pasirinktą storį: mažas / vidutinis / didelis. */
const stickerSize = (brush: number) => 28 + brush * 2.5;
/** Kad localStorage neišsipūstų: per daug taškų → išsaugom tik paskutinius veiksmus. */
const MAX_SAVED_POINTS = 60_000;

/** Rodomi tik veiksmai po paskutinio „išvalyti“. */
const visibleOps = (ops: BoardOp[]): (Stroke | StickerOp)[] => {
  const last = ops.findLastIndex((o) => 'clear' in o);
  return ops.slice(last + 1) as (Stroke | StickerOp)[];
};

/**
 * Kiek sumažinti visą piešinį, kad tilptų drobėje (≤ 1). Taškai saugomi drobės pikseliais, todėl pasukus
 * telefoną (drobė siauresnė) dešinė piešinio dalis išlįsdavo už krašto (auditas 2026-12-19). Dabar piešinys
 * proporcingai sumažinamas, pasukus atgal — vėl 1.
 */
function fitScale(ops: (Stroke | StickerOp)[], w: number, h: number): number {
  let maxX = 0;
  let maxY = 0;
  for (const o of ops) {
    if ('sticker' in o) {
      maxX = Math.max(maxX, o.x);
      maxY = Math.max(maxY, o.y);
      continue;
    }
    for (let i = 0; i < o.pts.length; i += 2) {
      maxX = Math.max(maxX, o.pts[i]!);
      maxY = Math.max(maxY, o.pts[i + 1]!);
    }
  }
  if (w <= 0 || h <= 0) {
    return 1;
  }
  return Math.min(1, maxX > 0 ? w / maxX : 1, maxY > 0 ? h / maxY : 1);
}

/** Ekrano taškas → piešinio koordinatės; už drobės krašto (pirštas nuslydo) — prie krašto. */
function toBoard(x: number, y: number, r: DOMRect, s: number): [number, number] {
  const cx = Math.min(Math.max(x - r.left, 0), r.width);
  const cy = Math.min(Math.max(y - r.top, 0), r.height);
  return [Math.round((cx / s) * 10) / 10, Math.round((cy / s) * 10) / 10];
}

function drawSticker(ctx: CanvasRenderingContext2D, s: StickerOp) {
  ctx.globalCompositeOperation = 'source-over';
  ctx.font = `${s.size}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(s.sticker, s.x, s.y);
}

const drawOp = (ctx: CanvasRenderingContext2D, o: Stroke | StickerOp) =>
  'sticker' in o ? drawSticker(ctx, o) : drawStroke(ctx, o);

/** Vaivorykštė: kiekviena atkarpa savo atspalviu. */
function drawRainbow(ctx: CanvasRenderingContext2D, s: Stroke, from: number) {
  const p = s.pts;
  for (let i = Math.max(2, from); i < p.length; i += 2) {
    ctx.strokeStyle = rainbowColor(i / 2);
    ctx.beginPath();
    ctx.moveTo(p[i - 2]!, p[i - 1]!);
    ctx.lineTo(p[i]!, p[i + 1]!);
    ctx.stroke();
  }
}

function drawStroke(ctx: CanvasRenderingContext2D, s: Stroke, from = 0) {
  ctx.globalCompositeOperation = s.color ? 'source-over' : 'destination-out';
  ctx.strokeStyle = s.color === 'rainbow' ? rainbowColor(0) : s.color ? paintHex(s.color) : 'black';
  ctx.fillStyle = ctx.strokeStyle;
  ctx.lineWidth = s.size;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const p = s.pts;
  if (p.length === 2) {
    // taškas (vienas paspaudimas)
    ctx.beginPath();
    ctx.arc(p[0]!, p[1]!, s.size / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  if (s.color === 'rainbow') {
    drawRainbow(ctx, s, from);
    return;
  }
  ctx.beginPath();
  const start = Math.max(0, from - 2);
  ctx.moveTo(p[start]!, p[start + 1]!);
  for (let i = start + 2; i < p.length; i += 2) {
    ctx.lineTo(p[i]!, p[i + 1]!);
  }
  ctx.stroke();
}

/**
 * Laisvas piešimas pirštu / pele. Vienas pirštas piešia (kiti ignoruojami — delnas ant ekrano netrukdo).
 * Visi veiksmai saugomi kaip linijų sąrašas → atšaukti, perpiešti pasukus ekraną, išsaugoti tarp kartų.
 */
export function DrawBoardScreen() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [tool, setTool] = useState<Tool>('blue');
  const [sticker, setSticker] = useState('🐱');
  const [stickerTab, setStickerTab] = useState(0);
  const [stickersOpen, setStickersOpen] = useState(false);
  const [colorsOpen, setColorsOpen] = useState(false);
  const [size, setSize] = useState<number>(BRUSH_SIZES[1]);
  const [ops, setOps] = useState<BoardOp[]>([]);
  const opsRef = useRef<BoardOp[]>([]);
  const current = useRef<{ id: number; stroke: Stroke } | null>(null);
  /** piešinio mastelis ekrane (`fitScale`); nauji taškai įrašomi piešinio koordinatėmis (÷ scale) */
  const scaleRef = useRef(1);
  // Įrankio „žymeklis“ ant drobės (kempinė, teptuko dydis, lipdukas) — judinamas tiesiogiai per transform,
  // be React render'io kiekvienam judesiui (60 fps).
  const cursorRef = useRef<HTMLDivElement>(null);
  const moveCursor = (e: React.PointerEvent, visible: boolean) => {
    const el = cursorRef.current;
    const r = canvasRef.current?.getBoundingClientRect();
    if (!el || !r) {
      return;
    }
    el.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`;
    el.style.opacity = visible ? '1' : '0';
  };

  const redraw = useCallback(() => {
    const c = canvasRef.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) {
      return;
    }
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    const k = dpr * scaleRef.current;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    for (const o of visibleOps(opsRef.current)) {
      drawOp(ctx, o);
    }
  }, []);

  const commit = useCallback((next: BoardOp[]) => {
    opsRef.current = next;
    setOps(next);
    let total = 0;
    let from = next.length;
    while (from > 0) {
      const o = next[from - 1]!;
      total += 'pts' in o ? o.pts.length : 0;
      if (total > MAX_SAVED_POINTS) {
        break;
      }
      from--;
    }
    try {
      saveBoard(next.slice(from));
    } catch {
      /* pilna saugykla — piešinys lieka ekrane, tik neišsaugomas */
    }
  }, []);

  useEffect(() => {
    opsRef.current = loadBoard();
    setOps(opsRef.current);
    if (audio.unlocked) {
      void audio.say(INTRO);
    }
    const box = boxRef.current;
    const c = canvasRef.current;
    if (!box || !c) {
      return;
    }
    // Drobė = dėžutės dydis × DPR (ryškios linijos Retina ekrane); pasikeitus dydžiui — perpiešiam
    const ro = new ResizeObserver(() => {
      const dpr = window.devicePixelRatio || 1;
      c.width = Math.round(box.clientWidth * dpr);
      c.height = Math.round(box.clientHeight * dpr);
      scaleRef.current = fitScale(visibleOps(opsRef.current), box.clientWidth, box.clientHeight);
      redraw();
    });
    ro.observe(box);
    return () => ro.disconnect();
  }, [redraw]);

  const pos = (e: React.PointerEvent) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return toBoard(e.clientX, e.clientY, r, scaleRef.current);
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    moveCursor(e, true);
    if (current.current) {
      return; // jau piešia kitas pirštas
    }
    if (tool === 'sticker') {
      const [x, y] = pos(e) as [number, number];
      const op: StickerOp = { sticker, x, y, size: stickerSize(size) };
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) {
        drawSticker(ctx, op);
      }
      commit([...opsRef.current, op]);
      return;
    }
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* kai kurios naršyklės / sintetiniai įvykiai — piešiam ir be „pagavimo“ */
    }
    const stroke: Stroke = {
      color: tool === 'eraser' ? null : tool,
      size: tool === 'eraser' ? size * 2 : size,
      pts: pos(e),
    };
    current.current = { id: e.pointerId, stroke };
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      drawStroke(ctx, stroke);
    }
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cur = current.current;
    // pelė rodo žymeklį ir be paspaudimo; pirštas — tik liečiant
    moveCursor(e, e.pointerType === 'mouse' || cur?.id === e.pointerId);
    if (!cur || cur.id !== e.pointerId) {
      return;
    }
    const ctx = canvasRef.current?.getContext('2d');
    // getCoalescedEvents — greitas piešimas lieka glotnus (ypač iPad)
    // (kai kur grąžina tuščią sąrašą — tada imam patį įvykį, kitaip linija dingtų)
    const coalesced = e.nativeEvent.getCoalescedEvents?.() ?? [];
    const events = coalesced.length ? coalesced : [e.nativeEvent];
    const from = cur.stroke.pts.length;
    const r = canvasRef.current!.getBoundingClientRect();
    for (const ev of events) {
      cur.stroke.pts.push(...toBoard(ev.clientX, ev.clientY, r, scaleRef.current));
    }
    if (ctx) {
      drawStroke(ctx, cur.stroke, from);
    }
  };

  const onUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    moveCursor(e, e.pointerType === 'mouse');
    const cur = current.current;
    if (!cur || cur.id !== e.pointerId) {
      return;
    }
    current.current = null;
    commit([...opsRef.current, cur.stroke]);
  };

  const undo = () => {
    if (opsRef.current.length) {
      commit(opsRef.current.slice(0, -1));
      redraw();
    }
  };

  const clear = () => {
    if (visibleOps(opsRef.current).length) {
      commit([...opsRef.current, { clear: true }]);
      scaleRef.current = 1; // tuščia drobė — vėl tikras dydis
      redraw();
    }
  };

  const save = () => {
    const c = canvasRef.current;
    if (!c) {
      return;
    }
    // Drobė permatoma (trintukas) — išsaugant dedam baltą foną
    const out = document.createElement('canvas');
    out.width = c.width;
    out.height = c.height;
    const ctx = out.getContext('2d');
    if (!ctx) {
      return;
    }
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-surface');
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(c, 0, 0);
    downloadPng(out, 'piesinys');
  };

  const empty = visibleOps(ops).length === 0;

  const rainbowAndStickers = (
    <>
      <Pressable
        size="free"
        aria-label="Vaivorykštė"
        aria-pressed={tool === 'rainbow'}
        className={cn(
          'size-16 rounded-full',
          tool === 'rainbow' && 'scale-110 outline-4 outline-offset-2 outline-line',
        )}
        style={{ background: RAINBOW_SWATCH }}
        onClick={() => {
          setTool('rainbow');
          setStickersOpen(false);
          void audio.say(SAY_RAINBOW);
        }}
      />
      <Pressable
        size="free"
        aria-label="Lipdukai"
        aria-pressed={tool === 'sticker'}
        className={cn(
          'size-16 rounded-full text-4xl',
          (tool === 'sticker' || stickersOpen) &&
            'scale-110 outline-4 outline-offset-2 outline-line',
        )}
        onClick={() => {
          setStickersOpen((o) => !o);
          void audio.say(SAY_STICKERS);
        }}
      >
        {sticker}
      </Pressable>
    </>
  );

  return (
    <main className="flex h-full flex-col gap-3 p-3 md:p-5">
      <header className="flex items-center justify-between gap-2 md:gap-gutter-sm">
        <GalleryButton />
        <div className="flex gap-2 md:gap-gutter-sm">
          <Pressable
            size="icon"
            aria-label="Atšaukti"
            className="disabled:opacity-40"
            disabled={!ops.length}
            onClick={undo}
          >
            <UndoIcon className="size-8 md:size-9" />
          </Pressable>
          <Pressable size="icon" aria-label="Išvalyti" disabled={empty} onClick={clear}>
            🗑️
          </Pressable>
          <Pressable size="icon" aria-label="Išsaugoti piešinį" disabled={empty} onClick={save}>
            💾
          </Pressable>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-3 landscape:flex-row">
        <div
          ref={boxRef}
          className="relative min-h-0 flex-1 overflow-hidden rounded-card border-chunky border-line bg-surface"
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 size-full cursor-none touch-none"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onPointerLeave={(e) => moveCursor(e, false)}
          />
          <div
            ref={cursorRef}
            className="pointer-events-none absolute top-0 left-0 opacity-0"
            aria-hidden
          >
            <ToolCursor tool={tool} size={size} sticker={sticker} />
          </div>
          {stickersOpen && (
            // Lipdukų skydelis ant drobės apačios: skirtukai (kategorijos) + lipdukai. Pasirinkus — užsidaro.
            <div className="absolute inset-x-2 bottom-2 flex max-h-[70%] flex-col gap-2 rounded-tile border-chunky border-line bg-paper p-2 md:inset-x-6">
              <div className="flex shrink-0 gap-2 overflow-x-auto">
                {STICKERS.map((cat, i) => (
                  <Pressable
                    key={cat.id}
                    size="free"
                    tone={i === stickerTab ? 'hint' : 'surface'}
                    aria-pressed={i === stickerTab}
                    className="h-14 min-w-16 flex-1 text-3xl"
                    onClick={() => setStickerTab(i)}
                  >
                    {cat.items[0]}
                  </Pressable>
                ))}
              </div>
              <div className="grid min-h-0 grid-cols-[repeat(auto-fill,minmax(4rem,1fr))] gap-1 overflow-y-auto">
                {STICKERS[stickerTab]!.items.map((em) => (
                  <button
                    key={em}
                    type="button"
                    className="flex size-16 items-center justify-center justify-self-center rounded-tile text-4xl active:scale-90"
                    onClick={() => {
                      setSticker(em);
                      setTool('sticker');
                      setStickersOpen(false);
                    }}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <Palette
          tool={tool}
          onTool={(t) => {
            setTool(t);
            setStickersOpen(false);
          }}
          className="min-h-0 shrink-0 overflow-y-auto p-1.5 landscape:w-44 landscape:[align-content:safe_center] md:landscape:w-48 compact:hidden"
        >
          {rainbowAndStickers}
          {BRUSH_SIZES.map((s) => (
            <Pressable
              key={s}
              size="free"
              aria-label={`Storis ${s}`}
              aria-pressed={size === s}
              className={cn(
                'size-16 rounded-full',
                size === s && 'scale-110 outline-4 outline-offset-2 outline-line',
              )}
              onClick={() => setSize(s)}
            >
              <span className="rounded-full bg-ink" style={{ width: s, height: s }} aria-hidden />
            </Pressable>
          ))}
        </Palette>

        {/* Telefonas: viena juosta — spalva (atidaro visas), trintukas, vaivorykštė, lipdukai, storis */}
        <div className="hidden shrink-0 flex-wrap justify-center gap-2 p-1.5 compact:flex landscape:compact:grid landscape:compact:grid-cols-2 landscape:compact:content-center">
          <Pressable
            size="free"
            aria-label="Spalvos"
            className={cn('size-16 rounded-full text-3xl', isPaint(tool) && ACTIVE)}
            style={isPaint(tool) ? { backgroundColor: paintHex(tool) } : undefined}
            onClick={() => {
              setColorsOpen(true);
              setStickersOpen(false);
              void audio.say(SAY_COLORS);
            }}
          >
            {!isPaint(tool) && <span aria-hidden>🎨</span>}
          </Pressable>
          <Pressable
            size="free"
            aria-label="Trintukas"
            aria-pressed={tool === 'eraser'}
            className={cn('size-16 rounded-full text-3xl', tool === 'eraser' && ACTIVE)}
            onClick={() => {
              setTool('eraser');
              setStickersOpen(false);
              void audio.say(SAY_ERASER);
            }}
          >
            🧽
          </Pressable>
          {rainbowAndStickers}
          <Pressable
            size="free"
            aria-label="Storis"
            className="size-16 rounded-full"
            onClick={() =>
              setSize(
                BRUSH_SIZES[
                  (BRUSH_SIZES.indexOf(size as (typeof BRUSH_SIZES)[number]) + 1) %
                    BRUSH_SIZES.length
                ]!,
              )
            }
          >
            <span
              className="rounded-full bg-ink"
              style={{ width: size, height: size }}
              aria-hidden
            />
          </Pressable>
        </div>
        {colorsOpen && (
          <ColorSheet
            withBase
            tool={tool}
            onPick={(c) => setTool(c)}
            onClose={() => setColorsOpen(false)}
          />
        )}
      </div>
    </main>
  );
}

/**
 * Kas rankoje — matosi ant drobės: 🧽 + punktyrinis apskritimas (kiek ištrins), teptuko apskritimas spalva ir
 * storiu, vaivorykštė, arba pats lipdukas (kur atsiras). Centras — žymeklio taškas.
 */
function ToolCursor({ tool, size, sticker }: { tool: Tool; size: number; sticker: string }) {
  if (tool === 'sticker') {
    const s = stickerSize(size);
    return (
      <span
        className="absolute -translate-1/2 leading-none opacity-70"
        style={{ fontSize: s, width: s, height: s, textAlign: 'center' }}
      >
        {sticker}
      </span>
    );
  }
  if (tool === 'eraser') {
    const d = size * 2;
    return (
      <>
        <span
          className="absolute -translate-1/2 rounded-full border-2 border-dashed border-ink bg-surface/60"
          style={{ width: d, height: d }}
        />
        {/* kempinė šalia (ne ant taško — kad matytųsi, ką trina) */}
        <span
          className="absolute text-4xl leading-none"
          style={{ left: d / 2 - 4, top: d / 2 - 4 }}
        >
          🧽
        </span>
      </>
    );
  }
  const d = Math.max(size, 10);
  return (
    <span
      className="absolute -translate-1/2 rounded-full border-2 border-ink"
      style={{
        width: d + 4,
        height: d + 4,
        background: tool === 'rainbow' ? RAINBOW_SWATCH : paintHex(tool),
      }}
    />
  );
}
