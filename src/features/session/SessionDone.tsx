'use client';

import { useRouter } from 'next/navigation';

import { Confetti, Pop, StaggerIn } from '@/components/motion';
import { Pressable } from '@/components/Pressable';

/** Sesijos pabaiga: konfeti, „Valio!“, žvaigždutės po vieną, „Dar!“ ir 🏠. Niekas neblokuoja mygtukų. */
export function SessionDone({
  stars,
  levelUp = false,
  onAgain,
}: {
  stars: number;
  /** bent vieno įgūdžio lygis pakilo — „⬆️ Kitas lygis!“ (balsu ir ženklu) */
  levelUp?: boolean;
  onAgain: () => void;
}) {
  const router = useRouter();

  return (
    // žemame ekrane (telefonas gulsčiai) — viskas vienoje eilėje, kitaip 12 ⭐ + „Kitas lygis“ nustumia mygtukus
    // žemiau ekrano (auditas 2026-12-19)
    <div className="flex flex-1 flex-col items-center justify-center gap-10 short:flex-row short:flex-wrap short:gap-4">
      <Confetti />
      <Pop active>
        <p className="text-6xl font-black md:text-7xl short:text-4xl">🎉 Valio! 🎉</p>
      </Pop>
      {levelUp ? (
        <Pop active>
          <p
            className="rounded-card border-chunky border-line bg-hint px-6 py-2 text-3xl font-black shadow-press-sm md:text-4xl short:px-3 short:py-1 short:text-xl"
            data-testid="level-up"
          >
            ⬆️ Kitas lygis!
          </p>
        </Pop>
      ) : null}
      <p
        className="flex max-w-xl flex-wrap justify-center gap-2 text-5xl short:max-w-xs short:gap-1 short:text-2xl"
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
        <Pressable size="hero" onClick={() => router.push('/temos')} aria-label="Į temas">
          🏠
        </Pressable>
      </div>
    </div>
  );
}
