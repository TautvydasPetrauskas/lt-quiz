'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes, PointerEvent } from 'react';

import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

/**
 * VIENINTELIS mygtukas vaiko ekranuose. Viskas, ką vaikas spaudžia, yra Pressable:
 * - vienodas „spaudžiamas“ 3D stilius (kietas šešėlis apačioje, paspaudus — nusileidžia, ≤ 100 ms);
 * - užvedus pelę — šiek tiek pakyla (hover: tik įrenginiuose su pele, iPad'e „neprilimpa“);
 * - „tik“ garsas ir garso atrakinimas (iOS) jau pointerdown metu — reakcija iškart;
 * - dydžiai iš tokenų (kids-ux.md: ≥ 72/96 px atsakymams, 56/64 px ikonoms).
 */
export const pressable = cva(
  [
    'relative inline-flex items-center justify-center select-none',
    'border-chunky border-line font-black text-ink',
    'transition-[translate,transform,box-shadow,background-color,opacity] duration-100 ease-out',
    'enabled:hover:-translate-y-1',
    'enabled:active:translate-y-[5px] enabled:active:shadow-none',
    'disabled:cursor-default',
    'focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary',
  ],
  {
    variants: {
      tone: {
        surface: 'bg-surface',
        primary: 'bg-primary',
        correct: 'bg-correct',
        hint: 'bg-hint',
        muted: 'bg-muted text-ink-soft',
        ghost: 'border-transparent bg-transparent shadow-none enabled:active:translate-y-0',
        'topic-numbers': 'bg-topic-numbers',
        'topic-plusminus': 'bg-topic-plusminus',
        'topic-shapes': 'bg-topic-shapes',
        'topic-mix': 'bg-topic-mix',
        'topic-draw': 'bg-topic-draw',
        'topic-people': 'bg-topic-people',
        'topic-adventure': 'bg-topic-adventure',
      },
      size: {
        /** atsakymo variantas */
        target:
          'min-h-target-sm min-w-target-sm rounded-tile p-2 shadow-press-sm md:min-h-target md:min-w-target md:shadow-press',
        /** 🔊 🏠 */
        icon: 'size-icon-btn-sm rounded-full text-2xl shadow-press-sm md:size-icon-btn md:text-3xl',
        /** „Žaisti“, „Dar!“ */
        hero: 'rounded-card px-10 py-5 text-4xl shadow-press md:px-14 md:py-6 md:text-5xl',
        /** temos kortelė */
        card: 'rounded-card p-4 shadow-press',
        /** tėvų zona (suaugusiems) */
        adult: 'min-h-12 rounded-xl px-4 text-base font-bold shadow-press-sm',
        /** be dydžio — renderis nustato pats (pvz. compare grupės, scatter objektai) */
        free: 'rounded-tile shadow-press-sm',
      },
    },
    defaultVariants: { tone: 'surface', size: 'target' },
  },
);

type Props = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof pressable> & {
    /** false — be „tik“ garso (pvz. kai iškart groja kitas efektas) */
    tapSound?: boolean;
  };

export function Pressable({
  tone,
  size,
  className,
  tapSound = true,
  onPointerDown,
  type = 'button',
  ...rest
}: Props) {
  return (
    <button
      type={type}
      className={cn(pressable({ tone, size }), className)}
      onPointerDown={(e: PointerEvent<HTMLButtonElement>) => {
        audio.unlock();
        if (tapSound && !rest.disabled) {
          audio.sfx('tap');
        }
        onPointerDown?.(e);
      }}
      {...rest}
    />
  );
}
