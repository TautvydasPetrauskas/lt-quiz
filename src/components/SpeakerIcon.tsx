/**
 * Garsiakalbis su bangomis — „paklausyk užduoties“. Savas SVG (ne emoji): storas kontūras kaip visur,
 * bangos aiškiai rodo „skamba“. `waves` — kiek bangų (animacijai, kol kalba).
 */
export function SpeakerIcon({
  className,
  waves = 2,
  muted = false,
}: {
  className?: string;
  waves?: 0 | 1 | 2;
  /** išjungtas garsas — vietoj bangų ✕ */
  muted?: boolean;
}) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        d="M6 18 H 15 L 26 8 V 40 L 15 30 H 6 Z"
        fill="var(--color-surface)"
        stroke="var(--color-line)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {muted && (
        <path
          d="M32 17 L 44 31 M44 17 L 32 31"
          fill="none"
          stroke="var(--color-line)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}
      {!muted && waves >= 1 && (
        <path
          d="M32 17 Q 38 24 32 31"
          fill="none"
          stroke="var(--color-line)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}
      {!muted && waves >= 2 && (
        <path
          d="M37 11 Q 47 24 37 37"
          fill="none"
          stroke="var(--color-line)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
