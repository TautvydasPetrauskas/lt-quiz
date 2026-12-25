import { type BodyPart, regionParts } from '@/content/body';
import type { ColorId } from '@/content/sprites';

import { runProgram } from './generators/robot';
import { tangramDone } from './tangram';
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
    case 'hop':
      return { correct: answer.kind === 'hop' && answer.value === sol.value };
    case 'mirror': {
      if (answer.kind !== 'mirror' || task.interaction.kind !== 'mirror') {
        return { correct: false };
      }
      const fill = mirrorFillCells(task.interaction);
      const ok = fill.filter((i) => (answer.cells[i] ?? null) === sol.cells[i]).length;
      return {
        correct: ok === fill.length && answer.cells.length === sol.cells.length,
        partial: ok / fill.length,
      };
    }
    case 'tangram':
      return { correct: answer.kind === 'tangram' && tangramDone(task, answer.placement) };
    case 'tapPart':
      return {
        correct:
          answer.kind === 'tapPart' && regionParts(answer.region).includes(sol.part as BodyPart),
      };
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
    case 'program': {
      if (answer.kind !== 'program' || task.interaction.kind !== 'program') {
        return { correct: false };
      }
      const run = runProgram(task.interaction, answer.steps);
      return {
        correct:
          answer.steps.length === task.interaction.slots &&
          run.stuck < 0 &&
          run.end === task.interaction.goal,
      };
    }
    case 'pay':
      return {
        correct: answer.kind === 'pay' && answer.coins.reduce((a, b) => a + b, 0) === sol.price,
      };
    case 'payTwice':
      return {
        correct:
          answer.kind === 'payTwice' &&
          payStep(sol.price, answer.first) === 'ok' &&
          payStep(sol.price, answer.second, answer.first) === 'ok',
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

type MirrorIa = Extract<Task['interaction'], { kind: 'mirror' }>;

/** Veidrodinis langelis per ašį. */
export function mirrorIndex(ia: MirrorIa, i: number): number {
  const r = Math.floor(i / ia.cols);
  const c = i % ia.cols;
  return ia.axis === 'vertical' ? r * ia.cols + (ia.cols - 1 - c) : (ia.rows - 1 - r) * ia.cols + c;
}

/** Ar langelis toje pusėje, kurią spalvina vaikas (ne pavyzdinėje). */
export function inMirrorFill(ia: MirrorIa, i: number): boolean {
  const first =
    ia.axis === 'vertical' ? i % ia.cols < ia.cols / 2 : Math.floor(i / ia.cols) < ia.rows / 2;
  return ia.given === 'first' ? !first : first;
}

/** Visi spalvinamos pusės langeliai. */
export const mirrorFillCells = (ia: MirrorIa): number[] =>
  Array.from({ length: ia.rows * ia.cols }, (_, i) => i).filter((i) => inMirrorFill(ia, i));

/**
 * Simetrijos žingsnis: ar langelis `cell` spalvinamoje pusėje turi būti spalvos `color` (veidrodis pavyzdžio).
 * UI naudoja kiekvienam paspaudimui — neteisingas nenusidažo (sudreba).
 */
export function mirrorStep(task: Task, cell: number, color: ColorId): boolean {
  const ia = task.interaction;
  const sol = task.solution;
  return (
    ia.kind === 'mirror' &&
    sol.kind === 'mirror' &&
    inMirrorFill(ia, cell) &&
    sol.cells[cell] === color
  );
}

/** Ar jau nuspalvinta viskas, ko reikia (tada UI atiduoda atsakymą `checkAnswer`). */
export function mirrorDone(task: Task, painted: readonly (ColorId | null)[]): boolean {
  const ia = task.interaction;
  const sol = task.solution;
  return (
    ia.kind === 'mirror' &&
    sol.kind === 'mirror' &&
    mirrorFillCells(ia).every((i) => (painted[i] ?? null) === sol.cells[i])
  );
}

/**
 * Kubeliai: kur nukris kubelis, paspaudus stulpelį `col` — žemiausias tuščias langelis (-1 — stulpelis pilnas
 * arba ne spalvinamoje pusėje).
 */
export function cubeLanding(
  ia: MirrorIa,
  painted: readonly (ColorId | null)[],
  col: number,
): number {
  for (let r = ia.rows - 1; r >= 0; r--) {
    const i = r * ia.cols + col;
    if (!inMirrorFill(ia, i)) {
      return -1;
    }
    if ((painted[i] ?? null) === null) {
      return i;
    }
  }
  return -1;
}

/**
 * „Sumokėk dviem būdais“ — vienas mokėjimas: suma lygi kainai, o antras — kitais pinigais nei pirmas
 * (tie patys pinigai kita tvarka — tas pats būdas, BP 1 kl. C2). UI ✓ paspaudus klausia čia, pats netikrina.
 */
export function payStep(
  price: number,
  coins: readonly number[],
  first?: readonly number[],
): 'ok' | 'sum' | 'same' {
  if (coins.reduce((a, b) => a + b, 0) !== price) {
    return 'sum';
  }
  const key = (c: readonly number[]) => c.toSorted((a, b) => a - b).join(',');
  return first && key(first) === key(coins) ? 'same' : 'ok';
}

/**
 * Pagalba po 3 klaidų: kuriuos pinigus verta dėti. Pirmam būdui — „didžiausi pirma“; antram — kitas būdas:
 * didžiausią pirmo būdo banknotą / monetą išskaido smulkesniais.
 */
export function payWay(
  price: number,
  money: readonly number[],
  first?: readonly number[],
): number[] {
  const greedy = (n: number, avail: readonly number[]) => {
    const out: number[] = [];
    let left = n;
    for (const m of avail.toSorted((a, b) => b - a)) {
      while (m <= left) {
        out.push(m);
        left -= m;
      }
    }
    return left === 0 ? out : undefined;
  };
  const way1 = greedy(price, money) ?? [];
  if (!first) {
    return way1;
  }
  // antras: be didžiausio pirmo būdo pinigo vertės (jei taip nesueina — be kitų iš eilės)
  for (const skip of [...new Set(first)].toSorted((a, b) => b - a)) {
    const w = greedy(
      price,
      money.filter((m) => m < skip),
    );
    if (w && payStep(price, w, first) === 'ok') {
      return w;
    }
  }
  return way1;
}
