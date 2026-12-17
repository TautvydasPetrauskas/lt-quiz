'use client';

import { useRouter } from 'next/navigation';

import { NumberTile } from '@/components/NumberTile';
import { Pressable } from '@/components/Pressable';
import { Shape } from '@/components/Shape';
import { Sprite } from '@/components/Sprite';
import { GoalsChip } from '@/features/goals/GoalsChip';
import { ParentGate } from '@/features/parent/ParentGate';
import { audio } from '@/lib/audio';

/** Pradžia: vienas didelis „Žaisti“. Šis paspaudimas atrakina garsą (iOS) ir užkrauna efektus. */
export function HomeScreen() {
  const router = useRouter();

  return (
    <main className="relative flex min-h-full flex-col items-center justify-center gap-8 p-6 md:gap-10 short:gap-4">
      {/* „logotipas“ — tie patys elementai kaip užduotyse */}
      <div className="flex items-end gap-2 sm:gap-3 md:gap-5" aria-hidden>
        <Shape shape="triangle" color="yellow" className="size-10 sm:size-16 md:size-24" />
        <Sprite id="apple" className="size-12 sm:size-20 md:size-28" />
        <NumberTile value={123} className="text-5xl sm:text-7xl md:text-8xl" />
        <Sprite id="duck" className="size-12 sm:size-20 md:size-28" />
        <Shape shape="star" color="purple" className="size-10 sm:size-16 md:size-24" />
      </div>

      <h1 className="text-4xl font-black md:text-5xl">Užduotėlės</h1>

      <Pressable
        size="hero"
        tone="primary"
        className="animate-[pulse-soft_1.6s_ease-in-out_infinite]"
        onClick={() => {
          audio.unlock();
          void audio.preloadSfx();
          router.push('/temos');
        }}
      >
        ▶ Žaisti
      </Pressable>

      <GoalsChip />

      <ParentGate className="absolute right-4 bottom-4" />
    </main>
  );
}
