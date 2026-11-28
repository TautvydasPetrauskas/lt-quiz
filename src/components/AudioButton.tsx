'use client';

import type { Speech } from '@/engine/types';
import { audio } from '@/lib/audio';

import { Pressable } from './Pressable';

/**
 * 🔁 — pakartoja užduotį (atskirai nuo 🔊/🔇 garso jungiklio — kad ikona nemaišytų).
 * `big` — užduotims be vaizdo („Rask skaičių…“): didelis mygtukas ekrano centre.
 * `beforeSay` — pvz. įjungti garsą, jei jis išjungtas (kitaip kartojimas nieko nedarytų).
 */
export function AudioButton({
  speech,
  big = false,
  beforeSay,
}: {
  speech: Speech;
  big?: boolean;
  beforeSay?: () => void;
}) {
  return (
    <Pressable
      size={big ? 'hero' : 'icon'}
      tone={big ? 'primary' : 'surface'}
      className={big ? 'text-6xl md:text-7xl' : undefined}
      tapSound={false}
      aria-label="Klausyk dar kartą"
      onClick={() => {
        beforeSay?.();
        void audio.say(speech);
      }}
    >
      🔁
    </Pressable>
  );
}
