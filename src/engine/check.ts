import type { Answer, CheckResult, Task } from './types';

/**
 * Vienintelė vieta, kur tikrinamas atsakymas. Deterministiška, be AI.
 * `partial` (0..1) — multiSelect/sort daliniam progresui UI'jui (pvz. „dar 2 liko“).
 */
export function checkAnswer(task: Task, answer: Answer): CheckResult {
  const sol = task.solution;
  switch (sol.kind) {
    case 'choice':
      return { correct: answer.kind === 'choice' && answer.optionId === sol.optionId };
    case 'dragToSlot':
      return { correct: answer.kind === 'dragToSlot' && answer.optionId === sol.optionId };
    case 'multiSelect': {
      if (answer.kind !== 'multiSelect') {
        return { correct: false };
      }
      const want = new Set(sol.ids);
      const got = new Set(answer.selectedIds);
      const hits = [...got].filter((id) => want.has(id)).length;
      const wrong = got.size - hits;
      return {
        correct: wrong === 0 && hits === want.size,
        partial: want.size ? hits / want.size : 1,
      };
    }
    case 'sortToBins': {
      if (answer.kind !== 'sortToBins') {
        return { correct: false };
      }
      const keys = Object.keys(sol.placement);
      const ok = keys.filter((k) => answer.placement[k] === sol.placement[k]).length;
      return { correct: ok === keys.length, partial: keys.length ? ok / keys.length : 1 };
    }
    case 'selectCount': {
      if (answer.kind !== 'selectCount') {
        return { correct: false };
      }
      const got = new Set(answer.selectedIds);
      const valid = [...got].filter((id) => sol.validIds.includes(id)).length;
      return {
        correct: valid === got.size && got.size === sol.count,
        partial: Math.min(valid, sol.count) / sol.count,
      };
    }
  }
}

/**
 * Ar vienas veiksmas (paspaudimas / įtempimas) teisingas — UI naudoja momentiniam grįžtamajam ryšiui
 * multiSelect, selectCount ir sortToBins užduotyse (vaikas sužino iškart, ne pabaigoje).
 */
export function isStepCorrect(task: Task, step: { itemId: string; binId?: string }): boolean {
  const sol = task.solution;
  if (sol.kind === 'multiSelect') {
    return sol.ids.includes(step.itemId);
  }
  if (sol.kind === 'selectCount') {
    return sol.validIds.includes(step.itemId);
  }
  if (sol.kind === 'sortToBins') {
    return sol.placement[step.itemId] === step.binId;
  }
  return false;
}
