'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';

import { AudioButton } from '@/components/AudioButton';
import { HomeButton } from '@/components/HomeButton';
import { Meadow } from '@/components/Meadow';
import { Confetti, Pop, Pulse, Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { Sprite } from '@/components/Sprite';
import { SPRITES, type SpriteId } from '@/content/sprites';
import {
  basketFeedback,
  checkBasket,
  createPicnic,
  friendsPrompt,
  PICNIC_FRIENDS,
  PICNIC_UI,
  shopPrompt,
  validBaskets,
} from '@/engine/picnic';
import { speak } from '@/engine/speech';
import type { Level } from '@/engine/types';
import { actions, useAppState } from '@/features/progress/store';
import { SoundToggle } from '@/features/session/SoundToggle';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

type Step = 'friends' | 'shop' | 'postcard';
const HELP_AFTER = 3;
const SAY_POSTCARD = speak(PICNIC_UI.postcard);
const SAY_GO = speak(PICNIC_UI.pickedFriend);
const newSeed = () => Math.floor(Math.random() * 1e9);

/**
 * „Iškyla“ — prototipas (17 dok., founderis 2026-12-19). Viena pieva, trys žingsniai: pakviesk draugus →
 * turgelyje nupirk kiekvienam po skanėstą už visus pinigus (tinka keli deriniai) → atvirukas.
 * Lygis — iš „Pinigų“ įgūdžio. Atsakymą tikrina tik `engine/picnic.ts`.
 */
export function PicnicScreen() {
  const { progress, loaded } = useAppState();
  const level = (progress.skills.money?.level ?? 1) as Level;
  const [seed, setSeed] = useState<number | null>(null);

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- atsitiktinis seed tik kliente (SSR — vienodas HTML)
    setSeed(newSeed());
  }, []);

  if (!loaded || seed === null) {
    return <main className="min-h-full" />;
  }
  return <Picnic key={seed} seed={seed} level={level} onAgain={() => setSeed(newSeed())} />;
}

function Picnic({ seed, level, onAgain }: { seed: number; level: Level; onAgain: () => void }) {
  const router = useRouter();
  const picnic = useMemo(() => createPicnic(seed, level), [seed, level]);
  const [step, setStep] = useState<Step>('friends');
  const [friends, setFriends] = useState<SpriteId[]>([]);
  const [basket, setBasket] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [shake, setShake] = useState(0);
  const prompt =
    step === 'friends'
      ? friendsPrompt(picnic.friends)
      : step === 'shop'
        ? shopPrompt(picnic)
        : SAY_POSTCARD;

  /**
   * Žingsnis, kurio instrukciją jau paleido paspaudimas kartu su pagyrimu (`sayAll`). Efektas jos nekartoja —
   * kitaip naujas `say` nukirstų pagyrimą (Codex patikra 2026-12-20).
   */
  const announced = useRef<Step | null>(null);

  useEffect(() => {
    if (audio.unlocked && announced.current !== step) {
      void audio.say(prompt);
    }
    // tik pasikeitus žingsniui
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [step]);

  // visi draugai pakviesti → po akimirkos turgus. Atšaukus draugą per tą akimirką — laikmatis išvalomas
  // (Codex patikra 2026-12-20: greitas antras paspaudimas atidarydavo turgų su vienu draugu)
  const full = step === 'friends' && friends.length === picnic.friends;
  useEffect(() => {
    if (!full) {
      return;
    }
    const t = setTimeout(() => {
      announced.current = 'shop';
      setStep('shop');
    }, 700);
    return () => clearTimeout(t);
  }, [full]);

  const toggleFriend = (id: SpriteId) => {
    audio.unlock();
    if (friends.includes(id)) {
      if (friends.length === picnic.friends) {
        // persigalvojo — turgaus instrukcija dar nereikalinga
        audio.stopVoice();
      }
      setFriends(friends.filter((f) => f !== id));
      return;
    }
    if (friends.length >= picnic.friends) {
      return;
    }
    const next = [...friends, id];
    setFriends(next);
    if (next.length === picnic.friends) {
      audio.sfx('correct');
      // pagyrimas ir turgaus instrukcija — viena seka (efektas jos nebekartos)
      void audio.sayAll([SAY_GO, shopPrompt(picnic)]);
    }
  };

  const help = mistakes >= HELP_AFTER ? (validBaskets(picnic)[0] ?? []) : [];

  const toggleItem = (id: string) => {
    if (step !== 'shop') {
      return;
    }
    if (basket.includes(id)) {
      setBasket(basket.filter((b) => b !== id));
      return;
    }
    if (basket.length >= picnic.friends) {
      return;
    }
    const next = [...basket, id];
    setBasket(next);
    const result = checkBasket(picnic, next);
    if (!result.full) {
      return;
    }
    const say = basketFeedback(picnic, next);
    if (result.correct) {
      audio.sfx('correct');
      announced.current = 'postcard';
      setStep('postcard');
      if (say) {
        void audio.sayAll([say, SAY_POSTCARD]);
      }
      return;
    }
    audio.sfx('wrong');
    setShake((n) => n + 1);
    setMistakes((n) => n + 1);
    if (say) {
      void audio.say(say);
    }
  };

  const bought = basket.map((id) => picnic.items.find((i) => i.id === id)!);

  return (
    <main className="relative flex min-h-full flex-col gap-3 p-3 md:gap-6 md:p-6 short:gap-1 short:p-2">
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

      {step === 'postcard' ? (
        <Postcard friends={friends} snacks={bought.map((b) => b.sprite)} />
      ) : (
        <>
          {/* patiesalas: pakviesti draugai ir jau nupirkti skanėstai */}
          <div
            data-testid="blanket"
            className="mx-auto flex min-h-24 w-full max-w-2xl flex-wrap items-center justify-center gap-2 rounded-card border-chunky border-line bg-blanket p-3 md:min-h-36 short:min-h-16 short:p-1"
          >
            <span aria-hidden className="text-5xl leading-none md:text-7xl short:text-4xl">
              🧺
            </span>
            {friends.map((f) => (
              <Pop key={f} active>
                <Sprite id={f} className="size-16 md:size-24 short:size-12" />
              </Pop>
            ))}
            {bought.map((b) => (
              <Sprite key={b.id} id={b.sprite} className="size-12 md:size-16 short:size-10" />
            ))}
          </div>

          {step === 'friends' ? (
            <div className="flex flex-1 flex-wrap content-center items-center justify-center gap-gutter-sm md:gap-gutter">
              {PICNIC_FRIENDS.map((f) => {
                const on = friends.includes(f);
                return (
                  <Pressable
                    key={f}
                    size="target"
                    tone={on ? 'correct' : 'surface'}
                    aria-pressed={on}
                    aria-label={SPRITES[f].noun.nomSg}
                    data-testid="friend"
                    onClick={() => toggleFriend(f)}
                    className="p-2 md:p-3"
                  >
                    <Sprite id={f} className="size-16 md:size-24 short:size-12" />
                  </Pressable>
                );
              })}
            </div>
          ) : (
            <Shake tick={shake} className="flex flex-1 flex-col items-center justify-center gap-3">
              {/* piniginė: kiek turi (skaičius + ct) */}
              <p
                className="rounded-tile border-chunky border-line bg-surface px-4 py-1 text-3xl font-black shadow-press-sm md:text-5xl short:text-2xl"
                data-testid="budget"
              >
                👛 {picnic.budget} ct
              </p>
              {/* turgelis */}
              <div className="flex flex-wrap items-stretch justify-center gap-gutter-sm md:gap-gutter">
                {picnic.items.map((it) => {
                  const inBasket = basket.includes(it.id);
                  const hinted = help.includes(it.id) && !inBasket;
                  return (
                    <Pulse key={it.id} active={hinted}>
                      <Pressable
                        size="target"
                        tone={inBasket ? 'correct' : hinted ? 'hint' : 'surface'}
                        aria-pressed={inBasket}
                        aria-label={`${SPRITES[it.sprite].noun.nomSg}, ${it.price} ct`}
                        data-testid="snack"
                        data-price={it.price}
                        data-option-state={hinted ? 'hint' : inBasket ? 'selected' : 'idle'}
                        onClick={() => toggleItem(it.id)}
                        className="flex-col gap-1 p-2 md:p-3"
                      >
                        <Sprite id={it.sprite} className="size-14 md:size-20 short:size-10" />
                        <span className="text-2xl font-black md:text-3xl short:text-xl">
                          {it.price} ct
                        </span>
                      </Pressable>
                    </Pulse>
                  );
                })}
              </div>
            </Shake>
          )}
        </>
      )}

      {step === 'postcard' && (
        <div className="flex items-center justify-center gap-gutter pb-2">
          <Pressable size="hero" tone="primary" aria-label="Dar viena iškyla" onClick={onAgain}>
            🔁 Dar!
          </Pressable>
          <Pressable size="hero" aria-label="Į temas" onClick={() => router.push('/temos')}>
            🏠
          </Pressable>
        </div>
      )}
    </main>
  );
}

/** Atvirukas: pieva, patiesalas su draugais ir nupirktais skanėstais. */
function Postcard({ friends, snacks }: { friends: SpriteId[]; snacks: SpriteId[] }) {
  return (
    <div className="flex flex-1 items-center justify-center" data-testid="postcard">
      <Confetti />
      <Pop active>
        <div
          className={cn(
            'relative isolate flex aspect-[3/2] max-h-[60vh] w-[min(90vw,40rem)] flex-col items-center justify-end overflow-hidden rounded-card border-chunky border-line bg-paper p-4 shadow-press short:max-h-[55vh]',
          )}
        >
          <Meadow />
          <span aria-hidden className="absolute top-3 left-4 text-4xl md:text-6xl">
            ☀️
          </span>
          <div className="flex flex-wrap items-end justify-center gap-1 rounded-card border-chunky border-line bg-blanket px-4 py-2">
            {friends.map((f) => (
              <Sprite key={f} id={f} className="size-14 md:size-24 short:size-10" />
            ))}
            {snacks.map((s, i) => (
              <Sprite key={`${s}-${i}`} id={s} className="size-10 md:size-16 short:size-8" />
            ))}
          </div>
        </div>
      </Pop>
    </div>
  );
}
