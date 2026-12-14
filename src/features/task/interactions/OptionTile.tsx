'use client';

import { ItemView } from '@/components/ItemView';
import { Pop, Pulse, Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import type { Item } from '@/engine/types';
import { cn } from '@/lib/cn';

/** Atsakymo varianto būsena: spalva + animacija (hint — pulsuoja, correct — pop). */
export type TileState = 'idle' | 'wrong' | 'hint' | 'correct' | 'selected';

const TONE = {
  idle: 'surface',
  wrong: 'muted',
  hint: 'hint',
  correct: 'correct',
  selected: 'primary',
} as const;

type Props = {
  item: Item;
  state?: TileState;
  disabled?: boolean;
  onClick?: () => void;
  /** `target` — atsakymo variantas; `free` — objektas lauke (scatter), mažesnis */
  size?: 'target' | 'free';
  className?: string;
  itemClassName?: string;
  /** klaidų skaičius šiam variantui — kiekvienas padidėjimas = sudrebėjimas */
  shake?: number;
};

export function OptionTile({
  item,
  state = 'idle',
  disabled,
  onClick,
  size = 'target',
  className,
  itemClassName,
  shake = 0,
}: Props) {
  return (
    <Shake tick={shake}>
      <Pulse active={state === 'hint'}>
        <Pop active={state === 'correct'}>
          <Pressable
            tone={TONE[state]}
            size={size}
            disabled={disabled}
            onClick={onClick}
            data-option-state={state}
            className={cn(
              size === 'free' && 'p-2',
              state === 'selected' && '-translate-y-2 shadow-lift',
              className,
            )}
          >
            <ItemView
              item={item}
              className={cn(
                item.kind === 'number'
                  ? 'text-number-sm md:text-number'
                  : size === 'target'
                    ? 'size-14 md:size-24'
                    : // < 400 px: 4 stulpeliai turi tilpti į 320 px (plytelė vis tiek ≥ 56 px)
                      'size-12 max-[400px]:size-10 md:size-20 short:size-10',
                state === 'wrong' && 'opacity-60',
                itemClassName,
              )}
            />
          </Pressable>
        </Pop>
      </Pulse>
    </Shake>
  );
}
