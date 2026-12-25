import { cn } from '@/lib/cn';

/**
 * Eurai (1 kl. „Sumokėk dviem būdais“): 1 ir 2 € — dvispalvės monetos (1 € — auksinis vidurys, 2 € — sidabrinis,
 * kaip tikros), 5, 10, 20, 50 € — banknotai savo spalva. SVG, vertė parašyta šriftu (assets.md).
 */
/** Klasės pilnais pavadinimais — Tailwind 4 į CSS įdeda tik tuos spalvų tokenus, kurie randami kode. */
const NOTE_FILL: Record<number, string> = {
  5: 'fill-note-5',
  10: 'fill-note-10',
  20: 'fill-note-20',
  50: 'fill-note-50',
};

export function Money({ value, className }: { value: number; className?: string }) {
  if (value <= 2) {
    const ring = value === 1 ? 'fill-coin-silver' : 'fill-coin-gold';
    const core = value === 1 ? 'fill-coin-gold' : 'fill-coin-silver';
    return (
      <svg viewBox="0 0 100 100" aria-hidden className={cn('size-12', className)}>
        <circle
          cx="50"
          cy="50"
          r="44"
          className={ring}
          stroke="var(--color-line)"
          strokeWidth={5}
        />
        <circle
          cx="50"
          cy="50"
          r="30"
          className={core}
          stroke="var(--color-line)"
          strokeWidth={2}
        />
        <text
          x="50"
          y="52"
          textAnchor="middle"
          dominantBaseline="central"
          fontWeight={900}
          fontSize={34}
          fill="var(--color-ink)"
        >
          {value}€
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 100" aria-hidden className={cn('h-12 w-auto', className)}>
      <rect
        x="5"
        y="10"
        width="150"
        height="80"
        rx="10"
        className={NOTE_FILL[value]}
        stroke="var(--color-line)"
        strokeWidth={5}
      />
      <rect
        x="17"
        y="22"
        width="126"
        height="56"
        rx="6"
        fill="none"
        stroke="var(--color-line)"
        strokeWidth={2}
        opacity={0.35}
      />
      <text
        x="80"
        y="52"
        textAnchor="middle"
        dominantBaseline="central"
        fontWeight={900}
        fontSize={44}
        fill="var(--color-ink)"
      >
        {value} €
      </text>
    </svg>
  );
}
