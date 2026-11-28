'use client';

import { useState } from 'react';

import type { Speech } from '@/engine/types';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

import { Pressable } from './Pressable';
import { SpeakerIcon } from './SpeakerIcon';

/**
 * 🔊 „Paklausyk užduoties“ — didelis oranžinis garsiakalbis prie pat užduoties teksto (founderis: „kur ikonos,
 * kad pasakytų garsiai?“). Kol kalba — bangos mirksi, kad būtų matyti, jog veikia.
 * Garso jungiklis atskirai (🔔/🔕 kampe) — kad dvi garsiakalbio ikonos nesimaišytų.
 * `big` — užduotims be vaizdo („Rask skaičių…“): dar didesnis, ekrano centre.
 * `beforeSay` — pvz. įjungti garsą, jei jis išjungtas (kitaip kartojimas nieko nedarytų).
 */
export function AudioButton({
  speech,
  big = false,
  beforeSay,
  className,
}: {
  speech: Speech;
  big?: boolean;
  beforeSay?: () => void;
  className?: string;
}) {
  const [speaking, setSpeaking] = useState(false);

  return (
    <Pressable
      size={big ? 'hero' : 'free'}
      tone="primary"
      className={cn(
        big ? 'p-4 md:p-6 short:p-2' : 'size-16 shrink-0 rounded-full md:size-20 short:size-14',
        speaking && 'motion-safe:animate-[pulse-soft_0.8s_ease-in-out_infinite]',
        className,
      )}
      tapSound={false}
      aria-label="Paklausyk užduoties"
      onClick={() => {
        beforeSay?.();
        setSpeaking(true);
        void audio.say(speech).finally(() => setSpeaking(false));
      }}
    >
      <SpeakerIcon
        className={big ? 'size-20 md:size-24 short:size-12' : 'size-10 md:size-12 short:size-8'}
      />
    </Pressable>
  );
}
