import { ItemView } from '@/components/ItemView';
import type { Item } from '@/engine/types';

/**
 * Paveikslėlių diagrama („Ką rinkosi iškylautojai?“): kiekvienas stulpelis — vienodi paveikslėliai vienas ant
 * kito, visi auga nuo bendros linijos; po linija — ką rinkosi (didesnis paveikslėlis). 1 balsas = 1 paveikslėlis,
 * vienodi tarpai, kad aukštį galima palyginti akimis.
 */
export function ChartView({ columns }: { columns: { item: Item; count: number }[] }) {
  return (
    <div className="flex flex-col items-center" data-testid="chart">
      <div className="flex items-end gap-4 border-b-4 border-line px-3 pb-1 md:gap-8">
        {columns.map((c, i) => (
          <div
            key={i}
            className="flex w-12 flex-col-reverse items-center gap-0.5 md:w-16"
            data-count={c.count}
          >
            {Array.from({ length: c.count }, (_, k) => (
              <ItemView key={k} item={c.item} className="size-9 md:size-12 short:size-7" />
            ))}
          </div>
        ))}
      </div>
      <div className="flex gap-4 px-3 pt-2 md:gap-8">
        {columns.map((c, i) => (
          <div key={i} className="flex w-12 justify-center rounded-xl bg-muted/70 p-1 md:w-16">
            <ItemView item={c.item} className="size-10 md:size-14 short:size-8" />
          </div>
        ))}
      </div>
    </div>
  );
}
