'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';

import { AudioButton } from '@/components/AudioButton';
import { HomeButton } from '@/components/HomeButton';
import { Meadow } from '@/components/Meadow';
import { Confetti, Pop, Pulse, Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { SceneView } from '@/components/SceneView';
import { Sprite } from '@/components/Sprite';
import type { SpriteId } from '@/content/sprites';
import { PRAISE, TRY_AGAIN, speak } from '@/engine/speech';
import {
  checkStage,
  createHunt,
  createStage,
  HUNT_UI,
  type HuntFindVisual,
  type HuntOption,
  type HuntStage,
} from '@/engine/treasure';
import type { Level } from '@/engine/types';
import { actions, useAppState } from '@/features/progress/store';
import { SoundToggle } from '@/features/session/SoundToggle';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

const HELP_AFTER = 3;
/** Lobio dalys — po vieną už kiekvieną etapą. */
const PIECES: SpriteId[] = ['star', 'cupcake', 'balloon'];
const SAY = {
  intro: speak(HUNT_UI.intro),
  found: speak(HUNT_UI.found),
  piece: speak(HUNT_UI.piece),
  done: speak(HUNT_UI.done),
};
const newSeed = () => Math.floor(Math.random() * 1e9);

/**
 * „Meškiuko lobis“ — lobių paieška namuose (prototipas; Notion 2026-12-19 „Surask namuose“). Telefonas lieka ant
 * stalo: vaikas išgirsta, ką surasti namuose, suranda / padaro, paspaudžia „Radau!“ ir atsako paveikslėliu.
 * Trys etapai (skaičiai, raidė, vieta), kiekvienas atidengia lobio dalį. Atsakymą tikrina tik `engine/treasure.ts`.
 */
export function TreasureScreen() {
  const { progress, loaded } = useAppState();
  const level = (progress.skills.counting?.level ?? 1) as Level;
  const [seed, setSeed] = useState<number | null>(null);

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- atsitiktinis seed tik kliente (SSR — vienodas HTML)
    setSeed(newSeed());
  }, []);

  if (!loaded || seed === null) {
    return <main className="min-h-full" />;
  }
  return <Hunt key={seed} seed={seed} level={level} onAgain={() => setSeed(newSeed())} />;
}

type Phase = 'find' | 'ask';

function Hunt({ seed, level, onAgain }: { seed: number; level: Level; onAgain: () => void }) {
  const router = useRouter();
  const initial = useMemo(() => createHunt(seed, level), [seed, level]);
  const [stages, setStages] = useState<HuntStage[]>(initial);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('find');
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState<string | null>(null);
  const [shake, setShake] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const done = index >= stages.length;
  const stage = stages[Math.min(index, stages.length - 1)]!;
  const prompt = done ? SAY.done : phase === 'find' ? stage.find : stage.ask;
  /**
   * Etapas, kurio instrukciją jau paleido teisingas atsakymas kartu su pagyrimu — efektas jos nekartoja,
   * kitaip naujas `say` nukirstų „Radai lobio dalį!“ (Codex patikra 2026-12-20).
   */
  const announced = useRef<number | null>(null);

  useEffect(() => {
    if (!audio.unlocked || (phase === 'find' && announced.current === index)) {
      return;
    }
    if (done) {
      void audio.say(SAY.done);
    } else if (index === 0 && phase === 'find' && swaps === 0) {
      void audio.sayAll([SAY.intro, stage.find]);
    } else if (phase === 'find') {
      void audio.say(stage.find);
    } else {
      void audio.sayAll([SAY.found, stage.ask]);
    }
    // tik pasikeitus etapui / fazei / daiktui
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [index, phase, swaps, done]);

  const found = () => {
    audio.unlock();
    audio.sfx('correct');
    setPhase('ask');
  };

  /** „Neturime“ — tas pats etapas su kitu daiktu. */
  const swap = () => {
    audio.unlock();
    const next = createStage(stage.kind, seed + 101 * (swaps + 1) + index, level, stage.thing);
    setStages(stages.map((s, i) => (i === index ? next : s)));
    announced.current = null; // naują daiktą efektas turi pasakyti
    setSwaps((n) => n + 1);
  };

  const pick = (o: HuntOption) => {
    audio.unlock();
    if (checkStage(stage, o.id)) {
      audio.sfx('correct');
      setWrong(null);
      setMistakes(0);
      const last = index === stages.length - 1;
      // pagyrimas + kita užduotis (ar pabaiga) — viena seka
      announced.current = index + 1;
      if (!last) {
        void audio.sayAll([
          speak(PRAISE[index % PRAISE.length]!),
          SAY.piece,
          stages[index + 1]!.find,
        ]);
      } else {
        audio.sfx('fanfare');
        void audio.say(SAY.done);
      }
      setIndex(index + 1);
      setPhase('find');
      return;
    }
    audio.sfx('wrong');
    setWrong(o.id);
    setShake((n) => n + 1);
    setMistakes((n) => n + 1);
    void audio.say(speak(TRY_AGAIN[mistakes % TRY_AGAIN.length]!));
  };

  return (
    <main className="relative isolate flex min-h-full flex-col gap-3 p-3 md:gap-6 md:p-6 short:gap-1 short:p-2">
      <Meadow />
      <header className="flex items-center justify-between gap-3">
        <HomeButton />
        <div className="flex min-w-0 flex-1 items-center justify-center gap-3">
          <AudioButton speech={prompt} beforeSay={() => actions.ensureSoundOn()} />
          <p className="hidden text-lg font-bold text-ink-soft sm:block md:text-2xl">
            {prompt.text}
          </p>
        </div>
        <SoundToggle />
      </header>

      {/* lobis: atidengtos dalys */}
      <div
        data-testid="treasure"
        className="mx-auto flex items-center gap-2 rounded-card border-chunky border-line bg-surface px-3 py-2 shadow-press-sm md:gap-4 short:py-1"
      >
        <Sprite id="teddy" className="size-12 md:size-16 short:size-10" />
        {PIECES.map((p, i) =>
          i < index ? (
            <Pop key={p} active>
              <Sprite id={p} className="size-12 md:size-16 short:size-10" />
            </Pop>
          ) : (
            <span
              key={p}
              aria-hidden
              className="flex size-12 items-center justify-center rounded-tile border-chunky border-dashed border-muted-deep bg-paper text-2xl font-black text-muted-deep md:size-16 short:size-10"
            >
              ?
            </span>
          ),
        )}
      </div>

      {done ? (
        <div
          className="flex flex-1 flex-col items-center justify-center gap-4"
          data-testid="hunt-done"
        >
          <Confetti />
          <Pop active>
            <div className="flex items-end gap-2 rounded-card border-chunky border-line bg-hint px-6 py-4 shadow-press">
              <Sprite id="teddy" className="size-32 md:size-44 short:size-24" />
              {PIECES.map((p) => (
                <Sprite key={p} id={p} className="size-14 md:size-20 short:size-12" />
              ))}
            </div>
          </Pop>
          <div className="flex items-center justify-center gap-gutter pb-2">
            <Pressable size="hero" tone="primary" aria-label="Dar vienas lobis" onClick={onAgain}>
              🔁 Dar!
            </Pressable>
            <Pressable size="hero" aria-label="Į temas" onClick={() => router.push('/temos')}>
              🏠
            </Pressable>
          </div>
        </div>
      ) : phase === 'find' ? (
        <div
          className="flex flex-1 flex-col items-center justify-center gap-4 short:flex-row short:gap-6"
          data-testid="hunt-find"
          data-kind={stage.kind}
        >
          <FindVisual v={stage.findVisual} />
          <div className="flex flex-col items-center gap-3">
            <Pulse active>
              <Pressable size="hero" tone="primary" onClick={found}>
                ✓ {stage.kind === 'place' ? 'Padėjau!' : 'Radau!'}
              </Pressable>
            </Pulse>
            {/* ir vietos etape: namuose gali nebūti nurodyto baldo (Codex patikra 2026-12-20) */}
            <Pressable
              size="free"
              tone="surface"
              className="min-h-14 rounded-full px-5 text-lg font-bold"
              onClick={swap}
            >
              Neturime – kitą
            </Pressable>
          </div>
        </div>
      ) : (
        <Shake
          tick={shake}
          className="flex flex-1 flex-wrap content-center items-center justify-center gap-gutter-sm md:gap-gutter"
        >
          {stage.options.map((o) => {
            const hinted = mistakes >= HELP_AFTER && o.id === stage.answer;
            return (
              <Pulse key={o.id} active={hinted}>
                <Pressable
                  size="target"
                  tone={hinted ? 'hint' : o.id === wrong ? 'muted' : 'surface'}
                  data-testid="hunt-option"
                  data-option-state={hinted ? 'hint' : 'idle'}
                  aria-label={optionLabel(o)}
                  onClick={() => pick(o)}
                  className="p-2 md:p-3"
                >
                  <OptionView o={o} />
                </Pressable>
              </Pulse>
            );
          })}
        </Shake>
      )}
    </main>
  );
}

const optionLabel = (o: HuntOption) =>
  o.kind === 'group'
    ? String(o.count)
    : o.kind === 'sprite'
      ? o.sprite
      : `${o.item}-${o.rel}-${o.furniture}`;

function Group({ sprite, count, size }: { sprite: SpriteId; count: number; size: string }) {
  return (
    <span className="flex max-w-56 flex-wrap items-center justify-center gap-1 md:max-w-72">
      {Array.from({ length: count }, (_, i) => (
        <Sprite key={i} id={sprite} className={size} />
      ))}
    </span>
  );
}

function OptionView({ o }: { o: HuntOption }) {
  if (o.kind === 'group') {
    return <Group sprite={o.sprite} count={o.count} size="size-12 md:size-16 short:size-9" />;
  }
  if (o.kind === 'sprite') {
    return <Sprite id={o.sprite} className="size-24 md:size-32 short:size-16" />;
  }
  return (
    <SceneView
      furniture={o.furniture}
      item={o.item}
      rel={o.rel}
      className="size-32 md:size-44 short:size-24"
    />
  );
}

/** Kol vaikas ieško: ką surasti (be atsakymo). */
function FindVisual({ v }: { v: HuntFindVisual }) {
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-card border-chunky border-line bg-surface p-4 shadow-press md:p-6 short:p-2',
      )}
    >
      {v.kind === 'group' && (
        <Group sprite={v.sprite} count={v.count} size="size-16 md:size-24 short:size-14" />
      )}
      {v.kind === 'letter' && (
        <span className="px-6 text-8xl leading-none font-black md:text-9xl short:text-7xl">
          {v.value}
        </span>
      )}
      {v.kind === 'furniture' && (
        <span className="flex items-end gap-2">
          <Sprite id="teddy" className="size-14 md:size-20 short:size-12" />
          <Sprite id={v.furniture} className="size-28 md:size-40 short:size-24" />
        </span>
      )}
    </div>
  );
}
