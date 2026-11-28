import type { Answer, Task } from '@/engine/types';

/** Bendras kontraktas tarp sesijos ir užduoties renderių. UI niekada netikrina atsakymo pats. */
export type TaskViewProps = {
  task: Task;
  /** 'correct' — atsakyta teisingai, rodomas šventimas, įvestis nebepriimama */
  phase: 'task' | 'correct';
  /** po 2 klaidų — paryškinti teisingą variantą */
  hint: boolean;
  /** didėja po kiekvienos klaidos (klaidingo varianto „sudrebėjimui“) */
  wrongTick: number;
  /** pilnas atsakymas → true, jei teisingas (checkAnswer sesijoje) */
  onAnswer: (answer: Answer) => boolean;
  /** multiSelect / sortToBins: vienas žingsnis (isStepCorrect) */
  onStep: (correct: boolean) => void;
};
