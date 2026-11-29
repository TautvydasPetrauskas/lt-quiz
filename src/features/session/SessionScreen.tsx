'use client';

import { Appear } from '@/components/motion';
import { TOPIC_GENERATORS } from '@/content/catalog';
import { TaskView } from '@/features/task/TaskView';

import { SessionDone } from './SessionDone';
import { SessionHeader } from './SessionHeader';
import { useSession } from './useSession';

export function SessionScreen({ topicId }: { topicId: string }) {
  const { state, hint, answer, step, skip, restart } = useSession(topicId);

  if (!state) {
    return <main className="min-h-full" />;
  }

  const done = state.index + (state.phase === 'task' ? 0 : 1);

  return (
    // „teisingai“ būsenoje paspaudus bet kur — kita užduotis iškart (motion.md: niekada neblokuoti)
    <main
      className="flex min-h-full flex-col gap-4 p-4 md:p-6 short:gap-1 short:p-2"
      onPointerDown={state.phase === 'correct' ? skip : undefined}
    >
      <SessionHeader
        total={state.plan.length}
        done={done}
        level={state.phase === 'done' ? undefined : state.task.level}
        skillId={state.phase === 'done' ? undefined : state.task.skillId}
      />

      {state.phase === 'done' ? (
        <SessionDone
          stars={state.stars}
          onAgain={restart}
          backHref={TOPIC_GENERATORS[topicId] ? '/naujos' : '/temos'}
        />
      ) : (
        <Appear key={state.task.id + state.index} className="flex flex-1 flex-col">
          <TaskView
            task={state.task}
            phase={state.phase}
            hint={hint}
            wrongTick={state.wrongTick}
            onAnswer={answer}
            onStep={step}
          />
        </Appear>
      )}
    </main>
  );
}
