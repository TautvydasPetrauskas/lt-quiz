'use client';

import { useRouter } from 'next/navigation';

import { CardImage } from '@/components/CardImage';
import { Meadow } from '@/components/Meadow';
import { Pressable } from '@/components/Pressable';
import { Sprite } from '@/components/Sprite';
import { StarCount } from '@/components/StarCount';
import { GRADES } from '@/content/catalog';
import { GoalsChip } from '@/features/goals/GoalsChip';
import { ParentGate } from '@/features/parent/ParentGate';
import { HomeProgramFaq } from '@/features/parent/ProgramFaq';
import { useAppState } from '@/features/progress/store';
import { audio } from '@/lib/audio';
import { setGrade } from '@/lib/grade';

export function HomeScreen() {
  const router = useRouter();
  const { progress, loaded } = useAppState();
  function start(path: string) {
    audio.unlock();
    void audio.preloadSfx();
    router.push(path);
  }
  return (
    <main className="relative isolate flex min-h-full flex-col p-4 md:p-7 short:p-2">
      <div className="absolute inset-x-0 top-0 -z-10 h-dvh">
        <Meadow />
      </div>
      <header className="flex items-center justify-between">
        <StarCount value={loaded ? progress.stars : null} />
        <ParentGate className="rounded-full bg-surface/80 text-ink" />
      </header>
      {/* iPad gulsčiai (768 aukščio) turi tilpti be slinkimo — auditas 2026-12-18: apačia buvo nukirpta */}
      <div className="my-auto flex flex-col items-center gap-5 pb-4 md:gap-5 short:gap-2 short:pb-3 cramped:gap-4">
        <div className="flex flex-col items-center short:flex-row">
          <div aria-hidden className="flex items-end justify-center">
            <Sprite id="star" className="mb-5 size-12 -rotate-12 md:size-20 short:hidden" />
            <Sprite id="duck" className="size-32 md:size-40 short:size-20" />
            <Sprite id="apple" className="size-14 rotate-12 md:size-24 short:hidden" />
          </div>
          <h1 className="wordmark -mt-2 text-5xl font-black tracking-tight md:text-7xl short:text-5xl">
            Užduotėlės
          </h1>
        </div>
        {/* kas čia — tėvams (founderis 2026-12-18: „landing page jokio užrašo, kas čia yra“) */}
        <p className="-mt-3 rounded-full bg-surface/80 px-4 py-1 text-center text-base font-bold text-ink-soft md:-mt-5 md:text-xl short:hidden">
          Skaičiai, raidės, logika ir piešimas 5–7 metų vaikams
        </p>
        {/* klasė (founderis 2026-12-25): vaikas renkasi paveikslėliu, temų ekrane balsas pasako „Pirma klasė“; įsimenama — „į temas“ grįžta ten pat */}
        <div className="grid w-full max-w-xl grid-cols-2 gap-3 md:gap-6 short:max-w-lg">
          {GRADES.map((g) => (
            <Pressable
              key={g.id}
              size="hero"
              tone={g.id === 'klase1' ? 'topic-numbers' : 'primary'}
              data-grade={g.id}
              aria-label={g.title}
              className="flex-col gap-1 rounded-card px-2 py-3 text-2xl md:flex-row md:gap-4 md:text-4xl short:flex-row short:py-2 short:text-2xl"
              onClick={() => {
                setGrade(g.id);
                start('/temos');
              }}
            >
              <span aria-hidden className="text-5xl leading-none md:text-6xl short:text-4xl">
                {g.emoji}
              </span>
              <span className="whitespace-nowrap">{g.title}</span>
            </Pressable>
          ))}
        </div>
        <div className="grid w-full max-w-xl grid-cols-[1fr_1.45fr] gap-3 md:gap-6 short:max-w-lg">
          <Pressable
            size="card"
            className="flex-col gap-1 p-2 text-lg md:text-2xl short:flex-row"
            onClick={() => start('/piesti')}
          >
            <CardImage id="piesti" fallback="🎨" className="size-16 md:size-20 short:size-14" />
            Piešti
          </Pressable>
          <GoalsChip />
        </div>
      </div>
      <HomeProgramFaq />
    </main>
  );
}
