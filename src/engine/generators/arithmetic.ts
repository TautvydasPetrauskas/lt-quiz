import { SPRITE_IDS, SUBTRACT_FRIENDLY } from '@/content/sprites';

import { capitalize, numberToWords, numberToWordsAcc, numberToWordsGen } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { levelParams, numberOptions, range } from './helpers';

/**
 * Sudėtis ir atimtis — **skaičių laiptai**, tokie pat kaip kitų skaičių įgūdžių (founderis 2026-12-13:
 * „iki 20 — tai kitas lygis, ne atskira kortelė“):
 *  ★     iki 5, su paveikslėliais (vaikas skaičiuoja)
 *  ★★    iki 10, su paveikslėliais
 *  ★★★   iki 10, tik skaičiai; ir „kiek reikia pridėti / atimti?“
 *  ★★★★  iki 15 be perėjimo per dešimtį: 10 + 4, 12 + 3, 14 − 2, 15 − 5
 *  ★★★★★ iki 20: pusė be perėjimo (13 + 4, 17 − 4), pusė per dešimtį (8 + 5, 13 − 5); ir „kiek reikia…?“
 * Founderis 2026-12-14: „iki 10 gerai, o paskui staiga sunku“ → ★★★★ tik iki 15, perėjimas per dešimtį
 * maišomas su lengvesniais (anksčiau ★★★★★ — vien perėjimas).
 * Atimtyje paveikslėliai irgi tik ★–★★ (playtest 2026-11-28: su objektais per lengva).
 * Paveikslėlių arba skaičių — niekada abiejų tam pačiam kiekiui.
 */
type Kind = 'upTo5' | 'upTo10' | 'teens15' | 'to20';
type P = { kind: Kind; withSprites: boolean; options: number; hidden: ('result' | 'right')[] };

const ADD_LEVELS: Record<number, P> = {
  1: { kind: 'upTo5', withSprites: true, options: 3, hidden: ['result'] },
  2: { kind: 'upTo10', withSprites: true, options: 3, hidden: ['result'] },
  3: { kind: 'upTo10', withSprites: false, options: 4, hidden: ['result', 'result', 'right'] },
  4: { kind: 'teens15', withSprites: false, options: 4, hidden: ['result'] },
  5: { kind: 'to20', withSprites: false, options: 4, hidden: ['result', 'result', 'right'] },
};
const SUB_LEVELS: Record<number, P> = ADD_LEVELS;

/** Kiek didžiausias skaičius lygyje (variantams). */
const MAX: Record<Kind, number> = { upTo5: 5, upTo10: 10, teens15: 15, to20: 20 };
/**
 * Variantų viršutinė riba (+2 virš lygio): be jos teisingas būtų per dažnai didžiausias variantas —
 * „iki 5“ sudėtyje 543 iš 1 000 (auditas 2026-12-20, P2), „iki 15“ — beveik visada (auditas 2026-12-19).
 * Pačios užduotys lieka lygio ribose; 6–7 ir 11–12 — tik klaidingi variantai.
 */
const OPTIONS_MAX: Record<Kind, number> = { upTo5: 7, upTo10: 12, teens15: 17, to20: 20 };

type Rng = ReturnType<typeof createRng>;

/** [a, b] sudėčiai a + b pagal laiptelį. */
function addPair(kind: Kind, rng: Rng): [number, number] {
  switch (kind) {
    case 'upTo5':
    case 'upTo10': {
      const result = rng.int(2, MAX[kind]);
      const a = rng.int(1, result - 1);
      return [a, result - a];
    }
    case 'teens15': {
      // 10 + n, n + 10 arba 12 + 3 (suma ≤ 15, vienetai neperžengia 9)
      if (rng.next() < 0.35) {
        const n = rng.int(1, 5);
        return rng.next() < 0.5 ? [10, n] : [n, 10];
      }
      const a = rng.int(11, 14);
      return [a, rng.int(1, 15 - a)];
    }
    case 'to20': {
      if (rng.next() < 0.5) {
        // be perėjimo: 13 + 4, 16 + 3 (vienetai neperžengia 9)
        const a = rng.int(11, 17);
        return [a, rng.int(1, 19 - a)];
      }
      // per dešimtį: 8 + 5
      const a = rng.int(5, 9);
      const b = rng.int(11 - a, 9);
      return rng.next() < 0.5 ? [a, b] : [b, a];
    }
  }
}

/** [a, b] atimčiai a − b (rezultatas ≥ 1 — „nieko neliko“ 5-mečiams painu). */
function subPair(kind: Kind, rng: Rng): [number, number] {
  switch (kind) {
    case 'upTo5':
    case 'upTo10': {
      // pirma atsakymas (tolygiai), tada atimamasis — kitaip atsakymas 1 per dažnas ir teisingas
      // per dažnai mažiausias variantas (auditas 2026-12-20: ★ 413 iš 1 000)
      const result = rng.int(1, MAX[kind] - 1);
      const b = rng.int(1, MAX[kind] - result);
      return [result + b, b];
    }
    case 'teens15': {
      // 14 − 2, 15 − 5 (= 10): vienetai atimami iš vienetų
      const a = rng.int(12, 15);
      return [a, rng.int(1, a - 10)];
    }
    case 'to20': {
      if (rng.next() < 0.5) {
        // 17 − 4, 18 − 8
        const a = rng.int(13, 19);
        return [a, rng.int(1, a - 10)];
      }
      // 13 − 5: reikia „pereiti“ per dešimtį
      const a = rng.int(11, 18);
      return [a, rng.int(a - 9, 9)];
    }
  }
}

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
export const addPrompt = (hidden: 'result' | 'right', a: number, b: number) =>
  hidden === 'result'
    ? `Prie ${G(a)} pridėk ${A(b)}. Kiek bus?`
    : `Kiek reikia pridėti prie ${G(a)}, kad būtų ${W(a + b)}?`;
/** a − b = □ → „Iš aštuonių atimk tris. Kiek liks?“; a − □ = c → „Kiek reikia atimti iš aštuonių, kad liktų penki?“ */
export const subPrompt = (hidden: 'result' | 'right', a: number, b: number) =>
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
    const [left, right] = addPair(p.kind, rng);
    const result = left + right;
    const hidden = rng.pick(p.hidden);
    const answer = hidden === 'result' ? result : right;
    const item: Item | undefined = p.withSprites
      ? { kind: 'sprite', sprite: rng.pick(SPRITE_IDS) }
      : undefined;
    const { options, correctId } = numberOptions(rng, answer, p.options, 0, OPTIONS_MAX[p.kind]);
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
    const [left, right] = subPair(p.kind, rng);
    const result = left - right;
    const hidden = rng.pick(p.hidden);
    const answer = hidden === 'result' ? result : right;
    const item: Item | undefined = p.withSprites
      ? { kind: 'sprite', sprite: rng.pick(SUBTRACT_FRIENDLY) }
      : undefined;
    const { options, correctId } = numberOptions(rng, answer, p.options, 0, OPTIONS_MAX[p.kind]);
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
