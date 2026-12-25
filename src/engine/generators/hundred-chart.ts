import { capitalize, numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Visual } from '../types';
import { levelParams } from './helpers';

const ID = 'hundred-chart';

/**
 * „Skaičių lentelė“ — 1 klasė (founderis 2026-12-25: „pirmai klasei užduotys pagal programą“; 18 dok.: „Šimtalentėje
 * nuo 38 randa 39 ir 48. Paaiškina, kodėl žemyn prisideda 10.“; BP 1 kl. 1.1 — skaičiai iki 100).
 * Rodoma šimtalentės DALIS (visa 10 × 10 telefone būtų per smulki), vienas langelis „?“ — vaikas parenka skaičių.
 * Klaidingi variantai — tipinės klaidos: ±1 (supainiojo kryptį), ±10 (eilutė), ±9 / ±11 (įstrižai).
 *  L1 juostelė iš 5 langelių (1–30), kaimynai kairėje ir dešinėje — „po 23 eina 24“
 *  L2 kryžius 3 × 3 (iki 50): kairėje, dešinėje, viršuje, apačioje
 *  L3 matosi tik VIENAS kaimynas — viršuje / apačioje (±10) arba šone (±1), iki 100; paaiškinimas — taisyklė
 *  L4 matosi tik įstrižas kaimynas (±9 / ±11) ir dar vienas tolimesnis langelis
 *  L5 dviem žingsniais nuo vienintelio žinomo (žemyn ir į šoną: +21, −19…)
 */
type Shape = 'strip' | 'cross' | 'one' | 'diag' | 'two';
type P = { shape: Shape; maxRow: number };
const LEVELS: Record<number, P> = {
  1: { shape: 'strip', maxRow: 2 },
  2: { shape: 'cross', maxRow: 4 },
  3: { shape: 'one', maxRow: 9 },
  4: { shape: 'diag', maxRow: 9 },
  5: { shape: 'two', maxRow: 9 },
};

type HundredCell = Extract<Visual, { kind: 'hundred' }>['rows'][number][number];
const value = (r: number, c: number) => r * 10 + c + 1;

export const HUNDRED_PROMPT = 'Kuris skaičius slepiasi po klaustuku?';
/** L3 — kodėl: šimtalentės taisyklė (vienas kaimynas). */
const RULES = {
  down: 'Žemyn – dešimčia daugiau!',
  up: 'Aukštyn – dešimčia mažiau!',
  right: 'Į dešinę – vienu daugiau!',
  left: 'Į kairę – vienu mažiau!',
} as const;
type Dir = keyof typeof RULES;
/** Kur yra žinomas kaimynas → kokia taisyklė („žinomas viršuje“ → ? yra žemiau → „žemyn – daugiau“). */
const DELTA: Record<Dir, [number, number]> = {
  down: [-1, 0],
  up: [1, 0],
  right: [0, -1],
  left: [0, 1],
};
export const hundredExplain = (n: number) => `${capitalize(numberToWords(n))}!`;

export const hundredChart: Generator = {
  id: ID,
  skillId: 'hundred',
  title: 'Skaičių lentelė',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    // klausiamas langelis (r, c); langas aplink jį — 3 × 3 (juostelei 1 × 5)
    const r = p.shape === 'strip' ? rng.int(0, p.maxRow) : rng.int(1, Math.min(8, p.maxRow));
    const c = p.shape === 'strip' ? rng.int(2, 7) : rng.int(1, 8);
    const answer = value(r, c);
    let rule: Dir | undefined;
    let rows: HundredCell[][];
    const grid = (shown: [number, number][]): HundredCell[][] =>
      [-1, 0, 1].map((dr) =>
        [-1, 0, 1].map((dc) => {
          if (dr === 0 && dc === 0) {
            return '?';
          }
          return shown.some(([a, b]) => a === dr && b === dc) ? value(r + dr, c + dc) : '';
        }),
      );

    switch (p.shape) {
      case 'strip': {
        rows = [[-2, -1, 0, 1, 2].map((dc) => (dc === 0 ? '?' : value(r, c + dc)))];
        break;
      }
      case 'cross': {
        rows = grid([
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
        ]);
        break;
      }
      case 'one': {
        rule = rng.pick(['down', 'down', 'up', 'right', 'left'] as Dir[]);
        rows = grid([DELTA[rule]]);
        break;
      }
      case 'diag': {
        const [dr, dc] = rng.pick([
          [-1, -1],
          [-1, 1],
          [1, -1],
          [1, 1],
        ] as [number, number][]);
        // + vienas langelis toje pačioje eilutėje kaip žinomas (orientacijai), bet ne šalia „?“
        rows = grid([[dr, dc]]);
        rows[1 + dr]![1 - dc] = value(r + dr, c - dc);
        break;
      }
      case 'two': {
        // vienintelis žinomas — kampe; „?“ — priešingame kampe (2 žingsniai: ±10 ir ±1)
        const [dr, dc] = rng.pick([
          [-1, -1],
          [-1, 1],
          [1, -1],
          [1, 1],
        ] as [number, number][]);
        rows = grid([]);
        rows[1 + dr]![1 + dc] = value(r + dr, c + dc);
        // „?“ — ne centre, o priešingame kampe; centras tuščias
        rows[1]![1] = '';
        rows[1 - dr]![1 - dc] = '?';
        const target = value(r - dr, c - dc);
        return task(this.skillId, seed, level, rows, target, distractors(rng, target), undefined);
      }
    }
    return task(this.skillId, seed, level, rows, answer, distractors(rng, answer), rule);
  },
  phrases() {
    const out: string[] = [HUNDRED_PROMPT, ...Object.values(RULES)];
    for (let n = 1; n <= 100; n++) {
      out.push(hundredExplain(n));
    }
    return out;
  },
};

/** Tipinės klaidos; 3 klaidingi (L1 — 2). */
function distractors(rng: ReturnType<typeof createRng>, n: number): number[] {
  const near = rng.shuffle([n + 1, n - 1, n + 10, n - 10]).filter((x) => x >= 1 && x <= 100);
  const far = rng.shuffle([n + 11, n - 11, n + 9, n - 9]).filter((x) => x >= 1 && x <= 100);
  return [...near.slice(0, 2), ...near.slice(2, 3), ...far].slice(0, 3);
}

function task(
  skillId: string,
  seed: number,
  level: Level,
  rows: HundredCell[][],
  answer: number,
  wrong: number[],
  rule: Dir | undefined,
) {
  const rng = createRng(seed + 7);
  const values = rng.shuffle([answer, ...wrong.slice(0, level === 1 ? 2 : 3)]);
  const options = values.map((v, i) => ({
    id: `o${i}`,
    item: { kind: 'number' as const, value: v },
  }));
  return {
    id: `${ID}:${seed}`,
    generatorId: ID,
    skillId,
    level,
    seed,
    prompt: speak(HUNDRED_PROMPT),
    variety: `${answer}|${JSON.stringify(rows)}`,
    visual: { kind: 'hundred' as const, rows },
    interaction: { kind: 'choice' as const, options },
    solution: { kind: 'choice' as const, optionId: options[values.indexOf(answer)]!.id },
    explain: speak(rule ? RULES[rule] : hundredExplain(answer)),
  };
}
