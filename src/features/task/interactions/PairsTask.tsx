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

/**
 * Dešimtukas (iki 5 — penketukas): langeliai per visą kortelę, taškai — dideli žetonai su kontūru,
 * kad iš toli matytųsi, kiek (founderis 2026-12-14: „šlykštus, viską pagražinti“ — buvo maži taškeliai).
 */
function TenFrame({ value, size }: { value: number; size: 5 | 10 }) {
  return (
    <span
      className={cn(
        'grid size-full grid-cols-5 gap-1 rounded-tile bg-muted p-1.5 md:gap-1.5 md:p-2',
        size === 5 ? 'grid-rows-1' : 'grid-rows-2',
      )}
    >
      {Array.from({ length: size }, (_, i) => (
        <span
          key={i}
          className="flex aspect-square items-center justify-center self-center rounded-full bg-surface"
        >
          {i < value ? (
            <span className="size-[80%] rounded-full border-2 border-line bg-primary" />
          ) : null}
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
  // iki 5 — pusė dešimtuko (viena eilė): mažiau tuščių langelių, lengviau suskaičiuoti
  const frame: 5 | 10 = ia.target <= 5 ? 5 : 10;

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
        // flex-wrap, ne grid — nepilna eilė centre; plotis riboja eilę: 6 → 3 + 3, 8 → 4 + 4
        // (kortelė md 13rem + 1rem tarpas; gulsčiai 7rem + 0.75rem; telefone stačiai — po 2)
        className={cn(
          'flex flex-wrap content-center justify-center',
          ia.cards.length === 6
            ? 'md:max-w-[42rem] short:max-w-[24rem]'
            : 'md:max-w-[56rem] short:max-w-[32rem]',
        )}
        data-testid="cards"
      >
        {ia.cards.map((c) => {
          const matched = used.has(c.id);
          const help = helpPair.includes(c.id);
          return (
            <Fade
              key={c.id}
              hidden={matched && !done}
              className={cn(
                'flex justify-center p-1.5 md:p-2',
                // eilės po lygiai: 6 → 3 + 3, 8 → 4 + 4, 10 → 5 + 5
                ia.cards.length === 6
                  ? 'basis-1/3'
                  : ia.cards.length > 8
                    ? 'basis-1/5'
                    : 'basis-1/4',
                'max-sm:basis-1/2 short:basis-1/5',
              )}
            >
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
                    className={cn(
                      'flex items-center justify-center p-2 transition-transform',
                      frame === 5
                        ? 'h-18 w-32 md:h-28 md:w-52 short:h-14 short:w-28'
                        : 'h-22 w-32 md:h-32 md:w-52 short:h-16 short:w-28',
                      selected === c.id && '-translate-y-2 shadow-lift',
                    )}
                  >
                    {c.show === 'dots' ? (
                      <TenFrame value={c.value} size={frame} />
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
