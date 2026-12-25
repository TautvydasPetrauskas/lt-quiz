'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

import { checkAnswer } from '@/engine/check';
import { GENERATORS, getGenerator } from '@/engine/generators';
import type { Level } from '@/engine/types';
import { SessionHeader } from '@/features/session/SessionHeader';
import { HELP_AFTER_MISTAKES, HINT_AFTER_MISTAKES } from '@/features/session/useSession';
import { TaskView } from '@/features/task/TaskView';
import { audio } from '@/lib/audio';

/**
 * Renderių peržiūra be sesijos: generatorius + lygis + seed iš URL.
 * Atsakymai tikrinami tuo pačiu checkAnswer; klaidų skaitiklis — pagalbai patikrinti.
 */
export function DevTask() {
  const q = useSearchParams();
  const router = useRouter();
  const g = getGenerator(q.get('g') ?? GENERATORS[0]!.id);
  const level = Number(q.get('l') ?? 1) as Level;
  const seed = Number(q.get('s') ?? 1);
  // embed=1 — be dev meniu, su tikra sesijos juosta (Playwright išdėstymo testams)
  const embed = q.get('embed') === '1';
  const task = g.generate(seed, level);
  const key = `${task.id}:${level}`;
  const fresh: { key: string; mistakes: number; misses: number; correct: boolean; mark?: string } =
    { key, mistakes: 0, misses: 0, correct: false };
  const [state, setState] = useState(fresh);
  const cur = state.key === key ? state : fresh;

  const go = (p: Record<string, string | number>) => {
    const next = new URLSearchParams({ g: g.id, l: String(level), s: String(seed) });
    for (const [k, val] of Object.entries(p)) {
      next.set(k, String(val));
    }
    router.replace(`/dev/task?${next}`);
  };
  const miss = (mark?: string) => {
    audio.sfx('wrong');
    setState({
      ...cur,
      mistakes: cur.mistakes + 1,
      misses: cur.misses + 1,
      mark: mark ?? cur.mark,
    });
  };

  return (
    <main
      className="flex min-h-full flex-col gap-4 p-4 md:p-6 short:gap-1 short:p-2"
      data-testid="task-screen"
    >
      {embed && <SessionHeader total={8} done={3} level={level} skillId={task.skillId} />}
      <nav hidden={embed} className="flex flex-wrap items-center gap-2 text-sm">
        <select
          value={g.id}
          onChange={(e) => go({ g: e.target.value })}
          className="rounded-lg border border-line bg-surface px-2 py-1"
        >
          {GENERATORS.map((x) => (
            <option key={x.id} value={x.id}>
              {x.id}
            </option>
          ))}
        </select>
        {g.levels.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => go({ l })}
            className={`rounded-lg border border-line px-3 py-1 ${l === level ? 'bg-primary' : 'bg-surface'}`}
          >
            L{l}
          </button>
        ))}
        <button
          type="button"
          onClick={() => go({ s: seed + 1 })}
          className="rounded-lg border border-line bg-surface px-3 py-1"
        >
          seed {seed} →
        </button>
        <span className="text-ink-soft">
          klaidų: {cur.mistakes} {cur.correct ? '· ✔ teisingai' : ''}
        </span>
      </nav>
      <TaskView
        key={key}
        task={task}
        phase={cur.correct ? 'correct' : 'task'}
        hint={cur.misses >= HINT_AFTER_MISTAKES}
        mark={cur.correct ? undefined : cur.mark}
        help={cur.mistakes >= HELP_AFTER_MISTAKES}
        wrongTick={cur.mistakes}
        onAnswer={(a) => {
          const ok = checkAnswer(task, a).correct;
          if (ok) {
            audio.sfx('correct');
            setState({ ...cur, correct: true });
          } else {
            miss(a.kind === 'choice' ? task.wrongHints?.[a.optionId]?.mark : undefined);
          }

          return ok;
        }}
        onStep={(ok, wrong) => {
          if (!ok) {
            if (wrong) {
              void audio.say(wrong.say);
            }
            miss(wrong?.mark || undefined);
          } else if (cur.misses > 0) {
            // kaip sesijoje: teisingas žingsnis — pagalba dingsta iki kitų 3 klaidų
            setState({ ...cur, misses: 0 });
          }
        }}
      />
    </main>
  );
}
