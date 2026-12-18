'use client';

import { useState } from 'react';

import { ItemView } from '@/components/ItemView';
import { Appear, Pulse, StaggerIn } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import type { MemoryInteraction, Speech } from '@/engine/types';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { OptionTile, type TileState } from './OptionTile';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & {
  ia: MemoryInteraction;
  /** atidengus — viršuje rodomas ir 🔊 kartoja jau klausimą („Kas dingo?“), ne „Įsimink…“ */
  onPrompt: (s: Speech) => void;
};

/** 3 daiktai — eilėje; 4 — eilėje; 5–6 — po 3 (dvi eilės), kad tilptų telefone. */
const COLS: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-3',
  6: 'grid-cols-3',
};
const ITEM = 'size-16 max-[400px]:size-14 md:size-28 short:size-12';

/**
 * „Kas dingo?“: 1) daiktai ant „stalo“, apačioje antklodės mygtukas — vaikas pats nusprendžia, kada uždengti
 * (laikmačio nėra); 2) antklodė uždengia daiktus — ją paspaudus nusiima; 3) vieno daikto nebėra (tuščia vieta
 * L1–2) — renkasi iš variantų, arba (atsirado) spaudžia naująjį tarp daiktų.
 */
export function MemoryTask({ task, ia, phase, hint, onAnswer, onPrompt }: Props) {
  const [stage, setStage] = useState<'look' | 'covered' | 'open'>('look');
  const [wrong, addWrong] = useWrongIds();
  const [chosen, setChosen] = useState<string | null>(null);
  const sol = task.solution;
  const correctId = sol.kind === 'choice' ? sol.optionId : null;

  const stateOf = (id: string): TileState => {
    if (phase === 'correct' && id === chosen) {
      return 'correct';
    }
    if (hint && id === correctId) {
      return 'hint';
    }
    return wrong.has(id) ? 'wrong' : 'idle';
  };

  const pick = (id: string) => {
    setChosen(id);
    if (!onAnswer({ kind: 'choice', optionId: id })) {
      addWrong(id);
    }
  };

  const uncover = () => {
    setStage('open');
    onPrompt(ia.ask);
    void audio.say(ia.ask);
  };

  const shown = stage === 'open' ? ia.after : ia.before.map((item, i) => ({ id: `b${i}`, item }));
  const pickHere = stage === 'open' && ia.mode === 'added';

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-gutter-sm md:gap-gutter short:flex-row">
      {/* „stalas“ su daiktais; uždengus — antklodė per visą jį */}
      <div className="relative" data-testid="memory-table">
        <div
          className={cn(
            'grid place-items-center gap-3 rounded-card border-chunky border-line bg-surface p-3 md:gap-5 md:p-5 short:gap-2 short:p-2',
            COLS[shown.length],
          )}
        >
          {shown.map((o, i) =>
            o === null ? (
              // dingusio vieta (L1–2) — tuščias rėmelis
              <span
                key={`gap${i}`}
                className={cn('rounded-tile border-chunky border-dashed border-muted-deep', ITEM)}
                data-testid="memory-gap"
              />
            ) : pickHere ? (
              <OptionTile
                key={o.id}
                item={o.item}
                size="free"
                state={stateOf(o.id)}
                shake={wrong.get(o.id) ?? 0}
                disabled={phase !== 'task'}
                onClick={() => pick(o.id)}
                className="p-1"
                itemClassName={ITEM}
              />
            ) : (
              <StaggerIn key={`${stage}${o.id}`} index={i} total={shown.length}>
                <ItemView item={o.item} className={cn(ITEM, stage === 'covered' && 'invisible')} />
              </StaggerIn>
            ),
          )}
        </div>
        {stage === 'covered' ? (
          <Appear className="absolute inset-0 flex">
            <Pulse active className="flex flex-1">
              <Pressable
                size="free"
                tone="ghost"
                aria-label="Atidenk"
                onClick={uncover}
                className="flex-1 overflow-hidden rounded-card border-chunky border-line"
                data-testid="memory-blanket"
              >
                <Blanket className="size-full" />
              </Pressable>
            </Pulse>
          </Appear>
        ) : null}
      </div>

      {stage === 'look' ? (
        <Pressable
          tone="surface"
          aria-label="Uždenk"
          onClick={() => setStage('covered')}
          className="px-4"
          data-testid="memory-cover"
        >
          <Blanket className="h-12 w-16 rounded-lg md:h-16 md:w-24" />
        </Pressable>
      ) : null}

      {stage === 'open' && ia.mode === 'missing' ? (
        <div
          className="flex flex-wrap content-center justify-center gap-gutter-sm pb-2 md:gap-gutter short:pb-0"
          data-testid="memory-options"
        >
          {ia.options.map((o) => (
            <OptionTile
              key={o.id}
              item={o.item}
              state={stateOf(o.id)}
              shake={wrong.get(o.id) ?? 0}
              disabled={phase !== 'task'}
              onClick={() => pick(o.id)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Antklodė: languota (kaip vaikiška), storas kontūras dera su paveikslėlių stiliumi. */
function Blanket({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden className={className}>
      <rect width="120" height="80" fill="var(--color-blanket)" />
      {[0, 1, 2, 3, 4, 5].map((c) =>
        [0, 1, 2, 3].map((r) =>
          (c + r) % 2 === 0 ? (
            <rect
              key={`${c}-${r}`}
              x={c * 20}
              y={r * 20}
              width="20"
              height="20"
              fill="var(--color-blanket-deep)"
              opacity="0.45"
            />
          ) : null,
        ),
      )}
      <rect
        x="5"
        y="5"
        width="110"
        height="70"
        rx="6"
        fill="none"
        stroke="var(--color-surface)"
        strokeWidth="2"
        strokeDasharray="5 4"
      />
    </svg>
  );
}
