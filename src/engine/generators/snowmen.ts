import { capitalize, numberToWords } from '../lt';
import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { levelParams, numberOptions } from './helpers';

/**
 * „Sniego seniai“ („Vingrybės“ 43; founderis 2026-12-20 išsirinko) — kiekvienas senis turi tris skaičius
 * (viršus, vidurys, apačia) pagal tą pačią taisyklę. Iš dviejų pavyzdžių reikia atspėti, kokio skaičiaus trūksta
 * trečiam. Taisyklė kaskart kita, o pavyzdžiai parenkami taip, kad **tiktų tik viena** taisyklė (testas).
 *
 *  L1 kas vienu daugiau (2 · 3 · 4), trūksta apačios           L2 + kas vienu mažiau, kas dviem daugiau
 *  L3 apačia = viršus + vidurys (iki 10)                        L4 tos pačios + trūksta bet kurio skaičiaus
 *  L5 + atimtis (apačia = viršus − vidurys), iki 20
 */
const ID = 'snowman-rule';
type Rule = 'up1' | 'down1' | 'up2' | 'sum' | 'diff';
type Man = [number, number, number];

const LEVELS: Record<Level, { rules: Rule[]; max: number; anyGap: boolean }> = {
  1: { rules: ['up1'], max: 9, anyGap: false },
  2: { rules: ['up1', 'down1', 'up2'], max: 10, anyGap: false },
  3: { rules: ['sum', 'up2', 'down1'], max: 10, anyGap: false },
  4: { rules: ['sum', 'up2', 'down1', 'up1'], max: 15, anyGap: true },
  5: { rules: ['sum', 'diff', 'up2', 'down1'], max: 20, anyGap: true },
};

const ALL: Rule[] = ['up1', 'down1', 'up2', 'sum', 'diff'];

/** Ar senis atitinka taisyklę. */
const fits = (r: Rule, [a, b, c]: Man) =>
  r === 'up1'
    ? b === a + 1 && c === b + 1
    : r === 'down1'
      ? b === a - 1 && c === b - 1
      : r === 'up2'
        ? b === a + 2 && c === b + 2
        : r === 'sum'
          ? c === a + b
          : c === a - b;

function make(rng: Rng, r: Rule, max: number): Man {
  switch (r) {
    case 'up1': {
      const a = rng.int(1, max - 2);
      return [a, a + 1, a + 2];
    }
    case 'down1': {
      const a = rng.int(3, max);
      return [a, a - 1, a - 2];
    }
    case 'up2': {
      const a = rng.int(1, max - 4);
      return [a, a + 2, a + 4];
    }
    case 'sum': {
      const c = rng.int(3, max);
      const a = rng.int(1, c - 1);
      return [a, c - a, c];
    }
    case 'diff': {
      const a = rng.int(3, max);
      const b = rng.int(1, a - 1);
      return [a, b, a - b];
    }
  }
}

/** Kokie skaičiai tiktų į tuščią vietą pagal kiekvieną taisyklę, kurią atitinka pavyzdžiai. */
function answersFor(examples: Man[], target: Man, gap: number): Set<number> {
  const out = new Set<number>();
  for (const r of ALL) {
    if (!examples.every((m) => fits(r, m))) {
      continue;
    }
    for (let v = 0; v <= 40; v++) {
      const t = [...target] as Man;
      t[gap] = v;
      if (fits(r, t)) {
        out.add(v);
      }
    }
  }
  return out;
}

const PROMPT = 'Kokio skaičiaus trūksta paskutiniam sniego seniui?';
const explain = (n: number) => `${capitalize(numberToWords(n))}!`;

export const snowmanRule: Generator = {
  id: ID,
  skillId: 'snowmen',
  title: 'Sniego seniai',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    for (let attempt = 0; attempt < 300; attempt++) {
      const rule = rng.pick(p.rules);
      const men = [make(rng, rule, p.max), make(rng, rule, p.max), make(rng, rule, p.max)];
      // visi seniai skirtingi — kitaip atsakymą galima nusirašyti nuo pavyzdžio (triukas)
      if (new Set(men.map((m) => m.join())).size < 3) {
        continue;
      }
      const gap = p.anyGap ? rng.int(0, 2) : 2;
      const target = men[2]!;
      const answer = target[gap]!;
      const possible = answersFor([men[0]!, men[1]!], target, gap);
      if (possible.size !== 1 || !possible.has(answer)) {
        continue;
      }
      const shownTarget = target.map((n, i) => (i === gap ? null : n));
      const items: Item[] = [
        { kind: 'snowman', numbers: men[0]! },
        { kind: 'snowman', numbers: men[1]! },
        { kind: 'snowman', numbers: shownTarget },
      ];
      const { options, correctId } = numberOptions(rng, answer, 3, 0, Math.max(p.max, answer + 2));
      return {
        id: `${ID}:${seed}`,
        generatorId: ID,
        skillId: this.skillId,
        level,
        seed,
        prompt: speak(PROMPT),
        visual: { kind: 'sequence', items, large: true },
        interaction: { kind: 'choice', options },
        solution: { kind: 'choice', optionId: correctId },
        explain: speak(explain(answer)),
        variety: men.map((m) => m.join('/')).join(' ') + `|${gap}`,
      };
    }
    throw new Error(`${ID}: nepavyko (seed ${seed}, L${level})`);
  },
  phrases() {
    return [PROMPT, ...Array.from({ length: 23 }, (_, i) => explain(i))];
  },
};
