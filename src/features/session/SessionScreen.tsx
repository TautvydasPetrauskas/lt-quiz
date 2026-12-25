'use client';

import { Appear, Pop } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { useAppState } from '@/features/progress/store';
import { TaskView } from '@/features/task/TaskView';

import { SessionDone } from './SessionDone';
import { SessionHeader } from './SessionHeader';
import { useSession } from './useSession';

export function SessionScreen({ topicId }: { topicId: string }) {
  const { state, hint, mark, help, answer, step, skip, restart } = useSession(topicId);
  const manual = useAppState().settings.advance === 'button';

  if (!state) {
    return <main className="min-h-full" />;
  }

  const done = state.index + (state.phase === 'task' ? 0 : 1);

  return (
    // „teisingai“ būsenoje paspaudus bet kur — kita užduotis iškart (motion.md: niekada neblokuoti).
    // Režimas „mygtukas ▶“ (tėvų zona) — tik ▶, kad atsitiktinis paspaudimas nenuneštų paveikslėlio.
    <main
      className="flex min-h-full flex-col gap-4 p-4 md:p-6 short:gap-1 short:p-2"
      onPointerDown={state.phase === 'correct' && !manual ? skip : undefined}
    >
      <SessionHeader
        total={state.plan.length}
        done={done}
        level={state.phase === 'done' ? undefined : state.task.level}
        skillId={state.phase === 'done' ? undefined : state.task.skillId}
      />

      {state.phase === 'done' ? (
        <SessionDone stars={state.stars} levelUp={state.levelUp} onAgain={restart} />
      ) : (
        <Appear key={state.task.id + state.index} className="flex flex-1 flex-col">
          <TaskView
            task={state.task}
            phase={state.phase}
            hint={hint}
            mark={mark}
            help={help}
            wrongTick={state.wrongTick}
            onAnswer={answer}
            onStep={step}
          />
        </Appear>
      )}

      {manual && state.phase === 'correct' ? (
        <div className="fixed right-4 bottom-4 md:right-8 md:bottom-8">
          <Pop active>
            <Pressable size="hero" tone="primary" aria-label="Toliau" onClick={skip}>
              ▶
            </Pressable>
          </Pop>
        </div>
      ) : null}
    </main>
  );
}
