import { COLORS, type ColorId } from '@/content/sprites';
import type { SolidId } from '@/engine/types';
import { cn } from '@/lib/cn';

const INK = 'var(--color-line)';

/**
 * Erdvės figūra („Kubas ar rutulys?“) — SVG, viewBox 100×100, tas pats kontūras kaip plokščių figūrų (`Shape`).
 * Kubas — trys sienos (viršus šviesesnis, šonas tamsesnis), kad aiškiai skirtųsi nuo kvadrato.
 * Rutulys — blizgesys ir šešėlis apačioje, kad skirtųsi nuo apskritimo. Be gradientų (keli vienu metu ekrane).
 */
export function SolidView({
  solid,
  color,
  className,
}: {
  solid: SolidId;
  color: ColorId;
  className?: string;
}) {
  const fill = COLORS[color].hex;
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn('size-16 overflow-visible', className)}
      data-solid={solid}
      stroke={INK}
      strokeWidth={4}
      strokeLinejoin="round"
    >
      {solid === 'cube' ? (
        <>
          {/* priekis, viršus, šonas */}
          <path d="M12 34 L 66 34 L 66 88 L 12 88 Z" fill={fill} />
          <path d="M12 34 L 34 12 L 88 12 L 66 34 Z" fill={fill} />
          <path
            d="M12 34 L 34 12 L 88 12 L 66 34 Z"
            fill="var(--color-surface)"
            opacity={0.45}
            stroke="none"
          />
          <path d="M66 34 L 88 12 L 88 66 L 66 88 Z" fill={fill} />
          <path
            d="M66 34 L 88 12 L 88 66 L 66 88 Z"
            fill="var(--color-line)"
            opacity={0.22}
            stroke="none"
          />
          <path
            d="M12 34 L 34 12 L 88 12 L 88 66 L 66 88 L 12 88 Z M12 34 L 66 34 L 88 12 M66 34 L 66 88"
            fill="none"
          />
        </>
      ) : (
        <>
          <circle cx={50} cy={50} r={40} fill={fill} />
          {/* šešėlis apačioje dešinėje ir blizgesys viršuje kairėje */}
          <path
            d="M84 40 A 40 40 0 0 1 24 80 A 30 30 0 0 0 84 40 Z"
            fill="var(--color-line)"
            opacity={0.3}
            stroke="none"
          />
          <ellipse
            cx={36}
            cy={34}
            rx={13}
            ry={8}
            fill="var(--color-surface)"
            opacity={0.85}
            stroke="none"
            transform="rotate(-35 36 34)"
          />
          <circle cx={50} cy={50} r={40} fill="none" />
        </>
      )}
    </svg>
  );
}
