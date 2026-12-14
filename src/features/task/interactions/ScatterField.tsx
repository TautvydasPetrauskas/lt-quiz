import type { CSSProperties, ReactNode } from 'react';

import { StaggerIn } from '@/components/motion';
import type { Item } from '@/engine/types';
import { cn } from '@/lib/cn';

import { scatterLayout } from '../layout';

/** Telefone daugiau stulpelių netelpa (4 × ~70 px + tarpai ≤ 358 px). */
const NARROW_COLS = 4;

type Entry = { id: string; item: Item };

/**
 * Išbarstyti spaudžiami objektai. Be poslinkių (tik pasukimas) — kad tarpai tarp taikinių
 * liktų ≥ 16 px. `render` grąžina null → vieta lieka tuščia (išdėstymas nejuda).
 */
export function ScatterField({
  items,
  layoutKey,
  render,
}: {
  items: Entry[];
  layoutKey: string;
  render: (e: Entry) => ReactNode;
}) {
  // Du išdėstymai (siauras / platus) per CSS kintamuosius — be JS ekrano matavimo, be šokinėjimo.
  const narrow = scatterLayout(items.length, layoutKey, NARROW_COLS);
  const wide = scatterLayout(items.length, layoutKey);

  return (
    <div
      className={cn(
        'grid place-items-center gap-2 min-[400px]:gap-gutter-sm md:gap-gutter short:gap-2',
        '[grid-template-columns:repeat(var(--cols),auto)] md:[grid-template-columns:repeat(var(--cols-md),auto)] short:[grid-template-columns:repeat(var(--cols-md),auto)]',
      )}
      style={{ '--cols': narrow.cols, '--cols-md': wide.cols } as CSSProperties}
    >
      {items.map((e, i) => {
        const n = narrow.spots[i]!;
        const w = wide.spots[i]!;

        return (
          <StaggerIn
            key={e.id}
            index={i}
            total={items.length}
            className={cn(
              'inline-flex',
              '[grid-column:var(--c)] [grid-row:var(--r)] md:[grid-column:var(--c-md)] md:[grid-row:var(--r-md)] short:[grid-column:var(--c-md)] short:[grid-row:var(--r-md)]',
            )}
            style={
              {
                '--c': n.col,
                '--r': n.row,
                '--c-md': w.col,
                '--r-md': w.row,
              } as CSSProperties
            }
          >
            <span className="inline-flex" style={{ transform: `rotate(${w.rotate}deg)` }}>
              {render(e)}
            </span>
          </StaggerIn>
        );
      })}
    </div>
  );
}
