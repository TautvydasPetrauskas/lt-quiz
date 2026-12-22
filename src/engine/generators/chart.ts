import { SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize, countNom, type NounForms, numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option } from '../types';
import { levelParams } from './helpers';
import { head } from './world';

/**
 * „Ką rinkosi iškylautojai?“ (20 dok. #10, 18 dok. pasiūlymas) — priešmokyklinio programa, Mat. B4 „renka ir
 * pateikia duomenis pagal vieną požymį“. Paveikslėlių diagrama: kiekvienas vaikas rinkosi vieną vaisių,
 * 1 balsas = 1 paveikslėlis, stulpeliai auga nuo bendros linijos.
 *
 *  L1 3 stulpeliai (1–4, visi skirtingi): „Kurį vaisių rinkosi daugiausia vaikų?“ / „mažiausiai“
 *  L2 „Kiek vaikų rinkosi kriaušę?“ (1–5), 3 skaičiai
 *  L3 4 stulpeliai (1–6): daugiausia / mažiausiai / kiek
 *  L4 „Kiek daugiau vaikų rinkosi obuolį negu braškę?“ (skirtumas 1–4)
 *  L5 „Kiek vaikų iš viso?“ (iki 12) arba skirtumas
 * Daugiausia / mažiausiai — tik kai atsakymas vienas (stulpeliai skirtingo aukščio).
 */
const ID = 'chart';
const FRUITS: SpriteId[] = ['apple', 'pear', 'banana', 'strawberry'];
const KID: NounForms = { gender: 'm', nomSg: 'vaikas', nomPl: 'vaikai', genPl: 'vaikų' };

type Ask = 'most' | 'least' | 'count' | 'diff' | 'total';
const LEVELS: Record<Level, { cols: number; max: number; asks: Ask[] }> = {
  1: { cols: 3, max: 4, asks: ['most', 'least'] },
  2: { cols: 3, max: 5, asks: ['count'] },
  3: { cols: 4, max: 6, asks: ['most', 'least', 'count'] },
  4: { cols: 3, max: 6, asks: ['diff'] },
  5: { cols: 3, max: 5, asks: ['total', 'diff'] },
};

const acc = (s: SpriteId) => SPRITES[s].noun.accSg!;
const MOST = 'Kurį vaisių rinkosi daugiausia vaikų?';
const LEAST = 'Kurį vaisių rinkosi mažiausiai vaikų?';
const TOTAL = 'Kiek vaikų iš viso?';
const countAsk = (s: SpriteId) => `Kiek vaikų rinkosi ${acc(s)}?`;
const diffAsk = (a: SpriteId, b: SpriteId) =>
  `Kiek daugiau vaikų rinkosi ${acc(a)} negu ${acc(b)}?`;
const mostSay = (s: SpriteId) => `Daugiausia vaikų rinkosi ${acc(s)}.`;
const leastSay = (s: SpriteId) => `Mažiausiai vaikų rinkosi ${acc(s)}.`;
const countSay = (s: SpriteId, n: number) => `${capitalize(acc(s))} rinkosi ${countNom(n, KID)}.`;
const diffSay = (a: number, b: number) =>
  `${capitalize(numberToWords(a))} minus ${numberToWords(b)} lygu ${numberToWords(a - b)}!`;
const totalSay = (n: number) => `Iš viso ${countNom(n, KID)}.`;

const num = (n: number): Option => ({ id: `n${n}`, item: { kind: 'number', value: n } });
/** teisingas ir tikėtinos klaidos ±1, ±2 (≥ 0) */
function numberOptions(rng: ReturnType<typeof createRng>, answer: number): Option[] {
  const near = [answer - 1, answer + 1, answer - 2, answer + 2].filter((x) => x >= 0);
  const wrong = rng
    .shuffle(near.slice(0, 2))
    .concat(rng.shuffle(near.slice(2)))
    .slice(0, 2);
  return rng.shuffle([answer, ...wrong]).map(num);
}

export const chart: Generator = {
  id: ID,
  skillId: 'chart',
  title: 'Ką rinkosi iškylautojai?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const base = head(ID, this.skillId, seed, level);
    const fruits = rng.sample(FRUITS, p.cols);
    const ask = rng.pick(p.asks);
    // daugiausia / mažiausiai ir skirtumas — skirtingi aukščiai; kitaip bet kokie 1…max
    const distinct = ask === 'most' || ask === 'least' || ask === 'diff';
    const counts = distinct
      ? rng.sample(
          Array.from({ length: p.max }, (_, i) => i + 1),
          p.cols,
        )
      : fruits.map(() => rng.int(1, p.max));
    const columns = fruits.map((s, i) => ({
      item: { kind: 'sprite' as const, sprite: s },
      count: counts[i]!,
    }));
    const fruitOptions = rng
      .shuffle([...fruits])
      .map((s) => ({ id: s, item: { kind: 'sprite' as const, sprite: s } }));
    const common = { ...base, visual: { kind: 'chart' as const, columns } };
    const shape = counts.join(',');

    if (ask === 'most' || ask === 'least') {
      const target = counts.indexOf(ask === 'most' ? Math.max(...counts) : Math.min(...counts));
      const s = fruits[target]!;
      return {
        ...common,
        prompt: speak(ask === 'most' ? MOST : LEAST),
        interaction: { kind: 'choice', options: fruitOptions },
        solution: { kind: 'choice', optionId: s },
        explain: speak(ask === 'most' ? mostSay(s) : leastSay(s)),
        variety: `${ask}|${fruits.join(',')}|${shape}`,
      };
    }
    if (ask === 'count') {
      const i = rng.int(0, fruits.length - 1);
      const s = fruits[i]!;
      const n = counts[i]!;
      return {
        ...common,
        prompt: speak(countAsk(s)),
        interaction: { kind: 'choice', options: numberOptions(rng, n) },
        solution: { kind: 'choice', optionId: `n${n}` },
        explain: speak(countSay(s, n)),
        variety: `count|${s}|${fruits.join(',')}|${shape}`,
      };
    }
    if (ask === 'total') {
      const n = counts.reduce((a, b) => a + b, 0);
      return {
        ...common,
        prompt: speak(TOTAL),
        interaction: { kind: 'choice', options: numberOptions(rng, n) },
        solution: { kind: 'choice', optionId: `n${n}` },
        explain: speak(totalSay(n)),
        variety: `total|${fruits.join(',')}|${shape}`,
      };
    }
    // skirtumas: didesnis − mažesnis
    const [i, j] = rng.sample([0, 1, 2].slice(0, fruits.length), 2) as [number, number];
    const [hi, lo] = counts[i]! > counts[j]! ? [i, j] : [j, i];
    const d = counts[hi]! - counts[lo]!;
    return {
      ...common,
      prompt: speak(diffAsk(fruits[hi]!, fruits[lo]!)),
      interaction: { kind: 'choice', options: numberOptions(rng, d) },
      solution: { kind: 'choice', optionId: `n${d}` },
      explain: speak(diffSay(counts[hi]!, counts[lo]!)),
      variety: `diff|${fruits[hi]}|${fruits[lo]}|${shape}`,
    };
  },
  phrases() {
    const out = new Set([MOST, LEAST, TOTAL]);
    for (const a of FRUITS) {
      out.add(countAsk(a));
      out.add(mostSay(a));
      out.add(leastSay(a));
      for (let n = 1; n <= 6; n++) {
        out.add(countSay(a, n));
      }
      for (const b of FRUITS) {
        if (a !== b) {
          out.add(diffAsk(a, b));
        }
      }
    }
    for (let a = 2; a <= 6; a++) {
      for (let b = 1; b < a; b++) {
        out.add(diffSay(a, b));
      }
    }
    for (let n = 3; n <= 15; n++) {
      out.add(totalSay(n));
    }
    return [...out];
  },
};
