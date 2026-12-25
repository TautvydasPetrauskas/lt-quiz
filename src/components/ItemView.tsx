import type { Item } from '@/engine/types';
import { cn } from '@/lib/cn';

import { ClockFace } from './ClockFace';
import { DayCar } from './DayCar';
import { FaceView } from './FaceView';
import { FlagView } from './FlagView';
import { NumberTile } from './NumberTile';
import { CardView, SnowmanView } from './PuzzleItems';
import { SceneView } from './SceneView';
import { Shape } from './Shape';
import { SkyView } from './SkyView';
import { SolidView } from './SolidView';
import { Sprite } from './Sprite';
import { WasteBinView } from './WasteBinView';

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
      if (item.price !== undefined) {
        // prekė su kainos etikete („Ką nupirksi?“): kaina — skaičius šriftu
        return (
          <span className="inline-flex flex-col items-center gap-1 short:gap-0">
            <Sprite id={item.sprite} className={cn(look, className)} />
            <span className="rounded-full border-2 border-line bg-surface px-3 text-2xl leading-9 font-black tabular-nums md:text-3xl md:leading-11 short:text-lg short:leading-6">
              {item.price} ct
            </span>
          </span>
        );
      }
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
    case 'letter':
      // raidė — šriftu, kaip skaičius (Nunito, founderis 2026-12-13)
      return (
        <span
          className={cn(
            'inline-flex items-center justify-center text-number leading-none font-black text-ink',
            className,
          )}
        >
          {item.value}
        </span>
      );
    case 'word':
      return (
        <span
          className={cn(
            'inline-flex items-center justify-center px-1 text-3xl leading-none font-black whitespace-nowrap text-ink max-[380px]:text-2xl md:text-4xl short:text-xl',
            className,
          )}
        >
          {item.value}
        </span>
      );
    case 'digital':
      // skaitmeninis laikrodis — tamsus ekranėlis, skaitmenys šriftu (lygiaplačiai, kad 11:00 ir 18:00 nešokinėtų)
      return (
        <span
          className={cn(
            'inline-flex items-center justify-center rounded-tile bg-ink px-3 py-1 leading-none font-black text-surface tabular-nums',
            className,
          )}
        >
          {String(item.hour).padStart(2, '0')}:{String(item.minute).padStart(2, '0')}
        </span>
      );
    case 'clock':
      return <ClockFace hour={item.hour} minute={item.minute} className={className} />;
    case 'flag':
      return <FlagView stripes={item.stripes} vertical={item.vertical} className={className} />;
    case 'day':
      return <DayCar day={item.day} number={item.number} className={className} />;
    case 'card':
      return <CardView size={item.size} cells={item.cells} className={className} />;
    case 'snowman':
      return <SnowmanView numbers={item.numbers} className={className} />;
    case 'sky':
      return <SkyView part={item.part} className={className} />;
    case 'solid':
      return <SolidView solid={item.solid} color={item.color} className={className} />;
    case 'wasteBin':
      return <WasteBinView bin={item.bin} className={className} />;
    case 'face':
      return <FaceView who={item.who} feeling={item.feeling} className={className} />;
    case 'scene':
      return (
        <SceneView
          furniture={item.furniture}
          item={item.item}
          rel={item.rel}
          className={className}
        />
      );
  }
}
