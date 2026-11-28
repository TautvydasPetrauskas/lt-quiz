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
    case 'sprite':
      return <Sprite id={item.sprite} className={cn(item.upsideDown && 'rotate-180', className)} />;
    case 'shape':
      return <Shape shape={item.shape} color={item.color} className={className} />;
    case 'number':
      return <NumberTile value={item.value} className={cn('text-number', className)} />;
  }
}
