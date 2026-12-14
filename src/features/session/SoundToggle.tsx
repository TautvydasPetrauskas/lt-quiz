'use client';

import { Pressable } from '@/components/Pressable';
import { SpeakerIcon } from '@/components/SpeakerIcon';
import { actions, useAppState } from '@/features/progress/store';
import { cn } from '@/lib/cn';

/**
 * Garso jungiklis — kaip telefono nustatymuose: žalias „įjungta“ (🔊, rutuliukas dešinėje) /
 * pilkas „išjungta“ (perbrauktas garsiakalbis, rutuliukas kairėje). Founderis: varpelis nepatiko,
 * o jungiklio reikia jau temų ekrane (balsas prabyla iškart).
 * Saugiklis: oranžinis 🔊 „paklausyk užduoties“ garsą vėl įjungia (store.ensureSoundOn).
 */
export function SoundToggle() {
  const { settings, loaded } = useAppState();
  const on = !loaded || settings.voice || settings.sfx;

  return (
    <Pressable
      size="free"
      tone={on ? 'correct' : 'muted'}
      tapSound={false}
      aria-label={on ? 'Išjungti garsą' : 'Įjungti garsą'}
      aria-pressed={!on}
      className={cn(
        'h-14 w-20 shrink-0 justify-between rounded-full px-1 min-[400px]:w-24 min-[400px]:px-1.5 md:h-16 md:w-28',
        !on && 'flex-row-reverse',
      )}
      onClick={() => actions.setSound(!on)}
    >
      <SpeakerIcon
        muted={!on}
        className="ml-0.5 size-8 min-[400px]:ml-1 min-[400px]:size-9 md:size-10"
      />
      <span
        className="size-10 rounded-full border-chunky border-line bg-surface md:size-12"
        aria-hidden
      />
    </Pressable>
  );
}
