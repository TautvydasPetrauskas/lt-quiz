/** „Gatava“ varnelė — tas pats stilius kaip `UndoIcon`: storas kontūras, ryški spalva viduje. */
const PATH = 'M9 21 L17 29 L32 11';

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path
        d={PATH}
        fill="none"
        stroke="var(--color-line)"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={PATH}
        fill="none"
        stroke="var(--color-surface)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
