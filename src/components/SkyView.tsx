import type { DayPart } from '@/engine/types';
import { cn } from '@/lib/cn';

const INK = 'var(--color-line)';

const SKY: Record<DayPart, string> = {
  morning: 'var(--color-sky-morning)',
  day: 'var(--color-sky-day)',
  evening: 'var(--color-sky-evening)',
  night: 'var(--color-sky-night)',
};

/** saulė: rytas — kairėje prie žemės, diena — aukštai viduryje, vakaras — dešinėje prie žemės */
const SUN: Partial<Record<DayPart, { x: number; y: number }>> = {
  morning: { x: 24, y: 66 },
  day: { x: 50, y: 28 },
  evening: { x: 76, y: 66 },
};

/**
 * Paros dalis („Diena ir naktis“) — SVG langelis 100×100: dangus, kalva su nameliu, saulė ar mėnulis.
 * Skiriasi ne tik spalva: saulės vieta (teka kairėje, aukštai, leidžiasi dešinėje), naktį — mėnulis,
 * žvaigždės ir šviečiantis langas. Spalvos — `globals.css` (`--color-sky-*`).
 */
export function SkyView({ part, className }: { part: DayPart; className?: string }) {
  const sun = SUN[part];
  const night = part === 'night';
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn('size-24', className)}
      data-sky={part}
      stroke={INK}
      strokeWidth={3}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <clipPath id={`sky-${part}`}>
          <rect x={4} y={4} width={92} height={92} rx={14} />
        </clipPath>
      </defs>
      <g clipPath={`url(#sky-${part})`}>
        <rect x={0} y={0} width={100} height={100} fill={SKY[part]} stroke="none" />
        {sun && (
          <g fill="var(--color-sun)">
            {part === 'day' &&
              [0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <line
                  key={a}
                  x1={sun.x + 15 * Math.cos((a * Math.PI) / 180)}
                  y1={sun.y + 15 * Math.sin((a * Math.PI) / 180)}
                  x2={sun.x + 21 * Math.cos((a * Math.PI) / 180)}
                  y2={sun.y + 21 * Math.sin((a * Math.PI) / 180)}
                />
              ))}
            <circle cx={sun.x} cy={sun.y} r={11} />
          </g>
        )}
        {night && (
          <>
            <path d="M64 14 A 14 14 0 1 0 78 34 A 11 11 0 1 1 64 14 Z" fill="var(--color-moon)" />
            {[
              [20, 18],
              [38, 30],
              [16, 44],
              [48, 14],
              [86, 50],
            ].map(([x, y]) => (
              <path
                key={`${x}-${y}`}
                d={`M${x} ${y! - 4} L ${x} ${y! + 4} M${x! - 4} ${y} L ${x! + 4} ${y}`}
                stroke="var(--color-moon)"
                strokeWidth={2.5}
              />
            ))}
          </>
        )}
        {/* kalva ir namelis */}
        <path
          d="M-4 74 Q 50 60 104 74 L 104 104 L -4 104 Z"
          fill={night ? 'var(--color-ground-night)' : 'var(--color-ground)'}
        />
        <path d="M40 72 L 40 88 L 60 88 L 60 72 L 50 63 Z" fill="var(--color-surface)" />
        <rect
          x={46}
          y={75}
          width={8}
          height={7}
          rx={1}
          fill={night ? 'var(--color-sun)' : SKY.day}
          strokeWidth={2}
        />
      </g>
      <rect x={4} y={4} width={92} height={92} rx={14} fill="none" />
    </svg>
  );
}
