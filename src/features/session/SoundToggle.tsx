'use client';

import { Pressable } from '@/components/Pressable';
import { actions, useAppState } from '@/features/progress/store';

/**
 * 🔊 / 🔇 — įjungia / išjungia visą garsą (balsą ir efektus).
 * Išjungus — ryškus (geltonas) 🔇, kad suaugęs iškart pamatytų, kodėl tylu.
 * Saugiklis: 🔁 „kartoti“ garsą vėl įjungia (store.ensureSoundOn).
 */
export function SoundToggle() {
  const { settings, loaded } = useAppState();
  const on = !loaded || settings.voice || settings.sfx;

  return (
    <Pressable
      size="icon"
      tone={on ? 'surface' : 'hint'}
      tapSound={false}
      aria-label={on ? 'Išjungti garsą' : 'Įjungti garsą'}
      aria-pressed={!on}
      onClick={() => actions.setSound(!on)}
    >
      {on ? '🔊' : '🔇'}
    </Pressable>
  );
}
