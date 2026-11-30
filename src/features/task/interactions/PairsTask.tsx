'use client';

import { useState } from 'react';

import { Fade, Pulse, Shake } from '@/components/motion';
import { NumberTile } from '@/components/NumberTile';
import { Pressable } from '@/components/Pressable';
import { pairStep } from '@/engine/check';
import { pairSay } from '@/engine/generators/number-pairs';
import { speak } from '@/engine/speech';
import type { Interaction } from '@/engine/types';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'pairs' }> };
type Card = Props['ia']['cards'][number];

/** Dešimtukas: 2 eilės po 5 langelius, užpildyta `value` taškų (iš kairės, pirma viršutinė eilė). */
function TenFrame({ value }: { value: number }) {
  return (
    <span className="grid grid-cols-5 gap-0.5 rounded-md border-2 border-line bg-surface p-0.5 md:gap-1 md:p-1">
      {Array.from({ length: 10 }, (_, i) => (
        <span
          key={i}
          className="flex size-3.5 items-center justify-center border border-muted-deep md:size-5"
        >
          {i < value ? <span className="size-2.5 rounded-full bg-primary md:size-3.5" /> : null}
        </span>
      ))}
    </span>
  );
}

/**
 * „Rask poras“: kortelės (taškai dešimtuke arba skaičius). Paspaudi vieną — pažymima, paspaudi kitą:
 * kartu `target` → abi sužaliuoja ir dingsta, balsas „Trys ir septyni – dešimt!“; ne → abi sudreba (klaida).
 * Kai visos poros rastos — atsakymas. Pagalba po 3 klaidų: pulsuoja viena tinkama pora.
 */
export function PairsTask({ task, ia, phase, hint, onAnswer, onStep }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [pairs, setPairs] = useState<[string, string][]>([]);
  const [shake, setShake] = useState<Record<string, number>>({});
  const done = phase !== 'task';
  const used = new Set(pairs.flat());
  const left = ia.cards.filter((c) => !used.has(c.id));
  const sol = task.solution;
  const need = sol.kind === 'pairs' ? sol.pairs : 0;

  // pagalba: pirma dar nerasta tinkama pora
  const helpPair = (() => {
    if (!hint) {
      return [];
    }
    for (const a of left) {
      const b = left.find((o) => pairStep(task, a.id, o.id));
      if (b) {
        return [a.id, b.id];
      }
    }
    return [];
  })();

  const tap = (c: Card) => {
    if (!selected) {
      setSelected(c.id);
      return;
    }
    if (selected === c.id) {
      setSelected(null);
      return;
    }
    const first = ia.cards.find((x) => x.id === selected)!;
    setSelected(null);
    if (!pairStep(task, first.id, c.id)) {
      onStep(false);
      setShake((s) => ({ ...s, [first.id]: (s[first.id] ?? 0) + 1, [c.id]: (s[c.id] ?? 0) + 1 }));
      return;
    }
    onStep(true);
    const next: [string, string][] = [...pairs, [first.id, c.id]];
    setPairs(next);
    if (next.length === need) {
      onAnswer({ kind: 'pairs', pairs: next });
    } else {
      void audio.say(speak(pairSay(first.value, c.value)));
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center">
      <div
        className={cn(
          'grid gap-gutter-sm md:gap-gutter',
          ia.cards.length > 8 ? 'grid-cols-5 short:grid-cols-5' : 'grid-cols-4',
          'max-sm:grid-cols-3',
        )}
        data-testid="cards"
      >
        {ia.cards.map((c) => {
          const matched = used.has(c.id);
          const help = helpPair.includes(c.id);
          return (
            <Fade key={c.id} hidden={matched && !done}>
              <Shake tick={shake[c.id] ?? 0}>
                <Pulse active={help && !done}>
                  <Pressable
                    size="free"
                    tone={
                      matched && done
                        ? 'correct'
                        : selected === c.id
                          ? 'primary'
                          : help
                            ? 'hint'
                            : 'surface'
                    }
                    disabled={done || matched}
                    aria-label={`Kortelė ${c.value}`}
                    onClick={() => tap(c)}
                    data-option-state={
                      matched ? 'correct' : selected === c.id ? 'selected' : help ? 'hint' : 'idle'
                    }
                    className="flex size-20 items-center justify-center md:size-28 short:size-16"
                  >
                    {c.show === 'dots' ? (
                      <TenFrame value={c.value} />
                    ) : (
                      <NumberTile
                        value={c.value}
                        className="text-number-sm md:text-number short:text-3xl"
                      />
                    )}
                  </Pressable>
                </Pulse>
              </Shake>
            </Fade>
          );
        })}
      </div>
    </div>
  );
}
