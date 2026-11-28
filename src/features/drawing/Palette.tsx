'use client';

import { type ReactNode, useState } from 'react';

import { Pressable } from '@/components/Pressable';
import {
  ERASER_PHRASE,
  MORE_COLORS,
  MORE_COLORS_PHRASE,
  PALETTE,
  type Paint,
  type PaintId,
} from '@/content/drawing';
import { speak } from '@/engine/speech';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

/** 'rainbow' ir 'sticker' — tik piešimo lentoje (mygtukus prideda ji pati). */
export type Tool = Paint | 'eraser' | 'rainbow' | 'sticker';

const SAY = Object.fromEntries(PALETTE.map((p) => [p.id, speak(p.label)])) as Record<
  PaintId,
  ReturnType<typeof speak>
>;
const SAY_ERASER = speak(ERASER_PHRASE);
const SAY_MORE = speak(MORE_COLORS_PHRASE);

const ACTIVE = 'scale-110 outline-4 outline-offset-2 outline-line';

/**
 * Spalvų paletė: dideli apskriti dažai (≥ 64 px, kids-ux.md 2). Paspaudus — balsas pasako spalvą
 * (vaikas mokosi spalvų pavadinimų). Pasirinkta spalva — stora rėmelio linija ir šiek tiek didesnė.
 *
 * 🎨 burbulas — „daugiau spalvų“: atsidaro didelis pasirinkimas (kiekviena spalva nuo šviesios iki tamsios,
 * odos, pilkos). Pasirinkta spalva lieka tame burbule — galima vėl ją imti vienu paspaudimu.
 */
export function Palette({
  tool,
  onTool,
  children,
  className,
}: {
  tool: Tool;
  onTool: (t: Paint | 'eraser') => void;
  /** papildomi mygtukai (storis, lipdukai…) */
  children?: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  // paskutinė „daugiau spalvų“ spalva — rodoma burbule
  const [custom, setCustom] = useState<`#${string}` | null>(null);
  const customActive = custom !== null && tool === custom;

  const pick = (t: PaintId | 'eraser') => {
    onTool(t);
    void audio.say(t === 'eraser' ? SAY_ERASER : SAY[t]);
  };

  return (
    <div className={cn('flex flex-wrap content-start justify-center gap-3', className)}>
      {PALETTE.map((p) => (
        <Pressable
          key={p.id}
          size="free"
          aria-label={p.label}
          aria-pressed={tool === p.id}
          className={cn('size-16 rounded-full', tool === p.id && ACTIVE)}
          style={{ backgroundColor: p.hex }}
          onClick={() => pick(p.id)}
        />
      ))}
      <Pressable
        size="free"
        aria-label="Daugiau spalvų"
        aria-pressed={customActive}
        className={cn('size-16 rounded-full text-3xl', (customActive || open) && ACTIVE)}
        style={custom ? { backgroundColor: custom } : undefined}
        onClick={() => {
          setOpen(true);
          void audio.say(SAY_MORE);
        }}
      >
        {/* kai spalva jau pasirinkta — burbulas jos spalvos, mažas 🎨 kampe */}
        <span
          className={cn(
            'text-4xl leading-none',
            custom && 'absolute -right-1 -bottom-1 rounded-full bg-surface p-0.5 text-lg',
          )}
          aria-hidden
        >
          🎨
        </span>
      </Pressable>
      <Pressable
        size="free"
        aria-label="Trintukas"
        aria-pressed={tool === 'eraser'}
        className={cn('size-16 rounded-full text-3xl', tool === 'eraser' && ACTIVE)}
        onClick={() => pick('eraser')}
      >
        🧽
      </Pressable>
      {children}

      {open && (
        <ColorSheet
          tool={tool}
          onClose={() => setOpen(false)}
          onPick={(c) => {
            if (c.startsWith('#')) {
              setCustom(c as `#${string}`);
            }
            onTool(c);
          }}
        />
      )}
    </div>
  );
}

/**
 * Didelis spalvų pasirinkimas per visą ekraną (paspaudus šalia — užsidaro).
 * `withBase` — viršuje ir pagrindinės spalvos (su balsu): telefono juostoje kitos paletės nėra.
 * Stačiai: eilutė = spalva (šviesi → tamsi); gulsčiai: stulpelis = spalva — kad tilptų be slinkimo.
 */
export function ColorSheet({
  tool,
  onPick,
  onClose,
  withBase = false,
}: {
  tool: Tool;
  onPick: (p: Paint) => void;
  onClose: () => void;
  withBase?: boolean;
}) {
  const choose = (p: Paint) => {
    onPick(p);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center p-3">
      <button
        type="button"
        aria-label="Uždaryti"
        className="absolute inset-0 bg-ink/40"
        onClick={onClose}
      />
      <div
        aria-label="Spalvos"
        className="relative flex max-h-full max-w-full flex-col gap-3 overflow-auto rounded-card border-chunky border-line bg-paper p-3 md:p-5"
      >
        {withBase && (
          <div className="grid grid-cols-5 gap-2 md:gap-3 landscape:grid-cols-10">
            {PALETTE.map((p) => (
              <Pressable
                key={p.id}
                size="free"
                aria-label={p.label}
                className={cn('size-16 shrink-0 rounded-full', tool === p.id && ACTIVE)}
                style={{ backgroundColor: p.hex }}
                onClick={() => {
                  void audio.say(SAY[p.id]);
                  choose(p.id);
                }}
              />
            ))}
          </div>
        )}
        <div className="grid grid-cols-5 gap-2 md:gap-3 landscape:grid-flow-col landscape:grid-rows-5">
          {MORE_COLORS.flat().map((hex) => (
            <Pressable
              key={hex}
              size="free"
              aria-label={hex}
              className={cn('size-16 shrink-0 rounded-full', tool === hex && ACTIVE)}
              style={{ backgroundColor: hex }}
              onClick={() => choose(hex as `#${string}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
