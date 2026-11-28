/**
 * „Atšaukti“ — sava rodyklė vietoj sistemos ↩️ (founderis: „galėtų gražesnis būti“).
 * Tas pats stilius kaip visur: storas tamsus kontūras, užapvalinti galai, ryški spalva viduje.
 */
const ARC = 'M27 31 C 37 26, 36 10, 23 10 L 14 10';

export function UndoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path d={ARC} fill="none" stroke="var(--color-line)" strokeWidth="10" strokeLinecap="round" />
      <path
        d={ARC}
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <polygon
        points="16,2 4,10 16,18"
        fill="var(--color-primary)"
        stroke="var(--color-line)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
