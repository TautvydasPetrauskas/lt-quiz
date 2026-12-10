'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { CardImage } from '@/components/CardImage';
import { HomeButton } from '@/components/HomeButton';
import { type pressable, Pressable } from '@/components/Pressable';
import { StarCount } from '@/components/StarCount';
import { NEW_TOPICS, TOPICS } from '@/content/catalog';
import { speak } from '@/engine/speech';
import { useAppState } from '@/features/progress/store';
import { SoundToggle } from '@/features/session/SoundToggle';
import { audio } from '@/lib/audio';

import { TopicIcon } from './TopicIcon';

type Tone = NonNullable<Parameters<typeof pressable>[0]>['tone'];

const TONE: Record<string, Tone> = {
  'topic-numbers': 'topic-numbers',
  'topic-plus-minus': 'topic-plusminus',
  'topic-shapes': 'topic-shapes',
  'topic-mix': 'topic-mix',
  'emoji:🔁': 'hint',
};

const CHOOSE = speak('Pasirink, ką nori spręsti.');

export function TopicsScreen() {
  const router = useRouter();
  const { progress, loaded } = useAppState();

  useEffect(() => {
    if (audio.unlocked) {
      void audio.say(CHOOSE);
    }
  }, []);

  return (
    <main className="flex min-h-full flex-col gap-gutter-sm p-4 md:gap-gutter md:p-8">
      <header className="flex items-center justify-between">
        <StarCount value={loaded ? progress.stars : null} />
        <div className="flex items-center gap-gutter-sm">
          <SoundToggle />
          <HomeButton href="/" />
        </div>
      </header>

      <div className="grid flex-1 grid-cols-2 gap-gutter-sm md:grid-cols-3 md:gap-gutter">
        {TOPICS.map((topic) => (
          <Pressable
            key={topic.id}
            size="card"
            tone={TONE[topic.icon] ?? 'surface'}
            className="min-h-32 flex-col gap-2 text-center md:min-h-44"
            // temos pavadinimą pasako sesijos ekranas prieš pirmą užduotį (kad balsai nesusikirstų)
            onClick={() => router.push(`/sesija/${topic.id}`)}
          >
            <CardImage id={topic.id} fallback={<TopicIcon icon={topic.icon} />} />
            {/* tekstas — tėvams; vaikas atpažįsta iš paveikslėlio ir išgirsta balsu */}
            <span className="text-base font-extrabold sm:text-xl md:text-2xl">{topic.title}</span>
          </Pressable>
        ))}
        {/* Naujos užduotys — kiekvienas tipas atskira kortelė čia pat (founderis 2026-11-29) */}
        {NEW_TOPICS.map((topic) => (
          <Pressable
            key={topic.id}
            size="card"
            className="min-h-32 flex-col gap-2 text-center md:min-h-44"
            onClick={() => router.push(`/sesija/${topic.id}`)}
          >
            <CardImage id={topic.id} fallback={<TopicIcon icon={topic.icon} />} />
            <span className="text-base font-extrabold sm:text-xl md:text-2xl">{topic.title}</span>
          </Pressable>
        ))}
        {/* Piešimas — ne užduočių sesija, todėl ne TOPICS kataloge (founderis 2026-11-28) */}
        <Pressable
          size="card"
          tone="topic-draw"
          className="min-h-32 flex-col gap-2 text-center md:min-h-44"
          onClick={() => router.push('/piesti')}
        >
          <CardImage
            id="piesti"
            fallback={
              <span className="text-5xl leading-none md:text-6xl" aria-hidden>
                🎨
              </span>
            }
          />
          <span className="text-base font-extrabold sm:text-xl md:text-2xl">Piešti</span>
        </Pressable>
      </div>
    </main>
  );
}
