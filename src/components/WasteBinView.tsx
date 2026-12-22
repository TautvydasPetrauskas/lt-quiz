import type { WasteBin } from '@/engine/types';
import { cn } from '@/lib/cn';

const INK = 'var(--color-line)';
const WHITE = 'var(--color-surface)';

const COLOR: Record<WasteBin, string> = {
  paper: 'var(--color-bin-paper)',
  plastic: 'var(--color-bin-plastic)',
  glass: 'var(--color-bin-glass)',
  food: 'var(--color-bin-food)',
};

/**
 * Atliekų konteineris („Kur išmesti?“) — SVG, viewBox 100×100. Spalva kaip Lietuvoje (popierius — mėlyna,
 * plastikas — geltona, stiklas — žalia, maisto atliekos — ruda) ir baltas ženklas priekyje, kad vaikas suprastų
 * ir nežinodamas spalvų: lapas su eilutėmis, butelis su kamšteliu, stiklainis, obuolio graužtukas.
 */
export function WasteBinView({ bin, className }: { bin: WasteBin; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn('size-24', className)}
      data-bin={bin}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g stroke={INK} strokeWidth={3}>
        {/* ratukai, korpusas, dangtis */}
        <circle cx={30} cy={91} r={5} fill={INK} />
        <circle cx={70} cy={91} r={5} fill={INK} />
        <path d="M20 30 L 80 30 L 74 88 L 26 88 Z" fill={COLOR[bin]} />
        <rect x={14} y={18} width={72} height={13} rx={4} fill={COLOR[bin]} />
        <rect x={42} y={11} width={16} height={8} rx={3} fill={COLOR[bin]} />
      </g>
      <g stroke={INK} strokeWidth={2.5} fill={WHITE}>
        {bin === 'paper' && (
          <>
            <path d="M37 42 L 57 42 L 64 49 L 64 76 L 37 76 Z" />
            <path d="M43 54 L 58 54 M43 61 L 58 61 M43 68 L 54 68" fill="none" />
          </>
        )}
        {bin === 'plastic' && (
          <path d="M46 40 L 54 40 L 54 46 Q 62 50 62 58 L 62 76 Q 62 78 60 78 L 40 78 Q 38 78 38 76 L 38 58 Q 38 50 46 46 Z" />
        )}
        {bin === 'glass' && (
          <>
            <rect x={40} y={42} width={20} height={6} rx={2} />
            <path d="M38 50 Q 36 50 36 54 L 36 74 Q 36 78 40 78 L 60 78 Q 64 78 64 74 L 64 54 Q 64 50 62 50 Z" />
          </>
        )}
        {bin === 'food' && (
          <>
            <path d="M42 44 Q 50 40 58 44 Q 52 50 54 60 Q 52 70 58 76 Q 50 80 42 76 Q 48 70 46 60 Q 48 50 42 44 Z" />
            <path d="M50 42 L 52 36" fill="none" />
            <path d="M52 37 Q 58 32 62 36 Q 56 40 52 37 Z" />
          </>
        )}
      </g>
    </svg>
  );
}
