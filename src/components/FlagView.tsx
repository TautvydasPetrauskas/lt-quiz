import { COLORS, type ColorId } from '@/content/sprites';
import { cn } from '@/lib/cn';

/**
 * Vėliava iš juostų — SVG (tiksli, ne generuojamas paveikslėlis; assets.md). Proporcija 3:5 kaip Lietuvos.
 * Tuščia juosta (`null`) — brūkšniuota, kad matytųsi, kur trūksta spalvos. Spalvos — `COLORS` (kaip figūrų).
 */
export function FlagView({
  stripes,
  vertical,
  className,
}: {
  stripes: (ColorId | null)[];
  vertical?: boolean;
  className?: string;
}) {
  const n = stripes.length;
  const w = 100;
  const h = 60;
  return (
    <svg
      viewBox={`-3 -3 ${w + 6} ${h + 6}`}
      className={cn('h-16 w-28', className)}
      role="img"
      aria-label="vėliava"
    >
      {stripes.map((c, i) => {
        const r = vertical
          ? { x: (w / n) * i, y: 0, width: w / n, height: h }
          : { x: 0, y: (h / n) * i, width: w, height: h / n };
        return c ? (
          <rect key={i} {...r} fill={COLORS[c].hex} />
        ) : (
          <rect
            key={i}
            {...r}
            className="fill-surface stroke-muted-deep"
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />
        );
      })}
      <rect
        x={0}
        y={0}
        width={w}
        height={h}
        rx={2}
        fill="none"
        className="stroke-line"
        strokeWidth={3}
      />
    </svg>
  );
}
