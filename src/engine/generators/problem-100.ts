import { SPRITES, type SpriteId } from '@/content/sprites';

import { nounForCount } from '../lt';
import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option } from '../types';
import { levelParams } from './helpers';

const ID = 'problem-100';

/**
 * „Uždavinys“ — 1 klasė, matematika (BP 1 kl. C1: iš situacijos sudaro sudėties / atimties veiksmą; 18 dok.:
 * „iš istorijos sudaro 34 + 12“). Pirmokas uždavinį skaito pats (balsas tik paprašo perskaityti — skaičių
 * kombinacijų tūkstančiai, o skaityti ir yra užduotis). Pasirenkamas sprendimas „34 + 12 = 46“.
 * Klaidingi — tikėtinos klaidos: ne tas veiksmas (teisingai suskaičiuotas), tas pats veiksmas su klaida ±10 / ±1.
 *  L1 iki 20 · L2 dešimtys (30 + 20) · L3 dviženklis ± vienženklis / dešimtys · L4 dviženkliai be perėjimo
 *  L5 palyginimas: „o Emos – 12 daugiau“ (+), „12 mažiau“ (−), „Kiek daugiau?“ (−, nors sakoma „daugiau“)
 */
type Op = '+' | '-';
type Kind = 'add' | 'sub' | 'more' | 'less' | 'diff';
type Nums = 'small' | 'tens' | 'mixed' | 'two';
const LEVELS: Record<number, { kinds: Kind[]; nums: Nums }> = {
  1: { kinds: ['add', 'sub'], nums: 'small' },
  2: { kinds: ['add', 'sub'], nums: 'tens' },
  3: { kinds: ['add', 'sub'], nums: 'mixed' },
  4: { kinds: ['add', 'sub'], nums: 'two' },
  5: { kinds: ['more', 'less', 'diff', 'diff'], nums: 'two' },
};

const NOUNS: SpriteId[] = ['apple', 'pear', 'cookie', 'candy', 'balloon', 'ball'];
export const PROBLEM_PROMPT = 'Perskaityk uždavinį. Kuris sprendimas teisingas?';

/** a op b be perėjimo per dešimtį; a > b, kai atimtis. */
function numbers(rng: Rng, nums: Nums, op: Op): [number, number] {
  const big = (lo: number, hi: number) => rng.int(lo, hi);
  switch (nums) {
    case 'small': {
      if (op === '+') {
        const a = big(5, 15);
        return [a, big(2, 20 - a)];
      }
      const a = big(8, 20);
      return [a, big(2, a - 2)];
    }
    case 'tens': {
      if (op === '+') {
        const a = big(1, 7);
        return [a * 10, big(1, 9 - a) * 10];
      }
      const a = big(3, 9);
      return [a * 10, big(1, a - 1) * 10];
    }
    case 'mixed': {
      const t = big(2, 8);
      const o = big(1, 8);
      if (rng.next() < 0.5) {
        // dviženklis ± vienženklis
        return op === '+' ? [t * 10 + o, big(1, 9 - o)] : [t * 10 + o, big(1, o)];
      }
      // dviženklis ± dešimtys
      return op === '+' ? [t * 10 + o, big(1, 9 - t) * 10] : [t * 10 + o, big(1, t - 1) * 10];
    }
    default: {
      const t1 = op === '+' ? big(1, 7) : big(3, 9);
      const o1 = op === '+' ? big(0, 8) : big(2, 9);
      const tb = op === '+' ? big(1, 9 - t1) : big(1, t1 - 1);
      const ob = op === '+' ? big(1, 9 - o1) : big(1, o1);
      return [t1 * 10 + o1, tb * 10 + ob];
    }
  }
}

const sentences = (kind: Kind, a: number, b: number, sprite: SpriteId): string[] => {
  const n = SPRITES[sprite].noun;
  const N = (k: number) => `${k} ${nounForCount(k, n)}`;
  switch (kind) {
    case 'add':
      return [`Krepšyje buvo ${N(a)}.`, `Mama įdėjo dar ${b}.`, `Kiek ${n.genPl} dabar krepšyje?`];
    case 'sub':
      return [`Krepšyje buvo ${N(a)}.`, `Vaikai paėmė ${b}.`, `Kiek ${n.genPl} liko?`];
    case 'more':
      return [
        `Tomo dėžutėje yra ${N(a)}, o Emos – ${b} daugiau.`,
        `Kiek ${n.genPl} Emos dėžutėje?`,
      ];
    case 'less':
      return [`Tomo dėžutėje yra ${N(a)}, o Emos – ${b} mažiau.`, `Kiek ${n.genPl} Emos dėžutėje?`];
    default:
      return [
        `Tomo dėžutėje yra ${N(a)}, o Emos – ${N(b)}.`,
        `Kiek daugiau ${n.genPl} Tomo dėžutėje?`,
      ];
  }
};

const show = (a: number, op: Op, b: number, r: number) =>
  `${a} ${op === '+' ? '+' : '−'} ${b} = ${r}`;

export const problem100: Generator = {
  id: ID,
  skillId: 'problem100',
  title: 'Uždavinys',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const kind = rng.pick(p.kinds);
    const op: Op = kind === 'add' || kind === 'more' ? '+' : '-';
    const [a, b] = numbers(rng, p.nums, op);
    const sprite = rng.pick(NOUNS);
    const r = op === '+' ? a + b : a - b;
    const correct = show(a, op, b, r);
    // 1) ne tas veiksmas, teisingai suskaičiuotas: atimtis — „iš didesnio mažesnį“ (neigiamų pirmokas nežino);
    //    sudėtis per 100 netinka (už programos ribų) — tada dvi skaičiavimo klaidos
    // 2) tas pats veiksmas su klaida ±10 / ±1
    const otherOp: Op = op === '+' ? '-' : '+';
    const otherShow =
      otherOp === '-'
        ? show(Math.max(a, b), '-', Math.min(a, b), Math.abs(a - b))
        : a + b <= 99
          ? show(a, '+', b, a + b)
          : null;
    // viena ±10 ir viena ±1 klaida — abi ±1 → teisingas visada vidurinis
    const ok = (x: number) => x >= 0 && x <= 99;
    const tens = rng.shuffle([r + 10, r - 10].filter(ok));
    const ones = rng.shuffle([r + 1, r - 1].filter(ok));
    const slips = rng.shuffle([tens[0], ones[0]].filter((x) => x !== undefined));
    const wrong = [...(otherShow ? [otherShow] : []), ...slips.map((x) => show(a, op, b, x))].slice(
      0,
      2,
    );
    const all = rng.shuffle([correct, ...wrong]);
    const options: Option[] = all.map((value, i) => ({
      id: `o${i}`,
      item: { kind: 'word', value },
    }));
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(PROBLEM_PROMPT),
      variety: `${kind}${a}${op}${b}`,
      visual: { kind: 'story', sentences: sentences(kind, a, b, sprite) },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: options[all.indexOf(correct)]!.id },
    };
  },
  phrases() {
    return [PROBLEM_PROMPT];
  },
};
