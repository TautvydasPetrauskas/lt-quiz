import { COLORS, type ColorId, type ShapeId } from '@/content/sprites';
import { cn } from '@/lib/cn';

/**
 * Geometrinės figūros — piešiamos SVG (tikslios, ne generuojami paveikslėliai; assets.md).
 * Spalvos — iš content/sprites.ts COLORS (tas pats šaltinis kaip engine ir balsas).
 * Storas tamsus kontūras — kaip paveikslėlių stilius.
 */
export const SHAPE_PATHS: Record<ShapeId, React.ReactNode> = {
  circle: <circle cx="50" cy="50" r="40" />,
  square: <rect x="12" y="12" width="76" height="76" rx="6" />,
  rectangle: <rect x="5" y="24" width="90" height="52" rx="6" />,
  triangle: <path d="M50 10 L91 86 L9 86 Z" strokeLinejoin="round" />,
  star: (
    <path
      d="M50 6 L62.3 35.6 L94 38.2 L69.9 59 L77.2 90.2 L50 73.5 L22.8 90.2 L30.1 59 L6 38.2 L37.7 35.6 Z"
      strokeLinejoin="round"
    />
  ),
  heart: (
    <path
      d="M50 88 C20 66 6 50 6 32 C6 18 17 8 30 8 C39 8 46 13 50 21 C54 13 61 8 70 8 C83 8 94 18 94 32 C94 50 80 66 50 88 Z"
      strokeLinejoin="round"
    />
  ),
};

type Props = { shape: ShapeId; color: ColorId; className?: string };

export function Shape({ shape, color, className }: Props) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn('size-16 overflow-visible', className)}
      fill={COLORS[color].hex}
      stroke="var(--color-line)"
      strokeWidth={5}
    >
      {SHAPE_PATHS[shape]}
    </svg>
  );
}
