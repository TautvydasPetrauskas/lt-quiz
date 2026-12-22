import type { Feeling, Who } from '@/content/feelings';
import { cn } from '@/lib/cn';

const INK = 'var(--color-line)';
const W = 3; // kontūro storis (viewBox 100)

/**
 * Veidukas su jausmu („Kaip jaučiasi?“) — SVG, viewBox 100×100. Veikėjas (`who`) keičia tik galvą (plaukai, ausys),
 * jausmą rodo tos pačios dalys: antakiai, akys, burna (+ ašara, skruostai, prakaito lašas).
 * Išsigandęs ir nustebęs — abu plačiomis akimis, bet skiriasi antakiai (susirūpinę / aukštai lankais) ir burna
 * (banguota / „O“), išsigandęs dar su prakaito lašu.
 */
export function FaceView({
  who,
  feeling,
  className,
}: {
  who: Who;
  feeling: Feeling;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn('size-24', className)}
      data-face={feeling}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Head who={who} />
      {/* vaikams veidas truputį žemiau — antakių neuždengia kirpčiukai */}
      <g transform={who === 'boy' || who === 'girl' ? 'translate(0 4)' : undefined}>
        <Expression feeling={feeling} animal={who === 'bear' || who === 'cat'} />
      </g>
    </svg>
  );
}

function Head({ who }: { who: Who }) {
  switch (who) {
    case 'boy':
      return (
        <g stroke={INK} strokeWidth={W}>
          <circle cx={14} cy={56} r={8} fill="var(--color-skin)" />
          <circle cx={86} cy={56} r={8} fill="var(--color-skin)" />
          <circle cx={50} cy={56} r={36} fill="var(--color-skin)" />
          <path
            d="M15 46 Q 16 18 50 18 Q 84 18 85 46 Q 72 30 56 32 L 50 27 L 46 32 Q 28 30 15 46 Z"
            fill="var(--color-hair)"
          />
        </g>
      );
    case 'girl':
      return (
        <g stroke={INK} strokeWidth={W}>
          <circle cx={13} cy={44} r={13} fill="var(--color-hair)" />
          <circle cx={87} cy={44} r={13} fill="var(--color-hair)" />
          <circle cx={50} cy={56} r={36} fill="var(--color-skin)" />
          <path
            d="M14 52 Q 12 16 50 16 Q 88 16 86 52 Q 80 32 66 30 Q 50 38 34 30 Q 20 32 14 52 Z"
            fill="var(--color-hair)"
          />
          <path d="M66 20 L 80 12 L 80 28 Z M66 20 L 52 12 L 52 28 Z" fill="var(--color-cheek)" />
        </g>
      );
    case 'bear':
      return (
        <g stroke={INK} strokeWidth={W}>
          <circle cx={20} cy={24} r={13} fill="var(--color-bear)" />
          <circle cx={80} cy={24} r={13} fill="var(--color-bear)" />
          <circle cx={20} cy={24} r={6} fill="var(--color-bear-light)" strokeWidth={0} />
          <circle cx={80} cy={24} r={6} fill="var(--color-bear-light)" strokeWidth={0} />
          <circle cx={50} cy={54} r={38} fill="var(--color-bear)" />
          <ellipse cx={50} cy={72} rx={19} ry={14} fill="var(--color-bear-light)" />
          <ellipse cx={50} cy={62} rx={6} ry={4} fill={INK} />
        </g>
      );
    case 'cat':
      return (
        <g stroke={INK} strokeWidth={W}>
          <path d="M16 42 L 20 6 L 46 24 Z M84 42 L 80 6 L 54 24 Z" fill="var(--color-cat)" />
          <path
            d="M22 28 L 23 16 L 34 23 Z M78 28 L 77 16 L 66 23 Z"
            fill="var(--color-cheek)"
            strokeWidth={0}
          />
          <circle cx={50} cy={56} r={38} fill="var(--color-cat)" />
          <path d="M46 61 L 54 61 L 50 66 Z" fill="var(--color-cheek)" />
          <path
            d="M14 62 L 30 64 M14 72 L 30 69 M86 62 L 70 64 M86 72 L 70 69"
            fill="none"
            strokeWidth={2}
          />
        </g>
      );
  }
}

function Expression({ feeling, animal }: { feeling: Feeling; animal: boolean }) {
  // gyvūnams burna žemiau (po nosimi)
  const my = animal ? 4 : 0;
  const line = { stroke: INK, strokeWidth: W + 0.5, fill: 'none' } as const;
  const eyes = (r: number) => (
    <>
      <circle cx={37} cy={50} r={r} fill={INK} />
      <circle cx={63} cy={50} r={r} fill={INK} />
    </>
  );
  const wideEyes = (
    <>
      <circle cx={37} cy={50} r={8} fill="var(--color-surface)" stroke={INK} strokeWidth={W} />
      <circle cx={63} cy={50} r={8} fill="var(--color-surface)" stroke={INK} strokeWidth={W} />
      <circle cx={37} cy={51} r={3} fill={INK} />
      <circle cx={63} cy={51} r={3} fill={INK} />
    </>
  );
  const cheeks = (opacity: number, color = 'var(--color-cheek)') => (
    <>
      <circle cx={26} cy={63} r={6} fill={color} opacity={opacity} />
      <circle cx={74} cy={63} r={6} fill={color} opacity={opacity} />
    </>
  );

  switch (feeling) {
    case 'happy':
      return (
        <g>
          {cheeks(0.8)}
          <path d="M30 40 Q 37 35 44 40 M56 40 Q 63 35 70 40" {...line} />
          {eyes(4.5)}
          <path
            d={`M36 ${68 + my} Q 50 ${84 + my} 64 ${68 + my} Q 50 ${74 + my} 36 ${68 + my} Z`}
            fill={INK}
            stroke={INK}
            strokeWidth={W}
          />
        </g>
      );
    case 'sad':
      return (
        <g>
          <path d="M30 41 L 44 36 M56 36 L 70 41" {...line} />
          {eyes(4)}
          <path
            d="M33 57 Q 29 64 33 67 Q 37 64 33 57 Z"
            fill="var(--color-tear)"
            stroke={INK}
            strokeWidth={1.5}
          />
          <path d={`M38 ${78 + my} Q 50 ${66 + my} 62 ${78 + my}`} {...line} />
        </g>
      );
    case 'angry':
      return (
        <g>
          {cheeks(0.6, 'var(--color-wrong-mark)')}
          <path d="M29 36 L 45 44 M55 44 L 71 36" {...line} strokeWidth={W + 2} />
          {eyes(4)}
          <path d={`M38 ${76 + my} Q 50 ${69 + my} 62 ${76 + my}`} {...line} />
        </g>
      );
    case 'scared':
      return (
        <g>
          <path d="M29 38 L 44 32 M56 32 L 71 38" {...line} />
          {wideEyes}
          <path
            d={`M36 ${75 + my} Q 40 ${70 + my} 44 ${75 + my} Q 48 ${80 + my} 52 ${75 + my} Q 56 ${70 + my} 60 ${75 + my} Q 62 ${78 + my} 64 ${75 + my}`}
            {...line}
          />
          <path
            d="M80 30 Q 75 38 80 41 Q 85 38 80 30 Z"
            fill="var(--color-tear)"
            stroke={INK}
            strokeWidth={1.5}
          />
        </g>
      );
    case 'surprised':
      return (
        <g>
          <path d="M28 36 Q 37 26 46 36 M54 36 Q 63 26 72 36" {...line} />
          {wideEyes}
          <ellipse cx={50} cy={75 + my} rx={6} ry={8} fill={INK} />
        </g>
      );
  }
}
