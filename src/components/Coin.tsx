import { cn } from '@/lib/cn';

/**
 * Euro centų moneta (parduotuvė): 1, 2, 5 ct — varinės, 10, 20, 50 — auksinės (kaip tikros).
 * Piešiama SVG (skaičiai — tikslūs, assets.md). Didesnė vertė — šiek tiek didesnė moneta.
 */
export function Coin({ value, className }: { value: number; className?: string }) {
  const gold = value >= 10;
  const r = value >= 10 ? 46 : value >= 5 ? 43 : 40;

  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn('size-12', className)}>
      <circle
        cx="50"
        cy="50"
        r={r}
        fill={gold ? 'var(--color-coin-gold)' : 'var(--color-coin-copper)'}
        stroke="var(--color-line)"
        strokeWidth={5}
      />
      <circle
        cx="50"
        cy="50"
        r={r - 9}
        fill="none"
        stroke="var(--color-line)"
        strokeWidth={2}
        opacity={0.35}
      />
      <text
        x="50"
        y="52"
        textAnchor="middle"
        dominantBaseline="central"
        fontWeight={900}
        fontSize={value >= 10 ? 38 : 46}
        fill="var(--color-ink)"
      >
        {value}
      </text>
    </svg>
  );
}
