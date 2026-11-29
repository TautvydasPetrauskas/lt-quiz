'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { HomeButton } from '@/components/HomeButton';
import { Pressable } from '@/components/Pressable';
import { NEW_TOPICS } from '@/content/catalog';
import { speak } from '@/engine/speech';
import { SoundToggle } from '@/features/session/SoundToggle';
import { audio } from '@/lib/audio';

import { TopicIcon } from './TopicIcon';

const CHOOSE = speak('Pasirink, ką nori spręsti.');

/** 🆕 Naujos užduotys — kiekvienas tipas atskira kortelė; sesija tik iš to tipo (founderis 2026-11-29). */
export function NewTasksScreen() {
  const router = useRouter();

  useEffect(() => {
    if (audio.unlocked) {
      void audio.say(CHOOSE);
    }
  }, []);

  return (
    <main className="flex min-h-full flex-col gap-gutter-sm p-4 md:gap-gutter md:p-8">
      <header className="flex items-center justify-end gap-gutter-sm">
        <SoundToggle />
        <HomeButton />
      </header>
      <div className="grid grid-cols-2 gap-gutter-sm sm:grid-cols-3 md:gap-gutter">
        {NEW_TOPICS.map((topic) => (
          <Pressable
            key={topic.id}
            size="card"
            className="min-h-32 flex-col gap-2 sm:min-h-40"
            onClick={() => router.push(`/sesija/${topic.id}`)}
          >
            <TopicIcon icon={topic.icon} />
            {/* tekstas — tėvams; vaikas atpažįsta iš paveikslėlio ir išgirsta balsu */}
            <span className="text-center text-base font-extrabold md:text-xl">{topic.title}</span>
          </Pressable>
        ))}
      </div>
    </main>
  );
}
