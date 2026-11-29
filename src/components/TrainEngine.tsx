import { cn } from '@/lib/cn';

/**
 * Garvežys „Kelintas eilėje?“ traukinukui. Nupieštas važiuojantis į KAIRĘ (kabina dešinėje — prie vagonėlių);
 * `facing="right"` — veidrodžiu. SVG, be skaičių ir užrašų. Spalvos — tokenai.
 */
export function TrainEngine({
  facing = 'left',
  className,
}: {
  facing?: 'left' | 'right';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn(
        'size-14 shrink-0 overflow-visible',
        facing === 'right' && '-scale-x-100',
        className,
      )}
      stroke="var(--color-line)"
      strokeWidth={5}
      strokeLinejoin="round"
    >
      {/* kaminas ir dūmelis */}
      <circle cx="22" cy="10" r="7" fill="var(--color-muted)" />
      <rect x="16" y="22" width="14" height="20" rx="2" fill="var(--color-ink-soft)" />
      {/* katilas */}
      <rect x="8" y="40" width="56" height="30" rx="8" fill="var(--color-wrong-mark)" />
      {/* kabina su langu */}
      <rect x="58" y="22" width="34" height="48" rx="4" fill="var(--color-topic-numbers)" />
      <rect x="66" y="30" width="18" height="16" rx="3" fill="var(--color-surface)" />
      {/* priekinis buferis */}
      <path d="M8 62 L0 74 L14 74 Z" fill="var(--color-hint)" />
      {/* ratai */}
      <circle cx="24" cy="80" r="11" fill="var(--color-ink)" />
      <circle cx="50" cy="80" r="11" fill="var(--color-ink)" />
      <circle cx="78" cy="80" r="11" fill="var(--color-ink)" />
    </svg>
  );
}
