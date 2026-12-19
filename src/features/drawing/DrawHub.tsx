'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { HomeButton } from '@/components/HomeButton';
import { Pressable } from '@/components/Pressable';
import { COLORING_PICTURES } from '@/content/coloring';
import { DRAW_HUB_PHRASE } from '@/content/drawing';
import { speak } from '@/engine/speech';
import { SoundToggle } from '@/features/session/SoundToggle';
import { audio } from '@/lib/audio';
import { useHydrated } from '@/lib/useHydrated';

import { ColoringSvg } from './ColoringSvg';
import { type Fills, loadFills } from './storage';

const INTRO = speak(DRAW_HUB_PHRASE);

/** „Ką piešim?“ — pirma kortelė: tuščia lenta; toliau spalvinimo paveikslėliai (su jau nuspalvintomis spalvomis). */
export function DrawHub() {
  const router = useRouter();
  const hydrated = useHydrated();
  // nuspalvintos miniatiūros — tik naršyklėje (serveryje localStorage nėra)
  const fills: Record<string, Fills> = hydrated
    ? Object.fromEntries(COLORING_PICTURES.map((p) => [p.id, loadFills(p.id)]))
    : {};

  useEffect(() => {
    if (audio.unlocked) {
      void audio.say(INTRO);
    }
  }, []);

  return (
    <main className="flex min-h-full flex-col gap-gutter-sm p-4 md:gap-gutter md:p-8">
      <header className="flex items-center justify-end gap-gutter-sm">
        <SoundToggle />
        {/* „Piešti“ dabar pasiekiama ir iš pradžios ekrano — 🏠 grįžta į pradžią (founderis 2026-12-18) */}
        <HomeButton href="/" />
      </header>
      <div className="grid grid-cols-2 gap-gutter-sm sm:grid-cols-3 md:gap-gutter lg:grid-cols-4">
        <Pressable
          size="card"
          tone="topic-draw"
          aria-label="Piešimo lenta"
          className="aspect-square flex-col gap-2"
          onClick={() => router.push('/piesti/lenta')}
        >
          <span className="text-6xl md:text-7xl" aria-hidden>
            🖍️
          </span>
        </Pressable>
        {COLORING_PICTURES.map((p) => (
          <Pressable
            key={p.id}
            size="card"
            aria-label={p.title}
            className="aspect-square overflow-hidden p-2"
            onClick={() => router.push(`/piesti/${p.id}`)}
          >
            <ColoringSvg
              picture={p}
              fills={fills[p.id] ?? {}}
              className="pointer-events-none size-full"
            />
          </Pressable>
        ))}
      </div>
    </main>
  );
}
