'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { CardImage } from '@/components/CardImage';
import { HomeButton } from '@/components/HomeButton';
import { type pressable, Pressable } from '@/components/Pressable';
import { StarCount } from '@/components/StarCount';
import {
  ADVENTURES,
  ALL_CATEGORIES,
  categoriesFor,
  type CategoryId,
  getTopic,
  type Grade,
  GRADES,
  TOPIC_GENERATORS,
} from '@/content/catalog';
import { speak } from '@/engine/speech';
import { useAppState } from '@/features/progress/store';
import { SoundToggle } from '@/features/session/SoundToggle';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';
import { getGrade } from '@/lib/grade';

import { TopicIcon } from './TopicIcon';

type Tone = NonNullable<Parameters<typeof pressable>[0]>['tone'];

const TONE: Record<string, Tone> = {
  'topic-numbers': 'topic-numbers',
  'topic-plus-minus': 'topic-plusminus',
  'topic-shapes': 'topic-shapes',
  'topic-mix': 'topic-mix',
  'emoji:🔁': 'hint',
  'emoji:🌍': 'correct',
};

/** Skirtuko spalva — kaip pagrindinės temos kortelė, kad vaikas susietų. */
const CATEGORY_TONE: Record<CategoryId, Tone> = {
  skaiciai: 'topic-numbers',
  sudetis: 'topic-plusminus',
  logika: 'topic-shapes',
  gyvenimas: 'topic-mix',
  nuotykiai: 'topic-adventure',
  raides: 'primary',
  pasaulis: 'correct',
  'as-ir-kiti': 'topic-people',
  gyvunai: 'hint',
  kita: 'topic-draw',
  'k1-matematika': 'topic-numbers',
  'k1-kalba': 'primary',
};

const CHOOSE = speak('Pasirink, ką nori spręsti.');
const SAY_GRADE1 = speak(GRADES.find((g) => g.id === 'klase1')!.say);
const SAY_CATEGORY = Object.fromEntries(
  ALL_CATEGORIES.map((c) => [c.id, speak(`${c.title}.`)]),
) as Record<CategoryId, ReturnType<typeof speak>>;
/** Skirtukas įsimenamas atskirai kiekvienai klasei. */
const storageKey = (grade: Grade) => `uzd.topics.category.${grade}`;

/**
 * Temos — skirtukai pagal kategorijas (founderis 2026-12-13): viršuje 5 dideli skirtukai su paveikslėliu
 * (vaikas neskaito — paspaudus pasakomas pavadinimas), apačioje tik tos kategorijos kortelės.
 * Paskutinis pasirinktas skirtukas prisimenamas (grįžus iš sesijos — ten pat).
 */
export function TopicsScreen() {
  const router = useRouter();
  const { progress, loaded } = useAppState();
  const [grade, setGradeState] = useState<Grade>('darzelis');
  const [cat, setCat] = useState<CategoryId>('skaiciai');
  const categories = categoriesFor(grade);

  useEffect(() => {
    const g = getGrade();
    const list = categoriesFor(g);
    const saved = window.sessionStorage.getItem(storageKey(g));
    // oxlint-disable-next-line react/set-state-in-effect -- localStorage / sessionStorage pasiekiami tik kliente
    setGradeState(g);
    setCat(saved && list.some((c) => c.id === saved) ? (saved as CategoryId) : list[0].id);
    if (audio.unlocked) {
      // 1 klasėje — pirma pasako, kur atėjo (vaikas neskaito ženkliuko)
      void audio.sayAll(g === 'klase1' ? [SAY_GRADE1, CHOOSE] : [CHOOSE]);
    }
  }, []);

  const choose = (id: CategoryId) => {
    setCat(id);
    window.sessionStorage.setItem(storageKey(grade), id);
    void audio.say(SAY_CATEGORY[id]);
  };

  const category: (typeof ALL_CATEGORIES)[number] =
    categories.find((c) => c.id === cat) ?? categories[0];
  // daug kortelių (Raidės 10, Logika 8) — telefone po 3 (gulsčiai po 5), kad tilptų be slinkimo
  // (auditas 2026-12-18/19: temų ekraną telefone reikėjo slinkti)
  const many = category.cards.length > 4;
  // > 10 kortelių (Pasaulis, 2026-12-21) — gulsčiai 6 stulpeliai, kad tilptų 2 eilės
  const lots = category.cards.length > 10;
  // ✨ — atskiro tipo kortelė, kurios vaikas dar nežaidė (founderis 2026-12-18: „kur šitie, nerandu?“).
  // Tik jau žaidusiam: naujam vaikui viskas nauja — ženklas ant visų kortelių būtų triukšmas (auditas).
  const played = Object.keys(progress.types ?? {}).length > 0;
  const isNew = (id: string) =>
    loaded && played && (TOPIC_GENERATORS[id]?.every((g) => !progress.types?.[g]) ?? false);

  return (
    <main className="flex min-h-full flex-col gap-gutter-sm p-3 sm:p-4 md:gap-gutter md:p-8 short:gap-2 short:p-2">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-gutter-sm">
          <StarCount value={loaded ? progress.stars : null} />
          {/* kuri klasė — tėvams (vaikas renkasi pradžios ekrane paveikslėliu) */}
          {grade === 'klase1' && (
            <span
              data-testid="grade-chip"
              className="rounded-full bg-surface px-3 py-1 text-sm font-extrabold text-ink-soft md:text-lg"
            >
              🎒<span className="max-[380px]:hidden"> 1 klasė</span>
            </span>
          )}
        </div>
        <div className="flex items-center gap-gutter-sm">
          <SoundToggle />
          <HomeButton href="/" />
        </div>
      </header>

      {/* kategorijų skirtukai */}
      {/* 10 skirtukų (2026-12-23 + „Aš ir kiti“, „Nuotykiai“; planšetėje turi tilpti į vieną eilę): siaurame telefone (< 480 px) — 2 eilės po 5 (320 px: 5 × 56 + 4 × 4 = 296 telpa), kad nebūtų slinkimo į šoną
          (founderis 2026-12-14: 329 px lange skirtukai išlindo) */}
      <nav
        className={cn(
          categories.length > 5
            ? 'grid grid-cols-5 gap-1 min-[360px]:gap-2 min-[480px]:flex min-[480px]:flex-wrap min-[480px]:justify-center min-[480px]:gap-1 sm:gap-2'
            : 'flex flex-wrap justify-center gap-2',
        )}
        aria-label="Kategorijos"
      >
        {categories.map((c) => {
          const active = c.id === cat;
          return (
            <Pressable
              key={c.id}
              size="free"
              tone={active ? CATEGORY_TONE[c.id] : 'surface'}
              aria-pressed={active}
              aria-label={`Kategorija: ${c.title}`}
              data-category={c.id}
              onClick={() => choose(c.id)}
              className={cn(
                'flex min-h-14 min-w-14 flex-col items-center justify-center gap-0.5 px-1 py-1 sm:min-h-16 sm:min-w-16 sm:px-2 md:w-20 md:px-1 md:py-2',
                active ? '-translate-y-1 shadow-lift' : 'opacity-80',
              )}
            >
              <span aria-hidden className="text-2xl leading-none sm:text-3xl md:text-5xl">
                {c.emoji}
              </span>
              <span className="hidden text-center text-xs leading-tight font-extrabold md:block">
                {c.title}
              </span>
              {c.cards.some(isNew) && <NewDot />}
            </Pressable>
          );
        })}
      </nav>

      <div
        key={cat}
        data-testid="cards"
        className={cn(
          'grid flex-1 auto-rows-fr gap-gutter-sm md:grid-cols-3 md:gap-gutter',
          // ≤ 4 kortelės gulsčiai — viena eilė (iPhone SE gulsčiai „Sudėtis“ išlįsdavo 101 px)
          lots
            ? 'grid-cols-3 gap-2 md:grid-cols-4 lg:grid-cols-6 short:grid-cols-6'
            : many
              ? 'grid-cols-3 gap-2 md:grid-cols-4 lg:grid-cols-5 short:grid-cols-5'
              : 'grid-cols-2 short:grid-cols-4',
        )}
      >
        {category.cards.map((id) => {
          if (id === 'piesti') {
            // Piešimas — ne užduočių sesija, todėl ne TOPICS kataloge (founderis 2026-11-28)
            return (
              <Pressable
                key={id}
                size="card"
                tone="topic-draw"
                className={cn(
                  'flex-col gap-2 text-center md:min-h-44',
                  many ? CARD_MANY : 'min-h-32',
                )}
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
                <span className={cn('font-extrabold md:text-2xl', many ? TEXT_MANY : TEXT)}>
                  Piešti
                </span>
              </Pressable>
            );
          }
          const adventure = ADVENTURES[id];
          if (adventure) {
            // nuotykis — ne užduočių sesija, o savas ekranas (iškyla, lobis)
            return (
              <Pressable
                key={id}
                size="card"
                tone="topic-mix"
                className={cn(
                  'flex-col gap-2 text-center md:min-h-44',
                  many ? CARD_MANY : 'min-h-32',
                )}
                onClick={() => router.push(adventure.href)}
              >
                <CardImage
                  id={id}
                  className={many ? IMG_MANY : undefined}
                  fallback={
                    <span className="text-5xl leading-none md:text-6xl" aria-hidden>
                      {adventure.emoji}
                    </span>
                  }
                />
                <span className={cn('font-extrabold md:text-2xl', many ? TEXT_MANY : TEXT)}>
                  {adventure.title}
                </span>
              </Pressable>
            );
          }
          const topic = getTopic(id);
          if (!topic) {
            return null;
          }
          return (
            <Pressable
              key={id}
              size="card"
              tone={TONE[topic.icon] ?? 'surface'}
              className={cn(
                'flex-col gap-2 text-center md:min-h-44',
                many ? CARD_MANY : 'min-h-32',
              )}
              // temos pavadinimą pasako sesijos ekranas prieš pirmą užduotį (kad balsai nesusikirstų)
              onClick={() => router.push(`/sesija/${topic.id}`)}
            >
              <CardImage
                id={topic.id}
                fallback={<TopicIcon icon={topic.icon} />}
                className={many ? IMG_MANY : undefined}
              />
              {/* tekstas — tėvams; vaikas atpažįsta iš paveikslėlio ir išgirsta balsu */}
              <span className={cn('font-extrabold md:text-2xl', many ? TEXT_MANY : TEXT)}>
                {topic.title}
              </span>
              {isNew(id) && (
                // be teksto (🆕 Apple šriftu — angliškas „NEW“) ir be aria-label — nekeičia mygtuko pavadinimo
                <span
                  data-testid="new-badge"
                  aria-hidden
                  className="pointer-events-none absolute -top-3 -right-3 flex size-10 items-center justify-center rounded-full border-chunky border-line bg-hint text-xl md:size-12 md:text-2xl"
                >
                  ✨
                </span>
              )}
            </Pressable>
          );
        })}
      </div>
    </main>
  );
}

const TEXT = 'text-base sm:text-xl';
/** kai kortelių daug — telefone mažesnės (taikinys vis tiek ≥ 90 px) */
const CARD_MANY = 'min-h-0 gap-1 p-1 sm:p-2 lg:p-4 short:p-1 cramped:p-1 md:min-h-40';
const IMG_MANY = 'size-12 sm:size-20 short:size-12 cramped:size-10 md:size-24';
const TEXT_MANY = 'text-sm leading-tight sm:text-lg short:text-sm md:text-xl';

/** Skirtuke yra dar nežaistų kortelių. */
const NewDot = () => (
  <span
    data-testid="new-dot"
    className="pointer-events-none absolute -top-1 -right-1 size-4 rounded-full border-chunky border-line bg-primary"
    aria-hidden
  />
);
