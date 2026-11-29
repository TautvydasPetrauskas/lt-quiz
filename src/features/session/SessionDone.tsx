'use client';

import { useRouter } from 'next/navigation';

import { Confetti, Pop, StaggerIn } from '@/components/motion';
import { Pressable } from '@/components/Pressable';

/** Sesijos pabaiga: konfeti, „Valio!“, žvaigždutės po vieną, „Dar!“ ir 🏠. Niekas neblokuoja mygtukų. */
export function SessionDone({
  stars,
  onAgain,
  backHref = '/temos',
}: {
  stars: number;
  onAgain: () => void;
  backHref?: string;
}) {
  const router = useRouter();

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10">
      <Confetti />
      <Pop active>
        <p className="text-6xl font-black md:text-7xl">🎉 Valio! 🎉</p>
      </Pop>
      <p
        className="flex max-w-xl flex-wrap justify-center gap-2 text-5xl"
        aria-label={`${stars} žvaigždutės`}
      >
        {Array.from({ length: Math.max(stars, 1) }, (_, i) => (
          <StaggerIn key={i} index={i} total={Math.max(stars, 1)}>
            <span className={stars === 0 ? 'opacity-30' : undefined}>⭐</span>
          </StaggerIn>
        ))}
      </p>
      <div className="flex gap-gutter">
        <Pressable size="hero" tone="primary" onClick={onAgain} aria-label="Dar kartą">
          🔁 Dar!
        </Pressable>
        <Pressable size="hero" onClick={() => router.push(backHref)} aria-label="Į temas">
          🏠
        </Pressable>
      </div>
    </div>
  );
}
