'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { getTopic, sessionIntro } from '@/content/catalog';
import { checkAnswer } from '@/engine/check';
import { randomSeed } from '@/engine/rng';
import { nextTask, type SessionPlan } from '@/engine/session';
import { LEVEL_UP, PRAISE, SESSION_DONE, speak, TRY_AGAIN } from '@/engine/speech';
import type { Answer, Task, WrongHint } from '@/engine/types';
import { actions, getAppState } from '@/features/progress/store';
import { audio } from '@/lib/audio';
import { preloadTask } from '@/lib/preload';

/**
 * Sesijos eiga (architecture.md → „Sesijos eiga“):
 *   užduotis → atsakymas → checkAnswer → teisingai: pagyrimas, progresas, kita užduotis
 *                                      → klaida: „bandyk dar“, po 2 klaidų — tarpinė pagalba (dešimtukas),
 *                                        po 3 klaidų — pagalba, kuri dingsta po teisingo žingsnio
 *   po `length` užduočių → pabaiga.
 * Kita užduotis generuojama tik po atsakymo — kad lygis reaguotų iškart.
 */

/**
 * Pagalba (paryškinamas teisingas) — po 3 klaidų; po teisingo žingsnio dingsta ir vėl rodoma tik po
 * dar 3 klaidų (founderis 2026-11-29: „neįdomu, kai viską parodys“ — anksčiau po 2 klaidų likdavo iki galo).
 */
export const HINT_AFTER_MISTAKES = 3;
/**
 * Tarpinė pagalba — po 2 klaidų šioje užduotyje (auditas 2026-12-15: „pagalba prieš parodant atsakymą“):
 * sudėtyje / atimtyje be paveikslėlių lygybė parodoma dešimtukuose (`engine/help.ts`), vaikas suskaičiuoja pats;
 * lieka iki užduoties pabaigos. Teisingas paryškinamas tik po 3 (`HINT_AFTER_MISTAKES`). Balsas — tas pats „bandyk dar“.
 */
export const HELP_AFTER_MISTAKES = 2;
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
  /** klaidos nuo paskutinio teisingo žingsnio — pagalbai */
  misses: number;
  /** Šioje užduotyje jau buvo paryškintas teisingas (tėvų ataskaitai). */
  hinted: boolean;
  /** Užuomina pagal klaidą: paryškintas žodis (`Task.wrongHints`), iki kitos užduoties. */
  mark?: string;
  /** žvaigždutės šioje sesijoje (teisingai iš pirmo karto) */
  stars: number;
  /** kiekvienos išspręstos užduoties įgūdis ir ar iš pirmo karto — lygiams sesijos pabaigoje */
  results: { skillId: string; firstTry: boolean }[];
  /** pabaigoje: ar bent vieno įgūdžio lygis pakilo („Kitas lygis!“) */
  levelUp: boolean;
  /** keičiasi kiekvieną kartą, kai vaikas suklysta — renderiai „sudreba“ */
  wrongTick: number;
};

const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)]!;
const say = (texts: readonly string[]) => speak(pick(texts));
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * Ankstesnių sesijų užduotys (šiame programos atidaryme) — kad nauja sesija toje pačioje kortelėje
 * neprasidėtų tais pačiais piešiniais (founderis 2026-12-14: „viskas per daug kartojasi“). Tik atmintyje.
 */
const RECENT_MAX = 24;
const recent: Task[] = [];
const remember = (t: Task) => {
  recent.push(t);
  if (recent.length > RECENT_MAX) {
    recent.shift();
  }
};

/** Kita užduotis — pagal DABARTINĮ progresą (ką tik atnaujintą). */
function makeTask(
  plan: SessionPlan,
  index: number,
  history: Task[],
  results: SessionState['results'] = [],
): Task {
  const { skills, played, types } = getAppState().progress;
  const task = nextTask(plan, index, skills, history, played, recent, results, types);
  remember(task);
  return task;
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
    misses: 0,
    hinted: false,
    stars: 0,
    results: [],
    levelUp: false,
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
        void audio.sayAll(sessionIntro(topic, next.task.prompt));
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
      const levelUp = actions.recordSessionDone(cur.results).length > 0;
      audio.sfx('fanfare');
      void audio.sayAll([say(SESSION_DONE), levelUp ? speak(LEVEL_UP) : undefined]);
      commit({ ...cur, phase: 'done', levelUp });

      return;
    }
    const task = makeTask(cur.plan, index, history.current, cur.results);
    // ta pati užduotis antrą kartą — ilgo įvado nekartojam (`Task.again`)
    const repeat = history.current.at(-1)?.generatorId === task.generatorId;
    history.current.push(task);
    commit({
      ...cur,
      index,
      task,
      phase: 'task',
      mistakes: 0,
      misses: 0,
      hinted: false,
      mark: undefined,
    });
    void preloadTask(task, 400).then(() => {
      if (ref.current?.task === task) {
        void audio.say(repeat && task.again ? task.again : task.prompt);
      }
    });
  }, [commit]);

  /** Klaida (pilname atsakyme arba viename multiSelect/sortToBins žingsnyje). */
  const mistake = useCallback(
    (wrong?: WrongHint) => {
      const cur = ref.current;
      if (!cur || cur.phase !== 'task') {
        return;
      }
      const mistakes = cur.mistakes + 1;
      const misses = cur.misses + 1;
      commit({
        ...cur,
        mistakes,
        misses,
        hinted: cur.hinted || misses >= HINT_AFTER_MISTAKES,
        mark: wrong?.mark ?? cur.mark,
        wrongTick: cur.wrongTick + 1,
      });
      audio.sfx('wrong');
      // 2-a klaida: pagalba — užduotis perskaitoma dar kartą, renderis paryškina teisingą
      // užuomina pagal klaidą (`Task.wrongHints`) — vietoj sakinio kartojimo
      void audio.sayAll([
        say(TRY_AGAIN),
        wrong
          ? wrong.say
          : misses === HINT_AFTER_MISTAKES
            ? // „Kas dingo?“ — atidengus klausimas jau kitas („Įsimink…“ nebetinka)
              cur.task.interaction.kind === 'memory'
              ? cur.task.interaction.ask
              : cur.task.prompt
            : undefined,
      ]);
    },
    [commit],
  );

  /** Pilnas atsakymas (choice / dragToSlot / užbaigtas multiSelect ar sortToBins). */
  const answer = useCallback(
    (a: Answer): boolean => {
      const cur = ref.current;
      if (!cur || cur.phase !== 'task') {
        return false;
      }
      if (!checkAnswer(cur.task, a).correct) {
        mistake(a.kind === 'choice' ? cur.task.wrongHints?.[a.optionId] : undefined);

        return false;
      }
      const firstTry = cur.mistakes === 0;
      actions.recordAttempt(cur.task.skillId, firstTry, cur.task.generatorId, cur.hinted);
      const next: SessionState = {
        ...cur,
        phase: 'correct',
        stars: cur.stars + (firstTry ? 1 : 0),
        results: [...cur.results, { skillId: cur.task.skillId, firstTry }],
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
      const praise = audio.sayAll([say(PRAISE), next.task.explain]);
      // tėvų nustatymas: automatiškai po N s (bet ne anksčiau, nei balsas baigia) arba laukiam ▶
      const { advance } = getAppState().settings;
      if (advance !== 'button') {
        void Promise.race([Promise.all([praise, wait(advance * 1000)]), wait(CORRECT_MAX_MS)]).then(
          proceed,
        );
      }

      return true;
    },
    [commit, mistake, goNext],
  );

  /** Vienas multiSelect / sortToBins žingsnis: klaidingas skaičiuojamas kaip klaida. */
  const step = useCallback(
    (correct: boolean, wrong?: WrongHint) => {
      if (!correct) {
        mistake(wrong);

        return;
      }
      // teisingas žingsnis — pagalba dingsta, kol vėl prisikaups klaidų
      const cur = ref.current;
      if (cur && cur.phase === 'task' && cur.misses > 0) {
        commit({ ...cur, misses: 0 });
      }
    },
    [mistake, commit],
  );

  return {
    state,
    hint: (state?.misses ?? 0) >= HINT_AFTER_MISTAKES,
    mark: state?.phase === 'task' ? state.mark : undefined,
    help: (state?.mistakes ?? 0) >= HELP_AFTER_MISTAKES,
    answer,
    step,
    /** „teisingai“ būsenoje — pereinam iškart (paspaudus ekraną arba ▶) */
    skip: useCallback(() => skipCorrect.current?.(), []),
    restart: start,
  };
}
