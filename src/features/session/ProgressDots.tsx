import { cn } from '@/lib/cn';

/** ● ● ● ○ ○ — kiek užduočių sesijoje įveikta. Ne skaičiai — vaikas mato „kiek liko“. */
export function ProgressDots({ total, done }: { total: number; done: number }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2" aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn(
            'size-3 rounded-full border-2 border-line transition-colors duration-200 sm:size-3.5 md:size-5',
            i < done ? 'bg-star' : 'bg-surface',
          )}
        />
      ))}
    </div>
  );
}
