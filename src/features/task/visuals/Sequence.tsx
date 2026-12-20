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
  return (
    <div
      className={cn(
        'flex flex-wrap justify-center gap-1 sm:gap-2 md:gap-4',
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
