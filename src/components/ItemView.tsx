import type { Item } from '@/engine/types';
import { cn } from '@/lib/cn';

import { NumberTile } from './NumberTile';
import { Shape } from './Shape';
import { Sprite } from './Sprite';

/**
 * Bet kuris engine `Item` (sprite / figūra / skaičius) — vienas komponentas visiems renderiams.
 * `className` nustato dėžutės dydį (pvz. `size-16`); skaičiui — šrifto dydį.
 */
export function ItemView({ item, className }: { item: Item; className?: string }) {
  switch (item.kind) {
    case 'sprite': {
      const look = cn(
        item.upsideDown && 'rotate-180',
        item.mirrored && '-scale-x-100',
        item.silhouette && 'brightness-0',
      );
      if (item.scale === undefined) {
        return <Sprite id={item.sprite} className={cn(look, className)} />;
      }
      // dėžutė lieka pilno dydžio (variantai vienodi), mažėja tik paveikslėlis joje
      return (
        <span className={cn('inline-flex size-16 items-center justify-center', className)}>
          <span className="inline-flex size-full" style={{ transform: `scale(${item.scale})` }}>
            <Sprite id={item.sprite} className={cn(look, 'size-full')} />
          </span>
        </span>
      );
    }
    case 'shape':
      return <Shape shape={item.shape} color={item.color} className={className} />;
    case 'number':
      return <NumberTile value={item.value} className={cn('text-number', className)} />;
  }
}
