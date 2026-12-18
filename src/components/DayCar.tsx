import { cn } from '@/lib/cn';

/** Dienų spalvos (tokenai `--color-day-*`) — pilnos klasės, kad Tailwind jas rastų. */
const BG = [
  'bg-day-1',
  'bg-day-2',
  'bg-day-3',
  'bg-day-4',
  'bg-day-5',
  'bg-day-6',
  'bg-day-7',
] as const;

/**
 * Savaitės dienos vagonėlis: visada tos pačios spalvos (pirmadienis raudonas … sekmadienis violetinis),
 * baltame „lange“ — dienos eilės skaičius 1–7 (pirma-dienis = 1) arba tuščias langas (L5).
 * `className` — dėžutės dydis.
 */
export function DayCar({
  day,
  number,
  className,
}: {
  day: number;
  number: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex size-14 items-center justify-center rounded-xl border-chunky border-line',
        BG[day % 7],
        className,
      )}
      data-day={day}
    >
      <span className="inline-flex size-3/5 items-center justify-center rounded-full border-2 border-line bg-surface text-2xl leading-none font-black text-ink tabular-nums md:text-4xl short:text-xl">
        {number ? day + 1 : null}
      </span>
    </span>
  );
}
