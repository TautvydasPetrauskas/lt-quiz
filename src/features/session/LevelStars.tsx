import { StaggerIn } from '@/components/motion';
import type { Level } from '@/engine/types';
import { cn } from '@/lib/cn';

/**
 * Užduoties lygis: ★★★☆☆ (vaikas neskaito — žvaigždutės, ne „3 lygis“).
 * Founderio sprendimas 2026-11-28: lygis rodomas visada (ir kylant, ir krentant).
 * Pasikeitus lygiui — žvaigždutės įšoka iš naujo (key = level).
 */
export function LevelStars({ level }: { level: Level }) {
  return (
    <div
      key={level}
      className="flex items-center gap-0.5 text-sm leading-none md:text-base"
      title={`Lygis ${level} iš 5`}
    >
      <span className="sr-only">{`Lygis ${level} iš 5`}</span>
      {([1, 2, 3, 4, 5] as const).map((l, i) => (
        <StaggerIn key={l} index={i} total={5}>
          <span aria-hidden className={cn(l <= level ? 'text-star' : 'text-muted-deep')}>
            ★
          </span>
        </StaggerIn>
      ))}
    </div>
  );
}
