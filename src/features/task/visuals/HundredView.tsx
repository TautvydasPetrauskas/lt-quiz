import { cn } from '@/lib/cn';

/**
 * Šimtalentės dalis („Skaičių lentelė“, 1 kl.): vienodo dydžio langeliai kaip tikroje lentelėje; „?“ — geltonas,
 * tušti langeliai — blankūs (matosi, kad ten yra skaičius, tik nerodomas), `null` — nepiešiama.
 */
export function HundredView({ rows }: { rows: (number | '?' | '' | null)[][] }) {
  const cols = rows[0]?.length ?? 0;
  return (
    <div
      className="grid gap-1 md:gap-2"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      data-testid="hundred"
    >
      {rows.flatMap((row, r) =>
        row.map((cell, c) =>
          cell === null ? (
            <span key={`${r}-${c}`} />
          ) : (
            <span
              key={`${r}-${c}`}
              data-cell={cell}
              className={cn(
                'flex size-14 items-center justify-center rounded-xl border-chunky text-2xl font-black tabular-nums max-[380px]:size-12 max-[380px]:text-xl md:size-20 md:text-4xl short:size-11 short:text-xl',
                cell === '?'
                  ? 'border-line bg-hint text-ink'
                  : cell === ''
                    ? 'border-muted bg-muted/40'
                    : 'border-line bg-surface text-ink',
              )}
            >
              {cell}
            </span>
          ),
        ),
      )}
    </div>
  );
}
