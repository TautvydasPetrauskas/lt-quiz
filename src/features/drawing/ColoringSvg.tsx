import type { SVGProps } from 'react';

import type { ColoringPicture, SvgShape } from '@/content/coloring';
import { paintHex } from '@/content/drawing';
import { cn } from '@/lib/cn';

import type { Fills } from './storage';

/** Kontūro storis viewBox vienetais (viewBox 200 → ~2 % pločio: aiškiai matosi ir mažame paveikslėlyje). */
const STROKE = 4;

function Shape({ s, ...rest }: { s: SvgShape } & SVGProps<SVGElement>) {
  const common = { ...rest } as Record<string, unknown>;
  switch (s.tag) {
    case 'path':
      return <path d={s.d} {...common} />;
    case 'circle':
      return <circle cx={s.cx} cy={s.cy} r={s.r} {...common} />;
    case 'ellipse':
      return <ellipse cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} {...common} />;
    case 'rect':
      return <rect x={s.x} y={s.y} width={s.width} height={s.height} rx={s.rx} {...common} />;
    case 'polygon':
      return <polygon points={s.points} {...common} />;
  }
}

/**
 * Spalvinimo paveikslėlis. `onRegion` nėra → tik peržiūra (miniatiūra).
 * Fonas be kontūro; visi kiti plotai — su storu rašalo kontūru, užapvalintais kampais.
 */
export function ColoringSvg({
  picture,
  fills,
  onRegion,
  className,
  svgRef,
  cursor,
  children,
}: {
  picture: ColoringPicture;
  fills: Fills;
  onRegion?: (regionId: string) => void;
  className?: string;
  svgRef?: React.Ref<SVGSVGElement>;
  /** CSS cursor (pelei): kempinė trinant, spalvos lašas dažant */
  cursor?: string;
  /** virš paveikslėlio (nepriima paspaudimų) — pvz. skaičiai „Spalvink pagal skaičių“ */
  children?: React.ReactNode;
}) {
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 200 200"
      overflow="hidden"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('touch-none select-none', className)}
      style={cursor ? { cursor } : undefined}
      aria-label={picture.title}
      role="img"
    >
      {picture.regions.map((r) => {
        const fill = fills[r.id];
        return (
          <Shape
            key={r.id}
            s={r}
            data-region={r.id}
            fill={fill ? paintHex(fill) : 'var(--color-surface)'}
            stroke={r.bg ? 'none' : 'var(--color-line)'}
            strokeWidth={STROKE}
            strokeLinejoin="round"
            strokeLinecap="round"
            className={onRegion && !cursor ? 'cursor-pointer' : undefined}
            onPointerDown={
              onRegion
                ? (e) => {
                    e.preventDefault();
                    onRegion(r.id);
                  }
                : undefined
            }
          />
        );
      })}
      {picture.details?.map((d, i) => (
        <Shape
          key={i}
          s={d}
          data-detail={d.fill ? 'fill' : 'line'}
          fill={d.fill ? 'var(--color-line)' : 'none'}
          stroke="var(--color-line)"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
          pointerEvents="none"
        />
      ))}
      {children && <g pointerEvents="none">{children}</g>}
    </svg>
  );
}
