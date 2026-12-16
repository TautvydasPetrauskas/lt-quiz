import { FURNITURE } from '@/content/space';
import type { SpriteId } from '@/content/sprites';
import { cn } from '@/lib/cn';

import { Sprite } from './Sprite';

/**
 * Maža scena: baldas + daiktas ant jo arba po juo („Trumpi sakiniai“). Daikto vieta — ta pati geometrija kaip
 * „Kur padėti?“ (`FURNITURE.on`); po baldu — ant grindų, priekyje (mažoje plytelėje už kojų nesimato).
 */
export function SceneView({
  furniture,
  item,
  rel,
  className,
}: {
  furniture: SpriteId;
  item: SpriteId;
  rel: 'on' | 'under';
  className?: string;
}) {
  const geo = FURNITURE.find((f) => f.sprite === furniture);
  // mažoje plytelėje daiktas turi aiškiai matytis: po baldu — didesnis nei „Kur padėti?“ ir priekyje (ant grindų)
  const at = geo
    ? rel === 'on'
      ? { ...geo.on, s: 0.42 }
      : { x: geo.under.x, y: 0.8, s: 0.4 }
    : { x: 0.5, y: 0.5, s: 0.4 };
  return (
    <span
      className={cn('relative inline-flex', className)}
      data-scene={`${item}-${rel}-${furniture}`}
    >
      <span
        className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${at.x * 100}%`,
          top: `${at.y * 100}%`,
          width: `${at.s * 100}%`,
          height: `${at.s * 100}%`,
        }}
      >
        <Sprite id={item} className="size-full" />
      </span>
      <Sprite id={furniture} className="relative z-10 size-full" />
    </span>
  );
}
