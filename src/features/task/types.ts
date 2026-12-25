import type { Answer, Task, WrongHint } from '@/engine/types';

/** Bendras kontraktas tarp sesijos ir užduoties renderių. UI niekada netikrina atsakymo pats. */
export type TaskViewProps = {
  task: Task;
  /** 'correct' — atsakyta teisingai, rodomas šventimas, įvestis nebepriimama */
  phase: 'task' | 'correct';
  /** po 3 klaidų — paryškinti teisingą variantą */
  hint: boolean;
  /**
   * po 2 klaidų — tarpinė pagalba (sudėtyje / atimtyje be paveikslėlių — dešimtukas, `engine/help.ts`);
   * atsakymas nerodomas, tik vaizdas suskaičiuoti
   */
  help?: boolean;
  /** užuomina pagal klaidą: paryškinti šį žodį ekrano tekste (`Task.wrongHints`) */
  mark?: string;
  /** didėja po kiekvienos klaidos (klaidingo varianto „sudrebėjimui“) */
  wrongTick: number;
  /** pilnas atsakymas → true, jei teisingas (checkAnswer sesijoje) */
  onAnswer: (answer: Answer) => boolean;
  /** multiSelect / sortToBins: vienas žingsnis (isStepCorrect) */
  onStep: (correct: boolean, wrong?: WrongHint) => void;
};
