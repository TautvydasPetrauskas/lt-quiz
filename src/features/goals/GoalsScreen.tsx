'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { AudioButton } from '@/components/AudioButton';
import { HomeButton } from '@/components/HomeButton';
import { Appear, Confetti, Pop, Pulse } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import {
  goalPraise,
  goalSay,
  GOALS_PHRASES_UI,
  prizeSay,
  remainingSay,
  STICKERS,
  stickerById,
} from '@/content/goals';
import {
  type Goal,
  halfway,
  markDay,
  parseDay,
  remaining,
  stickerCount,
  stickers,
  openDays,
  todayState,
  visibleGoals,
} from '@/engine/goals';
import { speak } from '@/engine/speech';
import { SoundToggle } from '@/features/session/SoundToggle';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

import { goalActions, today, useGoals } from './store';

const s = (text: string) => speak(text);
/** Lipdukas šiek tiek pasuktas — kaip tikras, priklijuotas ranka. */
const TILT = ['-rotate-6', 'rotate-3', '-rotate-2', 'rotate-6', 'rotate-1', '-rotate-3'];

/** Ką pasakyti atidarius tikslą. */
function introFor(goal: Goal, day: string) {
  const state = todayState(goal, day);
  const rest =
    state === 'complete'
      ? (prizeSay(goal) ?? GOALS_PHRASES_UI.doneNoPrize)
      : state === 'can-mark'
        ? GOALS_PHRASES_UI.tapSlot
        : remainingSay(remaining(goal), goal.prize !== null);
  return [s(goalSay(goal)), s(rest)];
}

/**
 * Vaiko lipdukų lenta: kelias iš N vietų iki prizo. Paspaudi kitą tuščią vietą → pasirenki lipduką →
 * priklijuojama šiandienai. Praleistos dienos nerodomos (jokių ✕). Vienas lipdukas per dieną.
 */
export function GoalsScreen() {
  const router = useRouter();
  const { goals, loaded } = useGoals();
  const list = visibleGoals(goals);
  const day = today();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  /** kuriai dienai renkamas lipdukas (šiandien arba vakar); null — nerenkama */
  const [picking, setPicking] = useState<string | null>(null);
  const [justPlaced, setJustPlaced] = useState<string | null>(null);
  const [celebrate, setCelebrate] = useState(0);
  const greeted = useRef<string | null>(null);

  const goal =
    list.find((g) => g.id === selectedId) ??
    list.find((g) => todayState(g, day) === 'can-mark') ??
    list[0];

  // atidarius (ir perjungus tikslą) — balsas pasako, kas čia
  useEffect(() => {
    if (goal && greeted.current !== goal.id && audio.unlocked) {
      greeted.current = goal.id;
      void audio.sayAll(introFor(goal, day));
    }
  }, [goal, day]);

  // tikslų nebėra (tėvai ištrynė) — atgal į pradžią
  useEffect(() => {
    if (loaded && list.length === 0) {
      router.replace('/');
    }
  }, [loaded, list.length, router]);

  if (!goal) {
    return <main className="min-h-full" />;
  }

  const state = todayState(goal, day);
  const placed = stickers(goal);
  const open = openDays(goal, day);
  // lipdukai ir tuščios „galima klijuoti“ vietos (vakar / šiandien) — chronologiškai
  const slots: ({ day: string; sticker: string } | { day: string; open: true })[] = [
    ...placed,
    ...open.map((d) => ({ day: d, open: true as const })),
  ].toSorted((a, b) => a.day.localeCompare(b.day));
  const count = stickerCount(goal);
  const half = halfway(goal);
  const long = goal.days > 10;

  const place = (stickerId: string) => {
    const target = picking ?? day;
    setPicking(null);
    const next = markDay(goal, target, stickerId, Date.now());
    goalActions.save(next);
    setJustPlaced(target);
    const n = stickerCount(next);
    if (n >= next.days) {
      setCelebrate((c) => c + 1);
      audio.sfx('fanfare');
      void audio.sayAll([
        s(goalPraise(goal, n)),
        s(GOALS_PHRASES_UI.done),
        ...(prizeSay(next) ? [s(prizeSay(next) ?? '')] : []),
      ]);
      return;
    }
    audio.sfx('correct');
    void audio.sayAll([
      s(goalPraise(goal, n)),
      s(n === half ? GOALS_PHRASES_UI.halfway : remainingSay(next.days - n, next.prize !== null)),
    ]);
  };

  return (
    <main className="flex min-h-full flex-col gap-gutter-sm p-4 md:gap-gutter md:p-8 short:gap-2 short:p-2">
      <header className="flex items-center gap-gutter-sm">
        {/* keli tikslai — didelės ikonos (vaikas neskaito) */}
        <div className="flex flex-1 flex-wrap gap-gutter-sm">
          {list.length > 1 &&
            list.map((g) => (
              <Pressable
                key={g.id}
                size="icon"
                tone={g.id === goal.id ? 'primary' : 'surface'}
                aria-label={g.title}
                aria-pressed={g.id === goal.id}
                onClick={() => {
                  setSelectedId(g.id);
                  setJustPlaced(null);
                }}
              >
                {g.icon}
              </Pressable>
            ))}
        </div>
        <SoundToggle />
        <HomeButton href="/" />
      </header>

      <Appear
        key={goal.id}
        className="flex flex-1 flex-col items-center gap-gutter-sm md:gap-gutter"
      >
        <div className={cn('flex items-center gap-gutter-sm', picking && 'short:hidden')}>
          <span className="text-5xl md:text-7xl short:text-4xl" aria-hidden>
            {goal.icon}
          </span>
          <AudioButton speech={s(goalSay(goal))} />
        </div>
        {/* tėvams (vaikas neskaito) */}
        <p className={cn('text-center text-sm font-bold text-ink-soft', picking && 'short:hidden')}>
          {goal.title} · {count} iš {goal.days}
        </p>

        {picking ? (
          <StickerPicker onPick={place} onClose={() => setPicking(null)} />
        ) : (
          <ol
            className={cn(
              'flex max-w-4xl flex-wrap items-center justify-center',
              long ? 'gap-2 md:gap-3' : 'gap-gutter-sm md:gap-gutter',
            )}
            aria-label="Lipdukai"
          >
            {Array.from({ length: goal.days }, (_, i) => {
              const slot = slots[i];
              if (slot && 'open' in slot) {
                const yesterday = slot.day !== day;
                return (
                  <li key={`open-${slot.day}`} className="flex flex-col items-center gap-1">
                    <Pulse active>
                      <Pressable
                        size="free"
                        tone="primary"
                        aria-label={yesterday ? 'Uždėti lipduką už vakar' : 'Uždėti lipduką'}
                        className={cn(
                          'rounded-full text-4xl md:text-5xl',
                          long ? 'size-14 md:size-20' : 'size-target-sm md:size-target',
                        )}
                        onClick={() => {
                          setPicking(slot.day);
                          void audio.say(
                            s(
                              yesterday
                                ? GOALS_PHRASES_UI.pickYesterday
                                : GOALS_PHRASES_UI.pickSticker,
                            ),
                          );
                        }}
                      >
                        ＋
                      </Pressable>
                    </Pulse>
                    <span className="text-xs font-bold text-ink-soft">
                      {yesterday ? 'vakar' : 'šiandien'}
                    </span>
                  </li>
                );
              }
              const mark = slot;
              if (mark) {
                const st = stickerById(mark.sticker);
                const d = parseDay(mark.day);
                return (
                  <li key={mark.day} className="flex flex-col items-center gap-1">
                    <Pop active={justPlaced === mark.day}>
                      <span
                        className={cn(
                          'flex items-center justify-center rounded-full border-chunky border-line bg-surface shadow-press-sm',
                          long
                            ? 'size-11 text-2xl md:size-16 md:text-4xl'
                            : 'size-target-sm text-4xl md:size-target md:text-5xl',
                          TILT[i % TILT.length],
                        )}
                        aria-label={st.say}
                      >
                        {st.emoji}
                      </span>
                    </Pop>
                    <span className="text-xs font-bold text-ink-soft">
                      {d.getMonth() + 1}-{d.getDate()}
                    </span>
                  </li>
                );
              }
              const isNext = i === slots.length;
              if (isNext && state === 'marked-today') {
                return (
                  <li key="next" className="flex flex-col items-center gap-1">
                    <Pressable
                      size="free"
                      tone="muted"
                      aria-label="Rytoj"
                      className={cn(
                        'rounded-full text-3xl md:text-4xl',
                        long ? 'size-14 md:size-20' : 'size-target-sm md:size-target',
                      )}
                      onClick={() => void audio.say(s(GOALS_PHRASES_UI.already))}
                    >
                      🌙
                    </Pressable>
                    <span className="text-xs font-bold text-ink-soft">rytoj</span>
                  </li>
                );
              }
              return (
                <li key={`empty-${i}`} className="flex flex-col items-center gap-1" aria-hidden>
                  <span
                    className={cn(
                      'rounded-full border-chunky border-dashed border-muted-deep',
                      long ? 'size-11 md:size-16' : 'size-target-sm md:size-target',
                    )}
                  />
                  <span className="text-xs">&nbsp;</span>
                </li>
              );
            })}
            {/* prizas kelio gale */}
            <li className="flex flex-col items-center gap-1">
              <Pop active={celebrate > 0}>
                <Pressable
                  size="free"
                  tone={state === 'complete' ? 'hint' : 'surface'}
                  aria-label={goal.prize?.title ?? 'Taurė'}
                  className="size-target-sm rounded-card text-5xl md:size-target md:text-6xl"
                  onClick={() =>
                    void audio.say(
                      s(
                        state === 'complete'
                          ? (prizeSay(goal) ?? GOALS_PHRASES_UI.done)
                          : remainingSay(remaining(goal), goal.prize !== null),
                      ),
                    )
                  }
                >
                  {state === 'complete' ? (goal.prize?.icon ?? '🏆') : goal.prize ? '🎁' : '🏆'}
                </Pressable>
              </Pop>
              <span className="text-xs">&nbsp;</span>
            </li>
          </ol>
        )}
      </Appear>

      {celebrate > 0 && <Confetti key={celebrate} />}
    </main>
  );
}

/** Lipdukų pasirinkimas — lentos vietoje (ne ant viršaus), kad niekas nepersidengtų. */
function StickerPicker({ onPick, onClose }: { onPick: (id: string) => void; onClose: () => void }) {
  return (
    <section
      aria-label="Pasirink lipduką"
      className="flex flex-col items-center gap-gutter-sm short:flex-row"
    >
      <div className="grid grid-cols-4 gap-gutter-sm md:gap-gutter short:grid-cols-6">
        {STICKERS.map((st) => (
          <Pressable
            key={st.id}
            size="target"
            aria-label={st.say}
            className="rounded-full text-4xl md:text-5xl short:text-3xl"
            onClick={() => onPick(st.id)}
          >
            {st.emoji}
          </Pressable>
        ))}
      </div>
      <Pressable size="icon" aria-label="Atgal" onClick={onClose}>
        ✕
      </Pressable>
    </section>
  );
}
