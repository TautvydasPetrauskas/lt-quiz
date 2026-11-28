import { cn } from '@/lib/cn';

/**
 * Skaičius — visada šriftu (ne paveikslėliu), tabular-nums, kad 1/7 ir 6/9 būtų aiškūs.
 * Dydis — iš tėvo (text-number / text-number-sm); jei tėvas duoda ir dėžutę (size-*),
 * skaičius jos centre.
 */
export function NumberTile({ value, className }: { value: number; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center leading-none font-black text-ink tabular-nums',
        className,
      )}
    >
      {value}
    </span>
  );
}
