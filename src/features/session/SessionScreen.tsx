'use client';

import { AudioButton } from '@/components/AudioButton';
import { HomeButton } from '@/components/HomeButton';
import { Appear } from '@/components/motion';
import { actions } from '@/features/progress/store';
import { TaskView } from '@/features/task/TaskView';

import { LevelStars } from './LevelStars';
import { ProgressDots } from './ProgressDots';
import { SessionDone } from './SessionDone';
import { SoundToggle } from './SoundToggle';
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
      className="flex min-h-full flex-col gap-4 p-4 md:p-6"
      onPointerDown={state.phase === 'correct' ? skip : undefined}
    >
      {/* 3 lygios kolonos — taškai visada centre, nors dešinėje du mygtukai */}
      <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="flex justify-start">{state.phase === 'done' ? null : <HomeButton />}</div>
        <div className="flex flex-col items-center gap-1.5">
          <ProgressDots total={state.plan.length} done={done} />
          {state.phase === 'done' ? null : (
            <LevelStars level={state.task.level} skillId={state.task.skillId} />
          )}
        </div>
        <div className="flex items-center justify-end gap-gutter-sm">
          {state.phase === 'done' ? null : (
            <AudioButton speech={state.task.prompt} beforeSay={() => actions.ensureSoundOn()} />
          )}
          <SoundToggle />
        </div>
      </header>

      {state.phase === 'done' ? (
        <SessionDone stars={state.stars} onAgain={restart} />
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
