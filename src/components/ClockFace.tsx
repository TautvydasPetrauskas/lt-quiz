import { cn } from '@/lib/cn';

/**
 * Rodyklinis laikrodis — piešiamas SVG (tikslumui, assets.md). Kaip vaikiškas mokomasis laikrodis:
 * visi 12 skaičių, trumpa stora valandų rodyklė, ilga plona minučių rodyklė (skirtingų spalvų).
 * Valandų rodyklė pusvalandį stovi tarp skaičių — kaip tikrame laikrodyje.
 */
export function ClockFace({
  hour,
  minute,
  className,
}: {
  hour: number;
  minute: number;
  className?: string;
}) {
  const hourDeg = ((hour % 12) + minute / 60) * 30;
  const minuteDeg = minute * 6;
  const at = (deg: number, r: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    // apvalinam — kitaip serverio ir naršyklės trupmenos skiriasi (hidratacijos klaida)
    const round = (v: number) => Math.round(v * 100) / 100;
    return { x: round(50 + r * Math.cos(rad)), y: round(50 + r * Math.sin(rad)) };
  };
  const hourEnd = at(hourDeg, 19);
  const minuteEnd = at(minuteDeg, 27);

  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={`${hour}:${String(minute).padStart(2, '0')}`}
      className={cn('size-24', className)}
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="var(--color-surface)"
        stroke="var(--color-line)"
        strokeWidth="5"
      />
      {Array.from({ length: 12 }, (_, i) => {
        const n = i + 1;
        const p = at(n * 30, 36);
        return (
          <text
            key={n}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={n >= 10 ? 11 : 13}
            fontWeight={900}
            fill="var(--color-ink)"
          >
            {n}
          </text>
        );
      })}
      <line
        x1="50"
        y1="50"
        x2={minuteEnd.x}
        y2={minuteEnd.y}
        stroke="var(--color-primary)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="50"
        x2={hourEnd.x}
        y2={hourEnd.y}
        stroke="var(--color-line)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="50" cy="50" r="4.5" fill="var(--color-line)" />
    </svg>
  );
}
