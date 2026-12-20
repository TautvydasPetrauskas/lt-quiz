import { Sprite } from '@/components/Sprite';
import type { SpriteId } from '@/content/sprites';
import { cn } from '@/lib/cn';

/**
 * Krūvelė („Kas priekyje?“): daiktai vienas ant kito. Tvarka — `items` eilė (paskutinis priekyje),
 * vieta — iš `x`, `y` (nesusieta su tvarka). Baltas „apvadas“ — kad uždengtas daiktas aiškiai atsiskirtų.
 */
export function Stack({
  items,
  compact,
}: {
  items: { sprite: SpriteId; x: number; y: number }[];
  /** po krūvele — dar eilė vietų (L5 „sudėk iš eilės“): mažiau vietos */
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        'relative',
        compact
          ? 'size-44 md:size-48 short:size-36 cramped:size-36'
          : 'size-56 max-[380px]:size-48 md:size-80 short:size-40 cramped:size-44',
      )}
      data-testid="stack"
    >
      {items.map((it, i) => (
        <span
          key={it.sprite}
          className="absolute size-[62%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_0.2rem_var(--color-surface)]"
          style={{ left: `${it.x * 100}%`, top: `${it.y * 100}%`, zIndex: i + 1 }}
          data-layer={i}
        >
          <Sprite id={it.sprite} className="size-full" />
        </span>
      ))}
    </div>
  );
}
