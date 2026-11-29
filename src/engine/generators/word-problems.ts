import { SPRITES, type SpriteId } from '@/content/sprites';

import {
  countAcc,
  nounForCount,
  numberToWords,
  numberToWordsAcc,
  numberToWordsAccG,
  numberToWordsGen,
  capitalize,
} from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { addExplain, subExplain } from './arithmetic';
import { levelParams, numberOptions, range } from './helpers';

/** Daiktai, kuriuos galima „turėti“, „gauti“ ir „atiduoti draugui“ (ne gyvūnai). */
const OWNABLE: SpriteId[] = ['apple', 'pear', 'strawberry', 'ball', 'balloon', 'car'];

// ─── Uždaviniai balsu ────────────────────────────────────────────────────────

const WP_ID = 'word-problems';
/**
 * Trumpas uždavinys balsu — sudėtis / atimtis gyvenimiška kalba (ne „plius“):
 *  „Turėjai tris obuolius. Gavai dar du. Kiek dabar turi?“ · „… Atidavei draugui du. Kiek liko?“
 *  L1 sudėtis ≤ 5 su paveikslėliais · L2 + atimtis ≤ 5 · L3 ≤ 10 su paveikslėliais
 *  L4 ≤ 10 **tik klausant** (be paveikslėlių) · L5 ≤ 15 tik klausant.
 * Po teisingo — lygybė („Trys plius du lygu penki!“), kad vaikas susietų istoriją su veiksmu.
 */
const WP_LEVELS: Record<
  number,
  { max: number; ops: ('+' | '-')[]; pictures: boolean; options: number }
> = {
  1: { max: 5, ops: ['+'], pictures: true, options: 3 },
  2: { max: 5, ops: ['+', '-'], pictures: true, options: 3 },
  3: { max: 10, ops: ['+', '-'], pictures: true, options: 4 },
  4: { max: 10, ops: ['+', '-'], pictures: false, options: 4 },
  5: { max: 15, ops: ['+', '-'], pictures: false, options: 4 },
};
const WP_MAX = 15;

const story = (op: '+' | '-', a: number, b: number, id: SpriteId) => {
  const noun = SPRITES[id].noun;
  const had = `Turėjai ${countAcc(a, noun)}.`;
  return op === '+'
    ? `${had} Gavai dar ${numberToWordsAccG(b, noun.gender)}. Kiek dabar turi?`
    : `${had} Atidavei draugui ${numberToWordsAccG(b, noun.gender)}. Kiek liko?`;
};

export const wordProblems: Generator = {
  id: WP_ID,
  skillId: 'word-problems',
  title: 'Uždaviniai balsu',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(WP_LEVELS, level, WP_ID);
    const op = rng.pick(p.ops);
    const sprite = rng.pick(OWNABLE);
    let a: number;
    let b: number;
    if (op === '+') {
      const sum = rng.int(2, p.max);
      a = rng.int(1, sum - 1);
      b = sum - a;
    } else {
      a = rng.int(2, p.max);
      b = rng.int(1, a - 1);
    }
    const result = op === '+' ? a + b : a - b;
    const item: Item = { kind: 'sprite', sprite };
    const { options, correctId } = numberOptions(rng, result, p.options, 0, p.max + 2);

    return {
      id: `${WP_ID}:${seed}`,
      generatorId: WP_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(story(op, a, b, sprite)),
      visual: p.pictures
        ? {
            kind: 'equation',
            left: a,
            op,
            right: b,
            result,
            item,
            hidden: 'result',
            animateRemoval: op === '-',
          }
        : { kind: 'none' },
      interaction: p.pictures ? { kind: 'dragToSlot', options } : { kind: 'choice', options },
      solution: p.pictures
        ? { kind: 'dragToSlot', optionId: correctId }
        : { kind: 'choice', optionId: correctId },
      explain: speak(op === '+' ? addExplain(a, b) : subExplain(a, b)),
    };
  },
  phrases() {
    const out: string[] = [];
    for (const id of OWNABLE) {
      for (const a of range(1, WP_MAX)) {
        for (const b of range(1, WP_MAX - a)) {
          out.push(story('+', a, b, id));
        }
        for (const b of range(1, a - 1)) {
          out.push(story('-', a, b, id));
        }
      }
    }
    for (const a of range(1, WP_MAX)) {
      for (const b of range(1, WP_MAX - a)) {
        out.push(addExplain(a, b));
      }
      for (const b of range(1, a - 1)) {
        out.push(subExplain(a, b));
      }
    }
    return [...new Set(out)];
  },
};

// ─── Suskaičiuok ir paspausk ─────────────────────────────────────────────────

const TAP_ID = 'tap-result';
/**
 * „Prie dviejų pridėk tris. Paspausk tiek, kiek bus.“ — vaikas pats suskaičiuoja atsakymą
 * ir jį „parodo“ paspausdamas objektus (sudėtis + skaičiavimas, ta pati ✓ sąveika kaip „Paspausk N“).
 *  L1 ≤ 4 · L2 ≤ 6 · L3 ≤ 8 · L4 ≤ 10 · L5 ≤ 10 ir atimtis („… Paspausk tiek, kiek liks.“).
 */
const TAP_LEVELS: Record<number, { max: number; ops: ('+' | '-')[] }> = {
  1: { max: 4, ops: ['+'] },
  2: { max: 6, ops: ['+'] },
  3: { max: 8, ops: ['+'] },
  4: { max: 10, ops: ['+'] },
  5: { max: 10, ops: ['+', '-'] },
};
const TAP_MAX = 10;
// trumpai — telefone tekstas ir 11 objektų turi tilpti be slinkimo; objektai matosi, daiktavardžio nereikia
const tapPrompt = (op: '+' | '-', a: number, b: number) =>
  op === '+'
    ? `Prie ${numberToWordsGen(a)} pridėk ${numberToWordsAcc(b)}. Paspausk tiek, kiek bus.`
    : `Iš ${numberToWordsGen(a)} atimk ${numberToWordsAcc(b)}. Paspausk tiek, kiek liks.`;
const tapExplain = (n: number, id: SpriteId) =>
  `${capitalize(numberToWords(n, SPRITES[id].noun.gender))} ${nounForCount(n, SPRITES[id].noun)}!`;

export const tapResult: Generator = {
  id: TAP_ID,
  skillId: 'addition',
  title: 'Suskaičiuok ir paspausk',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(TAP_LEVELS, level, TAP_ID);
    const op = rng.pick(p.ops);
    const sprite = rng.pick(OWNABLE);
    let a: number;
    let b: number;
    if (op === '+') {
      const sum = rng.int(2, p.max);
      a = rng.int(1, sum - 1);
      b = sum - a;
    } else {
      a = rng.int(3, p.max);
      b = rng.int(1, a - 2);
    }
    const n = op === '+' ? a + b : a - b;
    const total = n + (n >= 8 ? 1 : rng.int(2, 3));
    const items = Array.from({ length: total }, (_, i) => ({
      id: `r${i}`,
      item: { kind: 'sprite' as const, sprite },
    }));

    return {
      id: `${TAP_ID}:${seed}`,
      generatorId: TAP_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(tapPrompt(op, a, b)),
      visual: { kind: 'scatter', items },
      interaction: { kind: 'selectCount', count: n },
      solution: { kind: 'selectCount', validIds: items.map((x) => x.id), count: n },
      explain: speak(tapExplain(n, sprite)),
    };
  },
  phrases() {
    const out: string[] = [];
    for (const a of range(1, TAP_MAX)) {
      for (const b of range(1, TAP_MAX - a)) {
        out.push(tapPrompt('+', a, b));
      }
      for (const b of range(1, a - 2)) {
        out.push(tapPrompt('-', a, b));
      }
    }
    for (const id of OWNABLE) {
      for (const n of range(1, TAP_MAX)) {
        out.push(tapExplain(n, id));
      }
    }
    return out;
  },
};
