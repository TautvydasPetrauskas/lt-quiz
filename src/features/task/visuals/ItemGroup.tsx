import { ItemView } from '@/components/ItemView';
import { CountUp, CrossOut, StaggerIn } from '@/components/motion';
import type { Item } from '@/engine/types';

import { dicePips, diceSplit, itemSize, rows, scatterLayout } from '../layout';

type Props = {
  item: Item;
  count: number;
  layout?: 'row' | 'dice' | 'scatter';
  /** kiek paskutinių objektų atimama — lieka vietoje, perbraukiami ✕ */
  faded?: number;
  /** po kiek sekundžių pradedama perbraukti (numatyta — kai visi objektai atsirado) */
  crossDelay?: number;
  /** dydžio klasė; numatyta — pagal kiekį */
  size?: string;
  /** stabilus išbarstymo raktas (task.id) */
  layoutKey?: string;
  /** teisingai suskaičiavus — objektai sužimba po vieną su skaičiumi */
  countUp?: boolean;
};

/** Atimami objektai perbraukiami, kai visi jau atsirado. */
const FLY_DELAY = 0.7;

/** N vienodų objektų: eilėmis po 5, kauliuku arba išbarstyti. */
export function ItemGroup({
  item,
  count,
  layout = 'row',
  faded = 0,
  crossDelay = FLY_DELAY,
  size,
  layoutKey = '',
  countUp = false,
}: Props) {
  const cls = size ?? itemSize(count);
  const firstFaded = count - faded;
  const one = (i: number) => {
    const view = <ItemView item={item} className={cls} />;

    return (
      <StaggerIn key={i} index={i} total={count}>
        {i >= firstFaded ? (
          <CrossOut delay={crossDelay + (i - firstFaded) * 0.15}>{view}</CrossOut>
        ) : (
          <CountUp active={countUp} index={i} total={count}>
            {view}
          </CountUp>
        )}
      </StaggerIn>
    );
  };

  if (layout === 'dice') {
    const dice = diceSplit(count);
    const starts = dice.map((_, d) => dice.slice(0, d).reduce((a, b) => a + b, 0));

    return (
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm md:gap-gutter">
        {dice.map((n, d) => {
          const start = starts[d]!;
          const pips = dicePips(n);

          return (
            <div
              key={d}
              className="grid grid-cols-3 grid-rows-3 gap-1 rounded-tile border-chunky border-line bg-surface p-2 md:gap-2 md:p-3"
            >
              {Array.from({ length: 9 }, (_, cell) => {
                const pip = pips.indexOf(cell);

                return pip === -1 ? (
                  <span key={`empty-${cell}`} className={cls} />
                ) : (
                  one(start + pip)
                );
              })}
            </div>
          );
        })}
      </div>
    );
  }

  if (layout === 'scatter') {
    const { cols, spots } = scatterLayout(count, layoutKey);

    return (
      <div
        className="grid place-items-center gap-1 md:gap-2"
        style={{ gridTemplateColumns: `repeat(${cols}, auto)` }}
      >
        {spots.map((s, i) => (
          <span
            key={i}
            style={{
              gridColumn: s.col,
              gridRow: s.row,
              transform: `translate(${s.dx}%, ${s.dy}%) rotate(${s.rotate}deg)`,
            }}
          >
            {one(i)}
          </span>
        ))}
      </div>
    );
  }

  const idx = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="flex flex-col items-center gap-1 md:gap-2">
      {rows(idx).map((r, ri) => (
        <div key={ri} className="flex gap-1 md:gap-2">
          {r.map(one)}
        </div>
      ))}
    </div>
  );
}
