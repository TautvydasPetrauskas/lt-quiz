import type { ReactNode } from 'react';

import { NumberTile } from '@/components/NumberTile';
import type { Visual } from '@/engine/types';

type Line = Extract<Visual, { kind: 'numberLine' }>;

/** Skaičių tiesė: skaičiai burbuluose ant linijos, paslėptas → □. */
export function NumberLine({ v, slot }: { v: Line; slot: ReactNode }) {
  const values = Array.from({ length: v.to - v.from + 1 }, (_, i) => v.from + i);

  return (
    <div className="relative flex items-center justify-center gap-2 md:gap-4">
      <span
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line"
      />
      {values.map((n) =>
        n === v.hiddenValue ? (
          <span key={n} className="relative">
            {slot}
          </span>
        ) : (
          <span
            key={n}
            className="relative inline-flex size-14 items-center justify-center rounded-full border-chunky border-line bg-surface md:size-20"
          >
            <NumberTile value={n} className="text-3xl md:text-5xl" />
          </span>
        ),
      )}
    </div>
  );
}
