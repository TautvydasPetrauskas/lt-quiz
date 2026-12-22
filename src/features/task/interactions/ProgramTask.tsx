'use client';

import { useEffect, useRef, useState } from 'react';

import { duration, Hop, Pulse, Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { runProgram } from '@/engine/generators/robot';
import type { Dir, Interaction } from '@/engine/types';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'program' }> };

const ARROW: Record<Dir, string> = { up: '↑', right: '→', down: '↓', left: '←' };
const LABEL: Record<Dir, string> = {
  up: 'Aukštyn',
  right: 'Dešinėn',
  down: 'Žemyn',
  left: 'Kairėn',
};
const PAD: Dir[] = ['left', 'up', 'down', 'right'];

/**
 * „Nuvesk robotuką“: vaikas sudeda rodykles į programos vietas (paspaudžia rodyklę → ji atsiranda pirmoje tuščioje
 * vietoje; paspaudus vietą — ji pažymima, kita rodyklė ją pakeičia), tada ▶ — robotukas eina po langelį.
 * Užkliuvo ar nenuėjo iki ⭐ → atsakymas neteisingas (sesija: „bandyk dar“), netikusi rodyklė sudreba, robotukas
 * grįžta į pradžią, programa lieka — taisoma, ne pradedama iš naujo. Pagalba po 3 klaidų: pėdutės teisingu keliu
 * ir pulsuoja pirma netinkama vieta. Tik tempimo čia nėra — viskas paspaudimais (kids-ux.md 7).
 */
export function ProgramTask({ task, ia, phase, hint, onAnswer }: Props) {
  const [steps, setSteps] = useState<(Dir | null)[]>(
    () => ia.given ?? Array.from({ length: ia.slots }, () => null),
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [robot, setRobot] = useState(ia.start);
  const [running, setRunning] = useState(false);
  const [wrong, addWrong] = useWrongIds();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sol = task.solution.kind === 'program' ? task.solution.steps : [];
  const fix = ia.given !== null;
  const done = phase !== 'task';
  const busy = running || done;
  const full = steps.every((s) => s !== null);

  useEffect(() => () => clearTimeout(timer.current ?? undefined), []);

  // pagalba: teisingo kelio langeliai ir pirma rodyklė, kuri skiriasi nuo jo
  const hintPath = hint && !done ? runProgram(ia, sol).cells : [];
  const hintSlot = hint && !done ? steps.findIndex((s, i) => s !== sol[i]) : -1;
  const hintDir = hintSlot >= 0 ? sol[hintSlot]! : null;

  const put = (d: Dir) => {
    if (busy) {
      return;
    }
    const at = selected ?? (fix ? -1 : steps.indexOf(null));
    if (at < 0) {
      return;
    }
    setSteps(steps.map((s, i) => (i === at ? d : s)));
    setSelected(null);
  };

  const erase = () => {
    if (busy) {
      return;
    }
    const last = steps.findLastIndex((s) => s !== null);
    const at = selected ?? last;
    if (at < 0) {
      return;
    }
    setSteps(steps.map((s, i) => (i === at ? null : s)));
    setSelected(null);
  };

  const run = () => {
    if (busy || !full) {
      return;
    }
    const program = steps.filter((s): s is Dir => s !== null);
    const res = runProgram(ia, program);
    setSelected(null);
    setRunning(true);
    let i = 0;
    const tick = () => {
      const next = res.cells[i++];
      if (next !== undefined) {
        setRobot(next);
        timer.current = setTimeout(tick, duration.robotStep * 1000);
        return;
      }
      setRunning(false);
      if (!onAnswer({ kind: 'program', steps: program })) {
        // kuri rodyklė „kalta“: užkliuvo — ta; nuėjo ne ten — paskutinė
        addWrong(String(res.stuck >= 0 ? res.stuck : program.length - 1));
        timer.current = setTimeout(() => setRobot(ia.start), duration.shake * 1000 + 200);
      }
    };
    timer.current = setTimeout(tick, duration.robotStep * 1000);
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 md:gap-6 short:flex-row short:gap-6">
      {/* tinklelis */}
      <div
        className="grid gap-1.5 md:gap-2"
        style={{ gridTemplateColumns: `repeat(${ia.size}, auto)` }}
        data-testid="robot-grid"
        data-done={done}
      >
        {Array.from({ length: ia.size * ia.size }, (_, i) => (
          <span
            key={i}
            data-cell={i}
            className={cn(
              'relative flex size-14 items-center justify-center rounded-lg text-4xl md:size-16 md:text-5xl short:size-10 short:text-3xl',
              ia.rocks.includes(i)
                ? 'bg-muted'
                : done && i === ia.goal
                  ? 'bg-correct'
                  : 'bg-surface',
              'border-chunky border-line/30',
            )}
          >
            {ia.rocks.includes(i) && <span aria-label="Akmuo">🪨</span>}
            {i === ia.goal && robot !== i && <span aria-label="Žvaigždutė">⭐</span>}
            {hintPath.includes(i) && i !== ia.goal && robot !== i && (
              <span aria-hidden className="size-3 rounded-full bg-hint md:size-4" />
            )}
            {i === robot && (
              <Hop key={`${i}:${running}`} still={!running && robot === ia.start}>
                <span aria-label="Robotukas" data-testid="robot">
                  🤖
                </span>
              </Hop>
            )}
          </span>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 md:gap-6 short:gap-3">
        {/* programa */}
        <div
          className="flex max-w-sm flex-wrap justify-center gap-2 rounded-card bg-muted/70 p-2 md:max-w-xl md:p-3"
          data-testid="program"
        >
          {steps.map((s, i) => (
            <Shake key={i} tick={wrong.get(String(i)) ?? 0}>
              <Pulse active={i === hintSlot}>
                <Pressable
                  size="free"
                  tone={i === hintSlot ? 'hint' : 'surface'}
                  disabled={busy}
                  onClick={() => setSelected(selected === i ? null : i)}
                  data-slot={i}
                  data-dir={s ?? ''}
                  aria-label={s ? LABEL[s] : 'Tuščia vieta'}
                  aria-pressed={selected === i}
                  className={cn(
                    'size-14 text-4xl disabled:opacity-100 md:size-20 md:text-5xl',
                    s === null && 'border-dashed shadow-none',
                    selected === i && 'outline-4 outline-offset-4 outline-primary',
                  )}
                >
                  {s ? ARROW[s] : ''}
                </Pressable>
              </Pulse>
            </Shake>
          ))}
        </div>

        {/* rodyklės, ištrinti, paleisti */}
        <div className="flex max-w-sm flex-wrap justify-center gap-2 md:max-w-xl md:gap-3">
          {PAD.map((d) => (
            <Pulse key={d} active={d === hintDir && (fix ? selected === hintSlot : true)}>
              <Pressable
                size="free"
                tone="primary"
                disabled={busy || (fix && selected === null)}
                onClick={() => put(d)}
                data-dir={d}
                aria-label={LABEL[d]}
                className="size-14 text-4xl md:size-20 md:text-5xl"
              >
                {ARROW[d]}
              </Pressable>
            </Pulse>
          ))}
          {!fix && (
            <Pressable
              size="free"
              tone="muted"
              disabled={busy || steps.every((s) => s === null)}
              onClick={erase}
              aria-label="Ištrinti"
              data-testid="erase"
              className="size-14 text-3xl md:size-20 md:text-4xl"
            >
              ⌫
            </Pressable>
          )}
          <Pulse active={full && !busy && hintSlot < 0 && hint}>
            <Pressable
              size="free"
              tone="correct"
              disabled={busy || !full}
              onClick={run}
              aria-label="Paleisti"
              data-testid="run"
              className="size-14 text-3xl md:size-20 md:text-4xl"
            >
              ▶
            </Pressable>
          </Pulse>
        </div>
      </div>
    </div>
  );
}
