import { COLORS, type ColorId, type ShapeId } from '@/content/sprites';
import { cn } from '@/lib/cn';

import { SHAPE_PATHS } from './Shape';

/**
 * Užduočių vaizdai, piešiami SVG (tikslūs, ne generuojami — assets.md):
 * permatoma kortelė su figūromis, sniego senis su skaičiais. Founderis 2026-12-20 išsirinko pratybų užduotis.
 */

type Mark = { shape: ShapeId; color: ColorId } | null;

/** Permatoma kortelė su figūromis langeliuose („Uždėk vieną ant kito“). */
export function CardView({
  size,
  cells,
  className,
}: {
  size: number;
  cells: Mark[];
  className?: string;
}) {
  const cell = 100 / size;
  return (
    <svg viewBox="-3 -3 106 106" aria-hidden className={cn('size-16', className)} data-card>
      <rect
        x={0}
        y={0}
        width={100}
        height={100}
        rx={8}
        fill="var(--color-sky)"
        fillOpacity={0.35}
        stroke="var(--color-line)"
        strokeWidth={3}
      />
      {Array.from({ length: size - 1 }, (_, i) => (
        <g key={i} stroke="var(--color-line)" strokeWidth={1} strokeDasharray="3 4" opacity={0.4}>
          <line x1={(i + 1) * cell} y1={4} x2={(i + 1) * cell} y2={96} />
          <line x1={4} y1={(i + 1) * cell} x2={96} y2={(i + 1) * cell} />
        </g>
      ))}
      {cells.map((m, i) =>
        m ? (
          <g
            key={i}
            transform={`translate(${(i % size) * cell + cell * 0.14} ${Math.floor(i / size) * cell + cell * 0.14}) scale(${(cell * 0.72) / 100})`}
            fill={COLORS[m.color].hex}
            stroke="var(--color-line)"
            strokeWidth={6}
          >
            {SHAPE_PATHS[m.shape]}
          </g>
        ) : null,
      )}
    </svg>
  );
}

/** Sniego senis: trys rutuliai su skaičiais (viršus → apačia); null — „?“. */
export function SnowmanView({
  numbers,
  className,
}: {
  numbers: (number | null)[];
  className?: string;
}) {
  // rutuliai: mažas viršuje, didžiausias apačioje
  const balls = [
    { cy: 26, r: 18 },
    { cy: 64, r: 22 },
    { cy: 110, r: 27 },
  ];
  return (
    <svg viewBox="0 0 70 140" aria-hidden className={cn('h-24 w-auto', className)} data-snowman>
      {/* kepurė ir nosis */}
      <rect x={24} y={0} width={22} height={11} rx={2} fill="var(--color-line)" />
      <rect x={18} y={9} width={34} height={4} rx={2} fill="var(--color-line)" />
      {balls.map((b, i) => (
        <g key={i}>
          <circle
            cx={35}
            cy={b.cy}
            r={b.r}
            fill={numbers[i] === null ? 'var(--color-hint)' : 'var(--color-surface)'}
            stroke="var(--color-line)"
            strokeWidth={3}
          />
          <text
            x={35}
            y={b.cy}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={numbers[i] !== null && numbers[i]! >= 10 ? 19 : 22}
            fontWeight={900}
            fill="var(--color-ink)"
          >
            {numbers[i] ?? '?'}
          </text>
        </g>
      ))}
    </svg>
  );
}
