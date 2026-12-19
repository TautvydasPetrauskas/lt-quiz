'use client';

import { useRouter } from 'next/navigation';

import { Pressable } from '@/components/Pressable';
import { Sprite } from '@/components/Sprite';
import { stickerCount, todayState, visibleGoals } from '@/engine/goals';
import { audio } from '@/lib/audio';

import { useGoals, useToday } from './store';

export function GoalsChip() {
  const router = useRouter();
  const { goals } = useGoals();
  const list = visibleGoals(goals);

  const day = useToday();
  const waiting = list.some((g) => todayState(g, day) === 'can-mark');

  return (
    <Pressable
      size="card"
      aria-label="Mano tikslai"
      className="flex-col gap-1 bg-hint p-2 text-lg md:text-2xl short:flex-row"
      onClick={() => {
        audio.unlock();
        void audio.preloadSfx();
        router.push('/tikslai');
      }}
    >
      <Sprite id="rainbow" className="size-16 md:size-20 short:size-14" />
      <span className="flex flex-col items-center">
        Tikslų lenta
        {list.length > 0 && (
          <span className="flex flex-wrap justify-center gap-x-2 text-sm md:text-base">
            {list.map((g) => (
              <span key={g.id}>
                {g.icon}
                {stickerCount(g)}/{g.days}
              </span>
            ))}
          </span>
        )}
      </span>
      {waiting && (
        <span
          className="absolute -top-2 -right-2 size-6 rounded-full border-chunky border-line bg-primary"
          aria-hidden
        />
      )}
    </Pressable>
  );
}
