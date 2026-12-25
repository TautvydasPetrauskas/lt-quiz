import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option } from '../types';
import { levelParams } from './helpers';

const ID = 'compare-100';

/**
 * „Daugiau, mažiau ar lygu?“ — 1 klasė, matematika (BP 1 kl. A1: skaičius iki 100 palygina, vartoja ženklus
 * >, <, =). Du skaičiai, tarp jų □ — vaikas įtempia ženklą. Pirmokas skaito pats: balsas skaičių nesako.
 *  L1 iki 20, skirtumas ≥ 3
 *  L2 iki 50, skirtingos dešimtys; kartais lygu
 *  L3 iki 100, tos pačios dešimtys — žiūrėk į vienetus (46 □ 43); kartais lygu
 *  L4 spąstai: sukeisti skaitmenys (38 □ 83), kaimynai per dešimtį (59 □ 61)
 *  L5 kairėje suma: „30 + 5 □ 53“, „40 + 7 □ 47“ — pirma suskaičiuok
 * Pagalba po klaidų: paryškinami skaitmenys, kuriuos lyginti (dešimtys, o jei vienodos — vienetai), L5 — suma.
 */
type Kind = 'small' | 'tens' | 'ones' | 'trap' | 'sum';
const LEVELS: Record<number, { kinds: Kind[]; equal: number }> = {
  1: { kinds: ['small'], equal: 0 },
  2: { kinds: ['tens'], equal: 0.15 },
  3: { kinds: ['ones', 'ones', 'tens'], equal: 0.2 },
  4: { kinds: ['trap', 'trap', 'ones'], equal: 0.15 },
  5: { kinds: ['sum'], equal: 0.25 },
};

export const SIGN_PROMPT = 'Įdėk ženklą: daugiau, mažiau ar lygu.';
const LOOK_TENS = 'Žiūrėk į dešimtis!';
const LOOK_ONES = 'Dešimtys vienodos – žiūrėk į vienetus!';
const EQUAL = 'Lygu!';
const SUM_FIRST = 'Pirma sudėk, tada palygink!';

const tensOf = (n: number) => Math.floor(n / 10);

/** [kairė, dešinė] be lygybės. */
function pair(rng: Rng, kind: Kind): [number, number] {
  switch (kind) {
    case 'small': {
      const a = rng.int(1, 17);
      return [a, rng.int(a + 3, 20)];
    }
    case 'tens': {
      const [t1, t2] = rng.sample([1, 2, 3, 4], 2);
      return [t1! * 10 + rng.int(0, 9), t2! * 10 + rng.int(0, 9)];
    }
    case 'ones': {
      const t = rng.int(1, 9) * 10;
      const [o1, o2] = rng.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      return [t + o1!, t + o2!];
    }
    default: {
      // spąstai: sukeisti skaitmenys (didesnis vienetų skaitmuo „atrodo“ didesnis) arba kaimynai per dešimtį
      if (rng.next() < 0.6) {
        const [d1, d2] = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
        return [d1! * 10 + d2!, d2! * 10 + d1!];
      }
      const t = rng.int(2, 9) * 10;
      return [t - rng.int(1, 3), t + rng.int(0, 3)];
    }
  }
}

export const compare100: Generator = {
  id: ID,
  skillId: 'compare100',
  title: 'Daugiau, mažiau ar lygu?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const kind = rng.pick(p.kinds);
    const equal = rng.next() < p.equal;
    let left: number;
    let right: number;
    let sum: [number, number] | undefined;
    if (kind === 'sum') {
      // 30 + 5: dešimtys + vienetai; dešinėje — tas pats (lygu), sukeisti skaitmenys arba ±1
      const [t, o] = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 2);
      left = t! * 10 + o!;
      sum = rng.next() < 0.5 ? [t! * 10, o!] : [o!, t! * 10];
      right = equal ? left : rng.pick([o! * 10 + t!, o! * 10 + t!, left + 1, left - 1]);
    } else {
      [left, right] = pair(rng, kind);
      if (rng.next() < 0.5) {
        [left, right] = [right, left];
      }
      if (equal) {
        right = left;
      }
    }
    const answer = left < right ? 'lt' : left > right ? 'gt' : 'eq';
    const options: Option[] = [
      { id: 'gt', item: { kind: 'letter', value: '>' } },
      { id: 'lt', item: { kind: 'letter', value: '<' } },
      { id: 'eq', item: { kind: 'letter', value: '=' } },
    ];
    const explain =
      kind === 'sum'
        ? SUM_FIRST
        : left === right
          ? EQUAL
          : tensOf(left) === tensOf(right)
            ? LOOK_ONES
            : LOOK_TENS;
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(SIGN_PROMPT),
      variety: `${sum ? sum.join('+') : left}?${right}`,
      visual: { kind: 'signGap', left, right, ...(sum ? { sum } : {}) },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: answer },
      explain: speak(explain),
    };
  },
  phrases() {
    return [SIGN_PROMPT, LOOK_TENS, LOOK_ONES, EQUAL, SUM_FIRST];
  },
};
