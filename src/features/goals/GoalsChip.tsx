'use client';

import { useRouter } from 'next/navigation';

import { Pressable } from '@/components/Pressable';
import { stickerCount, todayState, visibleGoals } from '@/engine/goals';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

import { today, useGoals } from './store';

/**
 * Pradžios ekrane: tikslų lenta — tik jei tėvai sukūrė tikslą (kitaip vaiko kelyje nieko naujo).
 * Ikona + lipdukai skaičiumi; jei šiandien dar galima klijuoti — oranžinis taškas.
 */
export function GoalsChip({ className }: { className?: string }) {
  const router = useRouter();
  const { goals, loaded } = useGoals();
  const list = visibleGoals(goals);
  if (!loaded || list.length === 0) {
    return null;
  }
  const day = today();
  const waiting = list.some((g) => todayState(g, day) === 'can-mark');

  return (
    <Pressable
      size="card"
      aria-label="Mano tikslai"
      className={cn('gap-4 px-6 py-3 text-2xl md:text-3xl', className)}
      onClick={() => {
        audio.unlock();
        void audio.preloadSfx();
        router.push('/tikslai');
      }}
    >
      {list.map((g) => (
        <span key={g.id} className="flex items-center gap-1">
          <span aria-hidden>{g.icon}</span>
          <span className="tabular-nums">
            {stickerCount(g)}/{g.days}
          </span>
        </span>
      ))}
      {waiting && (
        <span
          className="absolute -top-2 -right-2 size-6 rounded-full border-chunky border-line bg-primary"
          aria-hidden
        />
      )}
    </Pressable>
  );
}
