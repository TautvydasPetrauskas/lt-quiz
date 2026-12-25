import { Fragment, type ReactNode } from 'react';

import { ItemView } from '@/components/ItemView';
import type { Visual } from '@/engine/types';
import { cn } from '@/lib/cn';

type Seq = Extract<Visual, { kind: 'sequence' }>;

/**
 * Dėsningumas: objektai iš eilės, tuščia vieta (null) → □.
 * `large` — dideli ir stovi ant vienos linijos (sumažinti „nuo apačios“): „Trys meškiukai“.
 */
export function Sequence({ v, slot }: { v: Seq; slot: ReactNode }) {
  // dviženkliai („Skaičių seka“, 1 kl.) — plotis pagal skaitmenis, viena eilutė; vienženkliai — kaip buvo
  const wide = v.items.some((it) => it?.kind === 'number' && it.value >= 10);
  return (
    <div
      className={cn(
        'flex flex-wrap justify-center gap-1 sm:gap-2 md:gap-4',
        wide && 'flex-nowrap gap-2 sm:gap-4 md:gap-6',
        v.large ? 'items-end [&_span]:origin-bottom' : 'items-center',
      )}
    >
      {v.items.map((it, i) => (
        <Fragment key={i}>
          {it ? (
            <ItemView
              item={it}
              className={
                it.kind === 'snowman'
                  ? // sniego senis aukštas ir siauras — skaičiai turi būti įskaitomi
                    'h-48 w-24 max-[380px]:h-40 max-[380px]:w-20 md:h-72 md:w-36 short:h-36 short:w-18'
                  : v.large
                    ? 'size-24 md:size-40 short:size-20'
                    : // skaičius — plotis pagal skaitmenis (dviženkliai „Skaičių sekoje“ neužlipa vienas ant kito)
                      wide
                      ? 'h-10 w-auto text-4xl max-[380px]:text-3xl sm:h-12 sm:text-5xl md:h-24 md:text-7xl short:text-5xl'
                      : 'size-10 sm:size-12 md:size-24'
              }
            />
          ) : (
            slot
          )}
        </Fragment>
      ))}
    </div>
  );
}
