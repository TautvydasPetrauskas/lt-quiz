import { Fragment, type ReactNode } from 'react';

import { ItemView } from '@/components/ItemView';
import type { Visual } from '@/engine/types';

type Seq = Extract<Visual, { kind: 'sequence' }>;

/** Dėsningumas: objektai iš eilės, tuščia vieta (null) → □. */
export function Sequence({ v, slot }: { v: Seq; slot: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 md:gap-4">
      {v.items.map((it, i) => (
        <Fragment key={i}>
          {it ? <ItemView item={it} className="size-10 sm:size-12 md:size-20" /> : slot}
        </Fragment>
      ))}
    </div>
  );
}
