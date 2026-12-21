'use client';

import { useEffect, useRef, useState } from 'react';

import { AudioButton } from '@/components/AudioButton';
import { HomeButton } from '@/components/HomeButton';
import { Meadow } from '@/components/Meadow';
import { Appear, Confetti, Pop, Pulse } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { Sprite } from '@/components/Sprite';
import {
  availableStickers,
  goalPraise,
  goalSay,
  GOALS_PHRASES_UI,
  prizeSay,
  recordSay,
  remainingSay,
  stickerById,
  unlockedBy,
} from '@/content/goals';
import {
  bestCount,
  type BoardDay,
  childBoardDays,
  parseDay,
  dayLabel,
  completedCount,
  type Goal,
  halfway,
  justRestarted,
  record,
  markDay,
  remaining,
  stickerCount,
  openDays,
  todayState,
  visibleGoals,
} from '@/engine/goals';
import { speak } from '@/engine/speech';
import { ParentGate } from '@/features/parent/ParentGate';
import { actions } from '@/features/progress/store';
import { SoundToggle } from '@/features/session/SoundToggle';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

import { SaveWarning } from './SaveWarning';
import { goalActions, useGoals, useToday } from './store';

const s = (text: string) => speak(text);
/** Lipdukas šiek tiek pasuktas — kaip tikras, priklijuotas ranka. */
const TILT = ['-rotate-6', 'rotate-3', '-rotate-2', 'rotate-6', 'rotate-1', '-rotate-3'];

/** Ką daryti dabar — tas pats tekstas ekrane ir balsu. Šiandien jau yra, o vakar tuščia — klausiam apie vakar. */
function actionText(goal: Goal, day: string): string {
  const state = todayState(goal, day);
  if (state === 'complete') {
    return prizeSay(goal) ?? GOALS_PHRASES_UI.doneNoPrize;
  }
  if (state === 'marked-today') {
    return GOALS_PHRASES_UI.already;
  }
  return openDays(goal, day).includes(day)
    ? GOALS_PHRASES_UI.tapSlot
    : GOALS_PHRASES_UI.tapYesterday;
}

/** Ką pasakyti atidarius tikslą. */
function introFor(goal: Goal, day: string) {
  if (justRestarted(goal, day)) {
    return [s(goalSay(goal)), s(GOALS_PHRASES_UI.restart), s(recordSay(record(goal)))];
  }
  const state = todayState(goal, day);
  const rest =
    state === 'marked-today' ? remainingSay(remaining(goal), goal.prize) : actionText(goal, day);
  return [s(goalSay(goal)), s(rest)];
}

/**
 * Vaiko lipdukų lenta: kelias iš N vietų iki prizo. Paspaudi kitą tuščią vietą → pasirenki lipduką →
 * priklijuojama šiandienai. Praleistos dienos nerodomos (jokių ✕). Vienas lipdukas per dieną.
 */
export function GoalsScreen() {
  const { goals, loaded } = useGoals();
  const list = visibleGoals(goals);
  const day = useToday();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  /** kuriai dienai renkamas lipdukas (šiandien arba vakar); null — nerenkama */
  const [picking, setPicking] = useState<string | null>(null);
  const [justPlaced, setJustPlaced] = useState<string | null>(null);
  const [celebrate, setCelebrate] = useState(0);
  /** ką tik atsirakinęs lipdukas (pasiekus tikslą) — parodomas prie prizo */
  const [unlocked, setUnlocked] = useState<string | null>(null);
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

  // tikslų dar nėra — balsas paprašo tėvų (vaikas neskaito)
  useEffect(() => {
    if (loaded && list.length === 0 && audio.unlocked) {
      void audio.say(s(GOALS_PHRASES_UI.empty));
    }
  }, [loaded, list.length]);

  if (!loaded) {
    return <main className="min-h-full" />;
  }
  if (!goal) {
    return <NoGoals />;
  }

  const state = todayState(goal, day);
  const placed = childBoardDays(goal, day);
  const open = openDays(goal, day);
  const half = halfway(goal);
  // dydis pagal tai, kiek apskritimų iš tikro rodoma (dienos + likę iki tikslo)
  const total = placed.length + remaining(goal);
  const size = total > 21 ? 'tiny' : total > 10 ? 'long' : 'normal';

  const place = (stickerId: string) => {
    const target = picking ?? day;
    setPicking(null);
    setSelectedId(goal.id);
    const next = markDay(goal, target, stickerId, Date.now());
    goalActions.save(next);
    setJustPlaced(target);
    const n = stickerCount(next);
    // rekordas — tik pradėjus iš naujo; pasakoma, kai jį viršija (ne kiekvieną kartą po to)
    const best = record(goal);
    const beatRecord = best > 0 && n === best + 1;
    if (n >= next.days) {
      const bonus = goal.completedAt === null ? unlockedBy(completedCount(goals) + 1) : null;
      setUnlocked(bonus?.id ?? null);
      setCelebrate((c) => c + 1);
      audio.sfx('fanfare');
      void audio.sayAll([
        // savam tikslui bendras „Dar vienas lipdukas!“ pabaigoje netinka — iškart „Tikslas pasiektas!“
        ...(goal.templateId ? [s(goalPraise(goal, n))] : []),
        s(GOALS_PHRASES_UI.done),
        ...(prizeSay(next) ? [s(prizeSay(next) ?? '')] : []),
        ...(bonus ? [s(GOALS_PHRASES_UI.unlocked), s(bonus.say)] : []),
      ]);
      return;
    }
    audio.sfx(beatRecord ? 'fanfare' : 'correct');
    void audio.sayAll([
      s(goalPraise(goal, n)),
      ...(beatRecord ? [s(GOALS_PHRASES_UI.newRecord)] : []),
      s(n === half ? GOALS_PHRASES_UI.halfway : remainingSay(next.days - n, next.prize)),
    ]);
  };

  return (
    <main className="relative isolate flex min-h-full flex-col gap-4 p-3 md:p-6 short:gap-2 short:p-2">
      <Meadow />
      <header className="flex items-center justify-between gap-2">
        <ParentGate
          goals
          className="bg-surface/90 pr-2 text-ink max-[355px]:gap-0 max-[355px]:pr-1"
        />
        <div className="flex gap-2">
          <SoundToggle />
          <HomeButton href="/" />
        </div>
      </header>
      <div className="my-auto flex w-full max-w-5xl flex-col items-center gap-3 self-center md:gap-6 short:gap-2">
        <SaveWarning />
        {list.length > 1 && !picking && (
          <nav aria-label="Mano tikslai" className="flex w-full justify-center gap-2 md:gap-5">
            {list.map((g) => (
              <Pressable
                key={g.id}
                size="free"
                tone={g.id === goal.id ? 'hint' : 'surface'}
                aria-label={g.title}
                aria-pressed={g.id === goal.id}
                className="min-h-14 min-w-0 flex-1 gap-1 overflow-hidden px-1 text-sm sm:max-w-56 md:gap-3 md:p-2 md:text-lg"
                onClick={() => {
                  setSelectedId(g.id);
                  setJustPlaced(null);
                  setCelebrate(0);
                  setUnlocked(null);
                }}
              >
                <span className="text-2xl md:text-4xl">{g.icon}</span>
                <span className="min-w-0 flex-1 overflow-hidden text-left">
                  {/* pavadinimas ir telefone — dvi ⭐ be jo nesiskiria (auditas 2026-12-18) */}
                  <span className="line-clamp-2 text-xs leading-tight wrap-break-word md:text-lg">
                    {g.title}
                  </span>
                  {stickerCount(g)}/{g.days}
                </span>
              </Pressable>
            ))}
          </nav>
        )}
        <Appear
          key={goal.id}
          className="flex w-full flex-col items-center gap-3 rounded-card border-chunky border-line bg-surface p-3 shadow-press md:gap-5 md:p-5 short:grid short:grid-cols-2 short:gap-2 short:p-2"
        >
          <div
            className={cn(
              // gulsčiai — pavadinimas per visą plotį, po juo du stulpeliai: veiksmas | kelias
              'flex w-full items-center justify-center gap-2 md:gap-5 short:col-span-2',
              picking && 'short:hidden',
            )}
          >
            <span aria-hidden className="text-4xl md:text-6xl">
              {goal.icon}
            </span>
            <h1 className="min-w-0 text-center text-xl font-black wrap-anywhere md:text-4xl">
              {goal.title}
            </h1>
            <AudioButton
              speech={s(goalSay(goal))}
              beforeSay={() => actions.ensureSoundOn()}
              className="size-14 md:size-16"
            />
          </div>
          {picking ? (
            <StickerPicker
              stickers={availableStickers(completedCount(goals))}
              yesterday={picking !== day}
              onPick={place}
              onClose={() => setPicking(null)}
            />
          ) : (
            <>
              {/* Kompozicija B (founderis 2026-12-18: „sudėtinga!“): vienas didelis veiksmas viršuje,
                  žemiau — tik kelias iki prizo (be datų, be atskiros juostos). */}
              <ActionArea
                goal={goal}
                day={day}
                open={open}
                state={state}
                unlocked={unlocked}
                onOpen={(d) => {
                  setPicking(d);
                  void audio.say(
                    s(d === day ? GOALS_PHRASES_UI.pickSticker : GOALS_PHRASES_UI.pickYesterday),
                  );
                }}
              />
              <PrizePath
                goal={goal}
                placed={placed}
                size={size}
                justPlaced={justPlaced}
                celebrate={celebrate}
                complete={state === 'complete'}
                onPrize={() =>
                  void audio.say(
                    s(
                      state === 'complete'
                        ? (prizeSay(goal) ?? GOALS_PHRASES_UI.done)
                        : remainingSay(remaining(goal), goal.prize),
                    ),
                  )
                }
              />
            </>
          )}
        </Appear>
      </div>

      {celebrate > 0 && <Confetti key={celebrate} />}
    </main>
  );
}

/** Lipdukų pasirinkimas — lentos vietoje (ne ant viršaus), kad niekas nepersidengtų. */
function StickerPicker({
  stickers: list,
  yesterday,
  onPick,
  onClose,
}: {
  stickers: readonly { id: string; emoji: string; say: string }[];
  yesterday: boolean;
  onPick: (id: string) => void;
  onClose: () => void;
}) {
  return (
    <section
      aria-label="Pasirink lipduką"
      className="flex flex-col items-center gap-3 short:col-span-2 short:flex-row"
    >
      <h2 className="text-center text-xl font-black short:max-w-32">
        {yesterday ? 'Lipdukas už vakar' : 'Šiandienos lipdukas'}
      </h2>
      <div
        className={cn(
          'grid gap-2 md:gap-gutter',
          // atsirakinę lipdukai (> 12) — telefone 5 stulpeliai, gulsčiai — dvi eilės
          list.length > 12
            ? 'grid-cols-4 min-[370px]:grid-cols-5 md:grid-cols-6 short:grid-cols-8'
            : 'grid-cols-4 short:grid-cols-6',
        )}
      >
        {list.map((st) => (
          <Pressable
            key={st.id}
            size="free"
            aria-label={st.say}
            className="size-14 rounded-full bg-paper text-3xl min-[370px]:size-16 md:size-target md:text-5xl short:size-14"
            onClick={() => onPick(st.id)}
          >
            {st.emoji}
          </Pressable>
        ))}
      </div>
      <Pressable size="icon" aria-label="Atgal" className="shrink-0" onClick={onClose}>
        ✕
      </Pressable>
    </section>
  );
}

function NoGoals() {
  return (
    <main className="relative isolate flex min-h-full flex-col gap-3 p-4 short:p-2">
      <Meadow />
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-black md:text-4xl">Tikslų lenta</h1>
        <HomeButton href="/" />
      </header>
      <section className="m-auto flex w-full max-w-xl flex-col items-center gap-5 rounded-card border-chunky border-line bg-surface p-5 text-center shadow-press md:p-9 short:gap-2 short:p-3">
        <Sprite id="rainbow" className="size-28 md:size-40 short:hidden" />
        <div className="flex items-center gap-3">
          <AudioButton
            speech={s(GOALS_PHRASES_UI.empty)}
            beforeSay={() => actions.ensureSoundOn()}
          />
          <h2 className="text-xl font-black md:text-3xl">{GOALS_PHRASES_UI.empty}</h2>
        </div>
        <div aria-hidden className="flex items-center gap-2 text-3xl md:text-5xl">
          <Sprite id="star" className="size-12 -rotate-6 md:size-16" />
          <Sprite id="flower" className="size-12 rotate-6 md:size-16" />
          <span className="size-12 rounded-full border-chunky border-dashed border-muted-deep bg-paper md:size-16" />{' '}
          → 🎁
        </div>
        <p className="max-w-sm font-bold text-ink-soft">
          Kartu išsirinkite tikslą ir sutarkite, kiek lipdukų surinksite. Praleidus dieną lipdukai
          lieka.
        </p>
        <ParentGate goals className="border-chunky border-line bg-hint text-ink shadow-press-sm" />
      </section>
    </main>
  );
}

/**
 * Ką daryti dabar — vienas didelis mygtukas. „Šiandien“ — pagrindinis (oranžinis, pulsuoja); „Už vakar“ — mažesnis,
 * tik jei vakar dar tuščia. Šiandien jau yra — 🌙 „Rytoj – kitas!“; įvykdyta — prizas.
 */
function ActionArea({
  goal,
  day,
  open,
  state,
  unlocked,
  onOpen,
}: {
  goal: Goal;
  day: string;
  open: string[];
  state: ReturnType<typeof todayState>;
  /** ką tik atsirakinęs lipdukas (pasiekus tikslą) */
  unlocked: string | null;
  onOpen: (day: string) => void;
}) {
  const yesterday = open.find((d) => d !== day);
  const today = open.includes(day);
  const big =
    'min-h-20 w-full max-w-sm gap-3 rounded-full px-6 text-2xl md:min-h-24 md:text-3xl short:min-h-16';

  if (state === 'complete') {
    return (
      <div className="flex w-full flex-col items-center gap-3 short:gap-2">
        <Pressable
          size="free"
          tone="hint"
          className={big}
          onClick={() => void audio.say(s(prizeSay(goal) ?? GOALS_PHRASES_UI.done))}
        >
          <span className="text-4xl" aria-hidden>
            {goal.prize?.icon ?? '🏆'}
          </span>
          {goal.prize ? `Prizas: ${goal.prize.title}` : 'Tikslas pasiektas!'}
        </Pressable>
        {unlocked && (
          <Pop active>
            <span className="flex items-center gap-2 rounded-full border-chunky border-line bg-hint px-4 py-1 text-lg font-black md:text-xl">
              Naujas lipdukas:
              <span className="text-3xl md:text-4xl">{stickerById(unlocked).emoji}</span>
            </span>
          </Pop>
        )}
      </div>
    );
  }
  return (
    <div className="flex w-full flex-col items-center gap-3 short:gap-2">
      {today ? (
        <Pulse active>
          <Pressable
            size="free"
            tone="primary"
            aria-label="Uždėti lipduką"
            className={big}
            onClick={() => onOpen(day)}
          >
            <span className="text-4xl" aria-hidden>
              ＋
            </span>
            Šiandien
          </Pressable>
        </Pulse>
      ) : (
        <Pressable
          size="free"
          tone="muted"
          aria-label="Rytoj"
          className={big}
          onClick={() => void audio.say(s(GOALS_PHRASES_UI.already))}
        >
          <span className="text-4xl" aria-hidden>
            🌙
          </span>
          Rytoj – kitas!
        </Pressable>
      )}
      {yesterday && (
        <Pressable
          size="free"
          tone="surface"
          aria-label="Uždėti lipduką už vakar"
          className="min-h-16 gap-2 rounded-full px-5 text-xl md:text-2xl"
          onClick={() => onOpen(yesterday)}
        >
          <span aria-hidden>＋</span> Už vakar
        </Pressable>
      )}
    </div>
  );
}

/** Kelias iki prizo: priklijuoti lipdukai, tuščios vietos, gale — prizas ir „2 iš 5“. Ne mygtukai (išskyrus prizą). */
function PrizePath({
  goal,
  placed,
  size,
  justPlaced,
  celebrate,
  complete,
  onPrize,
}: {
  goal: Goal;
  placed: BoardDay[];
  size: 'normal' | 'long' | 'tiny';
  justPlaced: string | null;
  celebrate: number;
  complete: boolean;
  onPrize: () => void;
}) {
  const dot = {
    normal: 'size-12 text-2xl md:size-16 md:text-4xl',
    long: 'size-8 text-lg md:size-12 md:text-2xl short:size-6 short:text-sm',
    tiny: 'size-6 text-sm md:size-9 md:text-lg short:size-5 short:text-xs',
  }[size];
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <ol
        className={cn(
          'flex w-full flex-wrap items-start justify-center',
          size === 'tiny'
            ? 'gap-x-1.5 gap-y-1 md:gap-x-2 md:gap-y-1 short:gap-y-0'
            : 'gap-2 md:gap-3 short:gap-x-0.5 short:gap-y-1',
        )}
        aria-label="Lipdukai"
      >
        {/* labai ilga lenta — likę iki tikslo vienu ženkleliu „+9“ (kitaip netelpa telefone) */}
        {Array.from({ length: placed.length + (size === 'tiny' ? 0 : remaining(goal)) }, (_, i) => {
          const mark = placed[i];
          return mark ? (
            <li key={mark.day} className="flex flex-col items-center gap-0.5">
              <Pop active={justPlaced === mark.day}>
                {mark.sticker ? (
                  <span
                    className={cn(
                      'flex items-center justify-center rounded-full border-chunky border-line bg-surface',
                      dot,
                      TILT[i % TILT.length],
                    )}
                    aria-label={stickerById(mark.sticker).say}
                  >
                    {stickerById(mark.sticker).emoji}
                  </span>
                ) : mark.missed ? (
                  // „neįvykdyta“ (tėvai pažymėjo) — pilka, be raudonos, lipduko neatima
                  <span
                    className={cn(
                      'flex items-center justify-center rounded-full border-chunky border-muted-deep bg-muted text-ink-soft',
                      dot,
                    )}
                    aria-label="neįvykdyta"
                  >
                    ✕
                  </span>
                ) : (
                  // dar tuščia diena (vakar — galima „＋ Už vakar“; senesnes pataiso tėvai)
                  <span
                    className={cn(
                      'block rounded-full border-chunky border-dashed border-muted-deep bg-paper',
                      dot,
                    )}
                    aria-label="tuščia"
                  />
                )}
              </Pop>
              <span className="text-xs leading-tight font-bold text-ink-soft">
                {/* labai ilga lenta — tik dienos skaičius, kad tilptų telefone */}
                {size === 'tiny' ? (
                  parseDay(mark.day).getDate()
                ) : (
                  <>
                    {/* žemas ekranas (telefonas gulsčiai) — tik skaičius */}
                    <span className={cn(size === 'long' && 'short:hidden')}>
                      {dayLabel(mark.day)}
                    </span>
                    {size === 'long' && (
                      <span className="hidden short:inline">{parseDay(mark.day).getDate()}</span>
                    )}
                  </>
                )}
              </span>
            </li>
          ) : (
            <li key={`empty-${i}`} aria-hidden>
              <span
                className={cn(
                  'block rounded-full border-chunky border-dashed border-muted-deep bg-paper',
                  dot,
                )}
              />
            </li>
          );
        })}
        {size === 'tiny' && remaining(goal) > 0 && (
          <li aria-label={`liko ${remaining(goal)}`}>
            <span
              className={cn(
                'flex items-center justify-center rounded-full border-chunky border-dashed border-muted-deep bg-paper px-2 font-bold text-ink-soft',
                dot,
                'w-auto',
              )}
            >
              +{remaining(goal)}
            </span>
          </li>
        )}
      </ol>
      {/* prizas — kartu su „kiek surinkta“ (ne kelio gale: ten jis nušokdavo į atskirą eilutę) */}
      <div className="flex flex-wrap items-center justify-center gap-3 short:gap-2">
        <Pop active={celebrate > 0}>
          {/* žiedas aplink prizą pildosi su kiekvienu lipduku (founderis 2026-12-20: „kad nebūtų sausa“) */}
          <span
            data-testid="prize-ring"
            className="block rounded-full p-1.5 md:p-2"
            style={{
              background: `conic-gradient(var(--color-primary) ${Math.round((stickerCount(goal) / goal.days) * 100)}%, var(--color-muted) 0)`,
            }}
          >
            <Pressable
              size="free"
              tone={complete ? 'hint' : 'surface'}
              aria-label={goal.prize?.title ?? 'Taurė'}
              className="size-16 rounded-full text-4xl md:size-20 md:text-5xl short:size-14 short:text-3xl"
              onClick={onPrize}
            >
              {/* tikras prizo vaizdas (founderis 2026-12-19: „ledai?? reikia img prizui“) */}
              {goal.prize?.icon ?? '🏆'}
            </Pressable>
          </span>
        </Pop>
        <div className="flex flex-col gap-0.5">
          <p className="text-lg font-bold text-ink-soft md:text-xl">
            {stickerCount(goal)} iš {goal.days}
            {goal.prize ? ` · ${goal.prize.title}` : ''}
          </p>
          {record(goal) > 0 && (
            <p className="text-base font-bold text-ink-soft md:text-lg" data-testid="record">
              🏅 Rekordas: {bestCount(goal)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
