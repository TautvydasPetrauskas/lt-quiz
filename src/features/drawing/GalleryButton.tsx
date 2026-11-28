'use client';

import { useRouter } from 'next/navigation';

import { Pressable } from '@/components/Pressable';
import { audio } from '@/lib/audio';

/**
 * Atgal į visus piešinėlius. Ne 🏠 (founderis 2026-11-28: „nematau, kur išeiti atgal į visus piešinėlius“) —
 * ikona = mažų paveikslėlių tinklelis, kaip pasirinkimo ekranas. Didesnis už kitus ir su rodykle.
 */
export function GalleryButton() {
  const router = useRouter();

  return (
    <Pressable
      size="free"
      aria-label="Visi piešinėliai"
      className="h-14 gap-0.5 rounded-full px-2 md:h-16 md:gap-1 md:px-3"
      onClick={() => {
        audio.stopVoice();
        router.push('/piesti');
      }}
    >
      <span className="text-2xl leading-none font-black" aria-hidden>
        ←
      </span>
      <svg viewBox="0 0 40 40" className="size-8 md:size-10" aria-hidden>
        {[
          [2, 2, 'var(--color-topic-plusminus)'],
          [22, 2, 'var(--color-topic-numbers)'],
          [2, 22, 'var(--color-hint)'],
          [22, 22, 'var(--color-topic-mix)'],
        ].map(([x, y, fill]) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="16"
            height="16"
            rx="4"
            fill={fill as string}
            stroke="var(--color-line)"
            strokeWidth="2.5"
          />
        ))}
      </svg>
    </Pressable>
  );
}
