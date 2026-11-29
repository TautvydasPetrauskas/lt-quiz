import { SPRITE_IDS, SUBTRACT_FRIENDLY } from '@/content/sprites';

import { capitalize, numberToWords, numberToWordsAcc, numberToWordsGen } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { levelParams, numberOptions, range } from './helpers';

/**
 * Sudėtis ir atimtis. Lygiai pereina nuo objektų prie skaičių:
 *  1–2: tik paveikslėliai (vaikas skaičiuoja), 3: paveikslėliai + skaičiai, 4–5: tik skaičiai.
 */
type P = {
  maxResult: number;
  withSprites: boolean;
  options: number;
  hidden: ('result' | 'right')[];
};

const ADD_LEVELS: Record<number, P> = {
  1: { maxResult: 5, withSprites: true, options: 3, hidden: ['result'] },
  2: { maxResult: 10, withSprites: true, options: 3, hidden: ['result'] },
  3: { maxResult: 10, withSprites: true, options: 4, hidden: ['result'] },
  4: { maxResult: 10, withSprites: false, options: 4, hidden: ['result', 'right'] },
  5: { maxResult: 20, withSprites: false, options: 4, hidden: ['result', 'right'] },
};

// Atimtis be paveikslėlių jau nuo L3 (playtest 2026-11-28: su objektais per lengva — tiesiog suskaičiuoja likusius).
const SUB_LEVELS: Record<number, P> = {
  1: { maxResult: 5, withSprites: true, options: 3, hidden: ['result'] },
  2: { maxResult: 10, withSprites: true, options: 3, hidden: ['result'] },
  3: { maxResult: 10, withSprites: false, options: 4, hidden: ['result'] },
  4: { maxResult: 10, withSprites: false, options: 4, hidden: ['result', 'right'] },
  5: { maxResult: 20, withSprites: false, options: 4, hidden: ['result', 'right'] },
};

const W = (n: number) => numberToWords(n);
const G = (n: number) => numberToWordsGen(n);
const A = (n: number) => numberToWordsAcc(n);
/**
 * Founderio sprendimas 2026-11-29, variantas D (docs/product/06-phrases.md, „Gramatika“):
 *  - klausime veiksmažodis vartojamas taisyklingai — liepiamoji nuosaka + galininkas:
 *    „Iš aštuonių atimk tris.“ (ne „Aštuoni atimti trys“ — veiksmažodis nėra ženklo vardas);
 *  - po teisingo — lygybė su ženklų vardais, skaičiai vardininku: „Aštuoni minus trys lygu penki!“
 *    („lygu“ žodžiu — TTS brūkšnį skaito kaip pauzę).
 */
export const addExplain = (a: number, b: number) =>
  `${capitalize(W(a))} plius ${W(b)} lygu ${W(a + b)}!`;
export const subExplain = (a: number, b: number) =>
  `${capitalize(W(a))} minus ${W(b)} lygu ${W(a - b)}!`;

/** a + b = □ → „Prie trijų pridėk penkis. Kiek bus?“; a + □ = c → „Kiek reikia pridėti prie trijų, kad būtų aštuoni?“ */
const addPrompt = (hidden: 'result' | 'right', a: number, b: number) =>
  hidden === 'result'
    ? `Prie ${G(a)} pridėk ${A(b)}. Kiek bus?`
    : `Kiek reikia pridėti prie ${G(a)}, kad būtų ${W(a + b)}?`;
/** a − b = □ → „Iš aštuonių atimk tris. Kiek liks?“; a − □ = c → „Kiek reikia atimti iš aštuonių, kad liktų penki?“ */
const subPrompt = (hidden: 'result' | 'right', a: number, b: number) =>
  hidden === 'result'
    ? `Iš ${G(a)} atimk ${A(b)}. Kiek liks?`
    : `Kiek reikia atimti iš ${G(a)}, kad liktų ${W(a - b)}?`;

export const addition: Generator = {
  id: 'addition',
  skillId: 'addition',
  title: 'Sudėtis',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(ADD_LEVELS, level, 'addition');
    const result = rng.int(2, p.maxResult);
    const left = rng.int(1, result - 1);
    const right = result - left;
    const hidden = rng.pick(p.hidden);
    const answer = hidden === 'result' ? result : right;
    const item: Item | undefined = p.withSprites
      ? { kind: 'sprite', sprite: rng.pick(SPRITE_IDS) }
      : undefined;
    const { options, correctId } = numberOptions(rng, answer, p.options, 0, p.maxResult);
    return {
      id: `addition:${seed}`,
      generatorId: 'addition',
      skillId: 'addition',
      level,
      seed,
      prompt: speak(addPrompt(hidden, left, right)),
      visual: { kind: 'equation', left, op: '+', right, result, item, hidden },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: correctId },
      explain: speak(addExplain(left, right)),
    };
  },
  phrases() {
    const out: string[] = [];
    for (const a of range(0, 20)) {
      for (const b of range(0, 20 - a)) {
        out.push(addExplain(a, b));
        // generate(): a, b ≥ 1, a + b ≤ 20
        if (a >= 1 && b >= 1) {
          out.push(addPrompt('result', a, b), addPrompt('right', a, b));
        }
      }
    }
    return out;
  },
};

export const subtraction: Generator = {
  id: 'subtraction',
  skillId: 'subtraction',
  title: 'Atimtis',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SUB_LEVELS, level, 'subtraction');
    const left = rng.int(2, p.maxResult);
    const right = rng.int(1, left - 1); // rezultatas ≥ 1 — „nieko neliko“ 5-mečiams painu
    const result = left - right;
    const hidden = rng.pick(p.hidden);
    const answer = hidden === 'result' ? result : right;
    const item: Item | undefined = p.withSprites
      ? { kind: 'sprite', sprite: rng.pick(SUBTRACT_FRIENDLY) }
      : undefined;
    const { options, correctId } = numberOptions(rng, answer, p.options, 0, p.maxResult);
    return {
      id: `subtraction:${seed}`,
      generatorId: 'subtraction',
      skillId: 'subtraction',
      level,
      seed,
      prompt: speak(subPrompt(hidden, left, right)),
      visual: {
        kind: 'equation',
        left,
        op: '-',
        right,
        result,
        item,
        hidden,
        animateRemoval: p.withSprites,
      },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: correctId },
      explain: speak(subExplain(left, right)),
    };
  },
  phrases() {
    const out: string[] = [];
    for (const a of range(0, 20)) {
      for (const b of range(0, a)) {
        out.push(subExplain(a, b));
        // generate(): a ≥ 2, 1 ≤ b < a
        if (a >= 2 && b >= 1) {
          out.push(subPrompt('result', a, b), subPrompt('right', a, b));
        }
      }
    }
    return out;
  },
};
