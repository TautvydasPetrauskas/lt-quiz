'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { getTopic, topicSpeech } from '@/content/catalog';
import { checkAnswer } from '@/engine/check';
import { randomSeed } from '@/engine/rng';
import { nextTask, type SessionPlan } from '@/engine/session';
import { PRAISE, SESSION_DONE, speak, TRY_AGAIN } from '@/engine/speech';
import type { Answer, Task } from '@/engine/types';
import { actions, getAppState } from '@/features/progress/store';
import { audio } from '@/lib/audio';
import { preloadTask } from '@/lib/preload';

/**
 * Sesijos eiga (architecture.md → „Sesijos eiga“):
 *   užduotis → atsakymas → checkAnswer → teisingai: pagyrimas, progresas, kita užduotis
 *                                      → klaida: „bandyk dar“, po 2 klaidų — pagalba
 *   po `length` užduočių → pabaiga.
 * Kita užduotis generuojama tik po atsakymo — kad lygis reaguotų iškart.
 */

export const HINT_AFTER_MISTAKES = 2;
/** Mažiausiai tiek rodom „teisingai“ būseną (pop animacija), net jei balso nėra. */
const CORRECT_MIN_MS = 900;
/**
 * Saugiklis, jei garsas „pakibtų“ (pvz. nedekoduojamas failas). Įprastai laukiam, kol balsas
 * pasakys pagyrimą + paaiškinimą iki galo — anksčiau 3,5 s riba nukirsdavo paaiškinimą.
 * Vaikas bet kada gali paspausti ekraną ir pereiti iškart (motion.md: neblokuoti).
 */
const CORRECT_MAX_MS = 10_000;

export type Phase = 'task' | 'correct' | 'done';

export type SessionState = {
  plan: SessionPlan;
  index: number;
  task: Task;
  phase: Phase;
  /** klaidų skaičius šioje užduotyje */
  mistakes: number;
  /** žvaigždutės šioje sesijoje (teisingai iš pirmo karto) */
  stars: number;
  /** keičiasi kiekvieną kartą, kai vaikas suklysta — renderiai „sudreba“ */
  wrongTick: number;
};

const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)]!;
const say = (texts: readonly string[]) => speak(pick(texts));
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Kita užduotis — pagal DABARTINĮ progresą (ką tik atnaujintą). */
function makeTask(plan: SessionPlan, index: number, history: Task[]): Task {
  const { skills, played } = getAppState().progress;
  return nextTask(plan, index, skills, history, played);
}

function newSession(topicId: string): SessionState {
  const plan: SessionPlan = {
    topicId,
    length: getAppState().settings.sessionLength,
    seed: randomSeed(),
  };

  return {
    plan,
    index: 0,
    task: makeTask(plan, 0, []),
    phase: 'task',
    mistakes: 0,
    stars: 0,
    wrongTick: 0,
  };
}

export function useSession(topicId: string) {
  const [state, setState] = useState<SessionState | null>(null);
  // Tiesos šaltinis — ref (greiti paspaudimai iš eilės nemato pasenusios būsenos); state — render'iui.
  const ref = useRef<SessionState | null>(null);
  const history = useRef<Task[]>([]);
  const skipCorrect = useRef<(() => void) | null>(null);

  const commit = useCallback((next: SessionState) => {
    ref.current = next;
    setState(next);
  }, []);

  const start = useCallback(() => {
    skipCorrect.current = null;
    const next = newSession(topicId);
    history.current = [next.task];
    commit(next);
    const topic = getTopic(topicId);
    void preloadTask(next.task).then(() => {
      if (ref.current?.task === next.task) {
        void audio.sayAll([topic ? topicSpeech(topic) : undefined, next.task.prompt]);
      }
    });
  }, [topicId, commit]);

  // Kuriama tik klientinėje pusėje: seed atsitiktinis, progresas — localStorage.
  useEffect(() => {
    // Sesija kuriama tik klientinėje pusėje (atsitiktinis seed + localStorage) — SSR jos nežino.
    // oxlint-disable-next-line react/set-state-in-effect
    start();

    return () => {
      skipCorrect.current = null;
      audio.stopVoice();
    };
  }, [start]);

  const goNext = useCallback(() => {
    const cur = ref.current;
    if (!cur) {
      return;
    }
    const index = cur.index + 1;
    if (index >= cur.plan.length) {
      actions.recordSessionDone();
      audio.sfx('fanfare');
      void audio.say(say(SESSION_DONE));
      commit({ ...cur, phase: 'done' });

      return;
    }
    const task = makeTask(cur.plan, index, history.current);
    history.current.push(task);
    commit({ ...cur, index, task, phase: 'task', mistakes: 0 });
    void preloadTask(task, 400).then(() => {
      if (ref.current?.task === task) {
        void audio.say(task.prompt);
      }
    });
  }, [commit]);

  /** Klaida (pilname atsakyme arba viename multiSelect/sortToBins žingsnyje). */
  const mistake = useCallback(() => {
    const cur = ref.current;
    if (!cur || cur.phase !== 'task') {
      return;
    }
    const mistakes = cur.mistakes + 1;
    commit({ ...cur, mistakes, wrongTick: cur.wrongTick + 1 });
    audio.sfx('wrong');
    // 2-a klaida: pagalba — užduotis perskaitoma dar kartą, renderis paryškina teisingą
    void audio.sayAll([
      say(TRY_AGAIN),
      mistakes === HINT_AFTER_MISTAKES ? cur.task.prompt : undefined,
    ]);
  }, [commit]);

  /** Pilnas atsakymas (choice / dragToSlot / užbaigtas multiSelect ar sortToBins). */
  const answer = useCallback(
    (a: Answer): boolean => {
      const cur = ref.current;
      if (!cur || cur.phase !== 'task') {
        return false;
      }
      if (!checkAnswer(cur.task, a).correct) {
        mistake();

        return false;
      }
      const firstTry = cur.mistakes === 0;
      actions.recordAttempt(cur.task.skillId, firstTry, undefined, cur.task.generatorId);
      const next: SessionState = {
        ...cur,
        phase: 'correct',
        stars: cur.stars + (firstTry ? 1 : 0),
      };
      commit(next);
      audio.sfx('correct');

      // Pagyrimas (+ paaiškinimas) → kita užduotis. Paspaudus ekraną — iškart.
      let done = false;
      const proceed = () => {
        if (!done && ref.current === next) {
          done = true;
          skipCorrect.current = null;
          goNext();
        }
      };
      skipCorrect.current = proceed;
      void Promise.race([
        Promise.all([audio.sayAll([say(PRAISE), next.task.explain]), wait(CORRECT_MIN_MS)]),
        wait(CORRECT_MAX_MS),
      ]).then(proceed);

      return true;
    },
    [commit, mistake, goNext],
  );

  /** Vienas multiSelect / sortToBins žingsnis: klaidingas skaičiuojamas kaip klaida. */
  const step = useCallback(
    (correct: boolean) => {
      if (!correct) {
        mistake();
      }
    },
    [mistake],
  );

  return {
    state,
    hint: (state?.mistakes ?? 0) >= HINT_AFTER_MISTAKES,
    answer,
    step,
    /** „teisingai“ būsenoje — paspaudus bet kur, pereinam iškart */
    skip: useCallback(() => skipCorrect.current?.(), []),
    restart: start,
  };
}
