import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';
import { hundredExplain } from './hundred-chart';

const ID = 'arith-100';

/**
 * „Sudėtis ir atimtis iki 100“ — 1 klasė (founderis 2026-12-25; 18 dok.: „Sudėties laiptai baigiasi ties 20 …
 * 34 + 12“; BP 1 kl. — veiksmai iki 100). Lygybė skaičiais, vaikas nutempia (arba paspaudžia) atsakymą į □. Strypelių ir kubelių NĖRA
 * (founderis 2026-12-18 juos išmetė: „nesąmonė“); po 2 klaidų pagalba — šimtalentės kelias (`engine/help.ts`
 * `hundredPath`): +10 žemyn, +1 į dešinę, paskutinis langelis „?“ — vaikas suskaičiuoja pats.
 * Balsas lygybės nesako (tūkstančiai garsų; pirmokas skaičius perskaito) — po atsakymo pasako skaičių.
 *  L1 dešimtys: 30 + 20, 70 − 40
 *  L2 dviženklis ± vienaženklis be perėjimo: 34 + 5, 47 − 3
 *  L3 dviženklis ± dešimtys: 34 + 20, 58 − 30
 *  L4 dviženklis ± dviženklis be perėjimo: 34 + 12, 57 − 23
 *  L5 per dešimtį su vienaženkliu: 38 + 5, 42 − 7
 * Klaidingi — tipinės klaidos: ±10 (dešimtys), ±1 (vienetai), L5 — „pamiršo dešimtį“ (38 + 5 = 33).
 */
type Kind = 'tens' | 'ones' | 'plusTens' | 'twoDigit' | 'cross';
const LEVELS: Record<number, Kind> = {
  1: 'tens',
  2: 'ones',
  3: 'plusTens',
  4: 'twoDigit',
  5: 'cross',
};

export const ARITH100_PROMPT = 'Išspręsk. Kiek bus?';

function pickPair(rng: ReturnType<typeof createRng>, kind: Kind, plus: boolean): [number, number] {
  const t = (a: number, b: number) => rng.int(a, b);
  switch (kind) {
    case 'tens': {
      const a = t(1, 8) * 10;
      return plus ? [a, t(1, (100 - a) / 10) * 10] : [a + 10, t(1, a / 10) * 10];
    }
    case 'ones': {
      const tens = t(1, 9) * 10;
      const ones = plus ? t(1, 8) : t(2, 9);
      return plus ? [tens + ones, t(1, 9 - ones)] : [tens + ones, t(1, ones - 1)];
    }
    case 'plusTens': {
      const a = t(1, 8) * 10 + t(1, 9);
      return plus
        ? [a, t(1, Math.floor((100 - a) / 10)) * 10]
        : [a + 10, t(1, Math.floor(a / 10)) * 10];
    }
    case 'twoDigit': {
      const ta = t(2, 8);
      const oa = t(1, 8);
      if (plus) {
        return [ta * 10 + oa, t(1, 9 - ta) * 10 + t(1, 9 - oa)];
      }
      return [ta * 10 + oa, t(1, ta - 1) * 10 + t(1, oa)];
    }
    case 'cross': {
      if (plus) {
        const a = t(1, 8) * 10 + t(5, 9);
        return [a, t(10 - (a % 10), 9)];
      }
      const a = t(2, 9) * 10 + t(1, 5);
      return [a, t((a % 10) + 1, 9)];
    }
  }
}

export const arith100: Generator = {
  id: ID,
  skillId: 'arith100',
  title: 'Sudėtis ir atimtis iki 100',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const kind = levelParams(LEVELS, level, ID);
    const plus = rng.next() < 0.5;
    const [a, b] = pickPair(rng, kind, plus);
    const result = plus ? a + b : a - b;
    const forgot = plus ? result - 10 : result + 10; // per dešimtį: pamiršo dešimtį
    const near = [result + 10, result - 10, result + 1, result - 1];
    const pool = kind === 'cross' ? [forgot, ...rng.shuffle(near)] : rng.shuffle(near);
    const wrong = [...new Set(pool)].filter((x) => x >= 0 && x <= 100 && x !== result).slice(0, 3);
    const values = rng.shuffle([result, ...wrong]);
    const options = values.map((v, i) => ({
      id: `o${i}`,
      item: { kind: 'number' as const, value: v },
    }));
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(ARITH100_PROMPT),
      variety: `${a}${plus ? '+' : '-'}${b}`,
      visual: {
        kind: 'equation',
        left: a,
        op: plus ? '+' : '-',
        right: b,
        result,
        hidden: 'result',
      },
      // tempiamas į □ (kaip „Sudėtis ir atimtis“): manipuliacija, ir □ matosi lygybėje
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: options[values.indexOf(result)]!.id },
      // 0 neįmanomas (atimtis visada palieka > 0), todėl šimtalentės frazės (1–100) tinka
      explain: speak(hundredExplain(result)),
    };
  },
  phrases() {
    const out = [ARITH100_PROMPT];
    for (let n = 1; n <= 100; n++) {
      out.push(hundredExplain(n));
    }
    return out;
  },
};
