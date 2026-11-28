import { cn } from '@/lib/cn';

/** ⭐ N — surinktos žvaigždutės. `null` (dar neužkrauta) → tik žvaigždutė, be skaičiaus. */
export function StarCount({ value, className }: { value: number | null; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border-chunky border-line bg-surface px-4 py-1 text-2xl font-black shadow-press-sm',
        className,
      )}
    >
      <span aria-hidden>⭐</span>
      <span className="min-w-[2ch] tabular-nums">{value ?? ''}</span>
    </span>
  );
}
