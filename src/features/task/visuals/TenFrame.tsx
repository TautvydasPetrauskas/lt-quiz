import { CrossOut } from '@/components/motion';
import type { FrameCell } from '@/engine/help';
import { cn } from '@/lib/cn';

/**
 * Dešimtukas (iki 5 — penketukas): langeliai per visą plotą, taškai — dideli žetonai su kontūru,
 * kad iš toli matytųsi, kiek (founderis 2026-12-14: „šlykštus, viską pagražinti“ — buvo maži taškeliai).
 * `value` — tiek pirmų langelių užpildyta („Rask poras“); `cells` — kiekvieno langelio būsena (pagalba lygybei).
 */
export function TenFrame({
  value = 0,
  cells,
  size,
  className,
}: {
  value?: number;
  cells?: readonly (FrameCell | undefined)[];
  size: 5 | 10;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'grid grid-cols-5 gap-1 rounded-tile bg-muted p-1.5 md:gap-1.5 md:p-2',
        size === 5 ? 'grid-rows-1' : 'grid-rows-2',
        className ?? 'size-full',
      )}
    >
      {Array.from({ length: size }, (_, i) => {
        const cell = cells ? cells[i] : i < value ? 'first' : undefined;
        return (
          <span
            key={i}
            data-cell={cell ?? 'empty'}
            className="flex aspect-square items-center justify-center self-center rounded-full bg-surface"
          >
            {cell === 'gap' ? (
              <span className="size-[80%] rounded-full border-2 border-dashed border-ink-soft" />
            ) : cell === 'gone' ? (
              <CrossOut className="size-[80%]">
                <Dot className="size-full bg-primary" />
              </CrossOut>
            ) : cell ? (
              <Dot
                className={cn('size-[80%]', cell === 'second' ? 'bg-topic-numbers' : 'bg-primary')}
              />
            ) : null}
          </span>
        );
      })}
    </span>
  );
}

const Dot = ({ className }: { className: string }) => (
  <span className={cn('rounded-full border-2 border-line', className)} />
);

/**
 * Tarpinė pagalba po 2-os klaidos (engine/help.ts `tenFrameHelp`): lygybė dešimtukuose — vaikas suskaičiuoja
 * pats. Du dešimtukai šalia (iki 20), siaurame ekrane — vienas po kitu.
 */
export function TenFrameHelp({ cells }: { cells: readonly FrameCell[] }) {
  const frames = Math.ceil(cells.length / 10);
  return (
    <span
      data-testid="ten-frame-help"
      className="flex flex-wrap items-center justify-center gap-2 md:gap-gutter-sm"
    >
      {Array.from({ length: frames }, (_, f) => (
        <TenFrame
          key={f}
          size={10}
          cells={cells.slice(f * 10, f * 10 + 10)}
          className="w-36 sm:w-44 md:w-64 short:w-32"
        />
      ))}
    </span>
  );
}
