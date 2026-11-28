'use client';

import type { ReactNode } from 'react';

import { Pressable } from '@/components/Pressable';
import { ERASER_PHRASE, PALETTE, type PaintId } from '@/content/drawing';
import { speak } from '@/engine/speech';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

/** 'rainbow' ir 'sticker' — tik piešimo lentoje (mygtukus prideda ji pati). */
export type Tool = PaintId | 'eraser' | 'rainbow' | 'sticker';

const SAY = Object.fromEntries(PALETTE.map((p) => [p.id, speak(p.label)])) as Record<
  PaintId,
  ReturnType<typeof speak>
>;
const SAY_ERASER = speak(ERASER_PHRASE);

/**
 * Spalvų paletė: dideli apskriti dažai (≥ 64 px, kids-ux.md 2). Paspaudus — balsas pasako spalvą
 * (vaikas mokosi spalvų pavadinimų). Pasirinkta spalva — stora rėmelio linija ir šiek tiek didesnė.
 */
export function Palette({
  tool,
  onTool,
  children,
  className,
}: {
  tool: Tool;
  onTool: (t: PaintId | 'eraser') => void;
  /** papildomi mygtukai (storis, atšaukti…) */
  children?: ReactNode;
  className?: string;
}) {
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
          className={cn(
            'size-16 rounded-full',
            tool === p.id && 'scale-110 outline-4 outline-offset-2 outline-line',
          )}
          style={{ backgroundColor: p.hex }}
          onClick={() => pick(p.id)}
        />
      ))}
      <Pressable
        size="free"
        aria-label="Trintukas"
        aria-pressed={tool === 'eraser'}
        className={cn(
          'size-16 rounded-full text-3xl',
          tool === 'eraser' && 'scale-110 outline-4 outline-offset-2 outline-line',
        )}
        onClick={() => pick('eraser')}
      >
        🧽
      </Pressable>
      {children}
    </div>
  );
}
