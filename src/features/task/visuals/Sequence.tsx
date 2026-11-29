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
                v.large ? 'size-24 md:size-40 short:size-20' : 'size-10 sm:size-12 md:size-20'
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
