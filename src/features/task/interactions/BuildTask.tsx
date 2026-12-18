'use client';

import { useState } from 'react';

import { Pop, Pulse, Shake } from '@/components/motion';
import { NumberTile } from '@/components/NumberTile';
import { Blocks, CubeIcon, RodIcon } from '@/components/PlaceValue';
import { Pressable } from '@/components/Pressable';
import type { Interaction } from '@/engine/types';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { CheckIcon } from './CheckIcon';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'build' }> };

const MAX = 9;

/**
 * „Sudėliok skaičių“ (1 klasė): viršuje skaičius, po juo kilimėlis — kairėje dešimtys (strypeliai), dešinėje
 * vienetai (kubeliai), kaip pratybų skyrių lentelė. ＋strypelis / ＋kubelis — deda, paspaudus kilimėlio pusę —
 * nuima vieną. ✓ — atsakymas; ne tiek → ✓ sudreba, padėti lieka, vaikas taiso. Kiek padėta — skaičiumi nerodoma.
 * Daugiau nei 9 vienetų padėti negalima — 10 kubelių = strypelis (kitaip 2 strypeliai + 14 kubelių).
 * Pagalba po 3 klaidų: pulsuoja tai, ką reikia daryti (pridėti ar nuimti strypelį / kubelį).
 */
export function BuildTask({ task, ia, phase, hint, onAnswer }: Props) {
  const [tens, setTens] = useState(0);
  const [ones, setOnes] = useState(0);
  const [shake, setShake] = useState(0);
  const sol = task.solution.kind === 'build' ? task.solution : { tens: 0, ones: 0 };
  const done = phase !== 'task';
  const help = {
    addTen: hint && tens < sol.tens,
    dropTen: hint && tens > sol.tens,
    addOne: hint && ones < sol.ones,
    dropOne: hint && ones > sol.ones,
  };

  const check = () => {
    if (!onAnswer({ kind: 'build', tens, ones })) {
      setShake((n) => n + 1);
    }
  };

  const half = (side: 'tens' | 'ones') => {
    const n = side === 'tens' ? tens : ones;
    const drop = side === 'tens' ? help.dropTen : help.dropOne;
    return (
      <Pulse active={drop} className="flex flex-1">
        <Pressable
          size="free"
          tone={done ? 'correct' : drop ? 'hint' : 'surface'}
          disabled={done || n === 0}
          onClick={() => (side === 'tens' ? setTens((t) => t - 1) : setOnes((o) => o - 1))}
          aria-label={side === 'tens' ? 'Dešimtys' : 'Vienetai'}
          data-testid={`mat-${side}`}
          data-count={n}
          className={cn(
            'h-40 w-full min-w-20 p-2 max-[380px]:h-32 md:h-48 md:p-3 short:h-28',
            side === 'ones' && 'max-w-28 md:max-w-36',
          )}
        >
          {n > 0 ? (
            <Blocks
              tens={side === 'tens' ? n : 0}
              ones={side === 'ones' ? n : 0}
              className="h-full max-w-full"
            />
          ) : (
            <span
              aria-hidden
              className="h-full w-10 rounded-xl border-4 border-dashed border-muted-deep md:w-14"
            />
          )}
        </Pressable>
      </Pulse>
    );
  };

  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 md:gap-6 short:gap-2">
        <span className="rounded-tile border-chunky border-line bg-surface px-5 py-1 shadow-press-sm md:px-8">
          <NumberTile value={ia.target} className="text-6xl md:text-8xl short:text-5xl" />
        </span>
        <Pop active={done} className="flex w-full max-w-md gap-3 md:max-w-xl md:gap-gutter">
          {half('tens')}
          {half('ones')}
        </Pop>
      </div>
      <div className="flex items-center justify-center gap-gutter-sm pb-2 md:gap-gutter short:gap-2 short:pb-0">
        <Pulse active={help.addTen}>
          <Pressable
            tone={help.addTen ? 'hint' : 'surface'}
            disabled={done || tens >= MAX}
            onClick={() => setTens((t) => t + 1)}
            aria-label="Pridėti dešimtį"
            data-testid="add-ten"
            className="gap-1 disabled:opacity-50"
          >
            <Plus />
            <RodIcon className="h-14 md:h-20 short:h-12" />
          </Pressable>
        </Pulse>
        <Pulse active={help.addOne}>
          <Pressable
            tone={help.addOne ? 'hint' : 'surface'}
            disabled={done || ones >= MAX}
            onClick={() => setOnes((o) => o + 1)}
            aria-label="Pridėti vienetą"
            data-testid="add-one"
            className="gap-1 disabled:opacity-50"
          >
            <Plus />
            <CubeIcon className="size-7 md:size-10" />
          </Pressable>
        </Pulse>
        <Shake tick={shake}>
          <Pressable
            tone={tens + ones > 0 ? 'correct' : 'muted'}
            disabled={done || tens + ones === 0}
            onClick={check}
            aria-label="Gatava"
            data-testid="select-done"
            className="disabled:opacity-60"
          >
            <CheckIcon className="size-12 md:size-16" />
          </Pressable>
        </Shake>
      </div>
    </>
  );
}

const Plus = () => (
  <span aria-hidden className="text-4xl leading-none font-black md:text-5xl">
    +
  </span>
);
