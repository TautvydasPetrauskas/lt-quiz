import { ItemView } from '@/components/ItemView';
import { Pop } from '@/components/motion';
import type { Item } from '@/engine/types';
import { cn } from '@/lib/cn';

/**
 * Tuščia vieta □ (lygtyje, sekoje, skaičių tiesėje). Užpildoma teisingu atsakymu.
 * `over` — virš jos tempiamas variantas; `hint` — pagalba po 3 klaidų.
 */
export function Slot({
  filled,
  over = false,
  hint = false,
  wide = false,
  className,
  itemClassName,
}: {
  filled?: Item;
  /** platus (skiemuo „KRIAU“) — aukštis kaip įprasta, plotis pagal turinį */
  wide?: boolean;
  over?: boolean;
  hint?: boolean;
  className?: string;
  /** užpildyto objekto dydis (numatytas — skaičiui / mažam paveikslėliui) */
  itemClassName?: string;
}) {
  return (
    <Pop active={Boolean(filled)}>
      <span
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-tile',
          wide
            ? 'h-target-sm min-w-target-sm px-2 md:h-target md:min-w-target'
            : 'size-target-sm md:size-target',
          'border-chunky transition-[background-color,scale] duration-100',
          filled ? 'border-line bg-correct' : 'border-dashed border-ink-soft bg-surface',
          !filled && over && 'scale-110 border-solid border-line bg-hint',
          !filled && hint && 'border-solid border-hint-deep',
          className,
        )}
      >
        {filled ? (
          <ItemView
            item={filled}
            className={cn('size-12 text-number-sm md:size-16 md:text-number', itemClassName)}
          />
        ) : null}
      </span>
    </Pop>
  );
}
