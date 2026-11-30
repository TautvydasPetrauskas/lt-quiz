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
    case 'order': {
      if (answer.kind !== 'order') {
        return { correct: false };
      }
      const ok = sol.ids.filter((id, i) => answer.ids[i] === id).length;
      return {
        correct: ok === sol.ids.length && answer.ids.length === sol.ids.length,
        partial: ok / sol.ids.length,
      };
    }
    case 'makeCount':
      return { correct: answer.kind === 'makeCount' && answer.count === sol.count };
    case 'split': {
      if (answer.kind !== 'split') {
        return { correct: false };
      }
      const keys = answer.ways.map((a) => splitKey(sol.total, a));
      const valid = keys.every((k) => k !== null) && new Set(keys).size === keys.length;
      return { correct: valid && keys.length === sol.need, partial: keys.length / sol.need };
    }
    case 'pairs': {
      if (answer.kind !== 'pairs' || task.interaction.kind !== 'pairs') {
        return { correct: false };
      }
      const ia = task.interaction;
      const used = answer.pairs.flat();
      const ok =
        new Set(used).size === used.length && answer.pairs.every(([a, b]) => pairStep(task, a, b));
      return {
        correct:
          ok &&
          answer.pairs.length === sol.pairs &&
          used.every((id) => ia.cards.some((c) => c.id === id)),
        partial: answer.pairs.length / sol.pairs,
      };
    }
    case 'pay':
      return {
        correct: answer.kind === 'pay' && answer.coins.reduce((a, b) => a + b, 0) === sol.price,
      };
    case 'path': {
      if (answer.kind !== 'path' || task.interaction.kind !== 'gridPath') {
        return { correct: false };
      }
      const g = task.interaction;
      let head = g.start;
      for (const c of answer.cells) {
        if (!isPathStepOk(task, head, c)) {
          return { correct: false };
        }
        head = c;
      }
      const unique = new Set(answer.cells).size === answer.cells.length;
      return { correct: unique && answer.cells.length > 0 && adjacent(g.cols, head, g.goal) };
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
 * multiSelect, selectCount, order (sujunk taškus, surikiuok) ir sortToBins užduotyse (vaikas sužino iškart, ne pabaigoje).
 */
export function isStepCorrect(
  task: Task,
  step: {
    itemId: string;
    binId?: string;
    /** order: kelintas paspaudimas (nuo 0) */ index?: number;
  },
): boolean {
  const sol = task.solution;
  if (sol.kind === 'order') {
    return step.index !== undefined && sol.ids[step.index] === step.itemId;
  }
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

const adjacent = (cols: number, a: number, b: number) =>
  (Math.abs(a - b) === 1 && Math.floor(a / cols) === Math.floor(b / cols)) ||
  Math.abs(a - b) === cols;

/**
 * Labirinto žingsnis: langelis gretimas dabartinei kelio galvai (ne įstrižai) ir jame — reikiamas skaičius.
 * UI naudoja kiekvienam paspaudimui; tikslas (🧺) pasiekiamas, kai galva šalia jo.
 */
export function isPathStepOk(task: Task, head: number, cell: number): boolean {
  const g = task.interaction;
  if (g.kind !== 'gridPath') {
    return false;
  }
  return adjacent(g.cols, head, cell) && g.cells[cell] === g.target;
}

/** Ar kelio galva jau šalia tikslo (labirintas baigtas). */
export function isPathDone(task: Task, head: number): boolean {
  const g = task.interaction;
  return g.kind === 'gridPath' && head !== g.start && adjacent(g.cols, head, g.goal);
}

/** Skaidymo raktas: 3 + 4 ir 4 + 3 — tas pats (mažesnioji dalis); netinkamas (0 arba visos) — null. */
const splitKey = (total: number, a: number): number | null =>
  a >= 1 && a <= total - 1 ? Math.min(a, total - a) : null;

/**
 * „Rask visus būdus“ žingsnis: ar `a` (antros spalvos kaladėlių) yra naujas būdas, jau rastas, ar netinkamas.
 * UI naudoja kiekvienam ✓ paspaudimui (atsakymo pats netikrina).
 */
export function splitStep(task: Task, found: number[], a: number): 'new' | 'repeat' | 'invalid' {
  const sol = task.solution;
  if (sol.kind !== 'split') {
    return 'invalid';
  }
  const key = splitKey(sol.total, a);
  if (key === null) {
    return 'invalid';
  }
  return found.some((f) => splitKey(sol.total, f) === key) ? 'repeat' : 'new';
}

/** „Rask poras“ žingsnis: ar dvi skirtingos kortelės kartu sudaro `target`. */
export function pairStep(task: Task, a: string, b: string): boolean {
  const ia = task.interaction;
  if (ia.kind !== 'pairs' || a === b) {
    return false;
  }
  const va = ia.cards.find((c) => c.id === a)?.value;
  const vb = ia.cards.find((c) => c.id === b)?.value;
  return va !== undefined && vb !== undefined && va + vb === ia.target;
}
