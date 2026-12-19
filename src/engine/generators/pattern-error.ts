import { COLOR_IDS, SHAPE_IDS, SPRITE_IDS } from '@/content/sprites';

import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { levelParams } from './helpers';

const ID = 'pattern-error';

/**
 * „Kur suklydo?“ — iš pratybų („Vingrybės“ 44: „Agnė dėlioja figūras tam tikra tvarka. Apibrėžk langelį,
 * kur ji suklydo.“; „Ežiukas bandė pasidėti po lygiai… Kur jis klydo?“).
 * Eilė su dėsningumu ir VIENA klaida. Vaikas turi pats atrasti taisyklę ir patikrinti kiekvieną —
 * klaida kaskart kitoje vietoje, todėl triuko nėra.
 *
 * Šablonas kartojamas ≥ 3 kartus — kitaip klaida būtų dviprasmiška (2 vienodi prieš 1 kitokį).
 * Klaida ne pirmame šablono kartojime — vaikas pirmiausia turi pamatyti taisyklę.
 *  L1 AB, keičiasi spalva arba paveikslėlis; klaida — kitas to paties šablono elementas
 *  L2 AB, AAB, ABB
 *  L3 ABC, AABB; klaida gali būti ir „svetimas“ elementas
 *  L4 forma + spalva kartu; klaidoje pakeistas tik vienas požymis (forma TA PATI, spalva kita)
 *  L5 ABC, AABC, ABCD — subtili klaida (vienas požymis)
 *
 * „Both“ elementai sudaromi iš 2 formų × 2 spalvų (+ 3-ia spalva retai „svetimam“), todėl pakeitus vieną
 * požymį dažniausiai gaunamas KITAS JAU ESAMAS elementas. Anksčiau klaida L4 visada buvo vienintelis
 * kitoks elementas eilėje — užteko rasti „nepanašų“, dėsningumo nereikėjo (auditas 2026-12-19: 100 %).
 * `novel` — kiek dažniausiai klaida gali būti visai naujas elementas (testas: ≤ 40 %).
 */
type Vary = 'color' | 'shape' | 'both' | 'sprite';
const LEVELS: Record<
  number,
  {
    patterns: string[];
    vary: Vary[];
    subtle: number;
    foreign: number;
    novel: number;
    maxLen: number;
  }
> = {
  1: { patterns: ['AB'], vary: ['color', 'sprite'], subtle: 0, foreign: 0, novel: 0, maxLen: 8 },
  2: {
    patterns: ['AB', 'AAB', 'ABB'],
    vary: ['color', 'shape', 'sprite'],
    subtle: 0,
    foreign: 0,
    novel: 0,
    maxLen: 9,
  },
  3: {
    patterns: ['ABC', 'AABB', 'AAB'],
    vary: ['color', 'shape', 'sprite'],
    subtle: 0,
    foreign: 0.3,
    novel: 0,
    maxLen: 12,
  },
  4: {
    patterns: ['AB', 'ABC', 'ABB'],
    vary: ['both'],
    subtle: 1,
    foreign: 0,
    novel: 0.25,
    maxLen: 9,
  },
  5: {
    patterns: ['ABC', 'AABC', 'ABCD'],
    vary: ['both', 'sprite'],
    subtle: 0.7,
    foreign: 0.25,
    novel: 0.25,
    maxLen: 12,
  },
};

export const PROMPT = 'Kur suklydo? Paspausk tą, kuris netinka.';
export const EXPLAIN = 'Radai klaidą!';

const key = (i: Item) => JSON.stringify(i);

export const patternError: Generator = {
  id: ID,
  skillId: 'patterns',
  title: 'Kur suklydo? (klaida dėsningume)',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const pattern = rng.pick(p.patterns);
    const vary = rng.pick(p.vary);
    const symbols = [...new Set(pattern.split(''))];

    const baseShape = rng.pick(SHAPE_IDS);
    const baseColor = rng.pick(COLOR_IDS);
    const shapes = rng.sample(SHAPE_IDS, symbols.length + 1);
    const colors = rng.sample(COLOR_IDS, symbols.length + 1);
    const sprites = rng.sample(SPRITE_IDS, symbols.length + 1);
    // „both“: 2 formos × 2 spalvos — elementai dalinasi požymiais; 5-as ir toliau — su 3-ia spalva
    const combos = rng
      .shuffle(
        shapes
          .slice(0, 2)
          .flatMap((shape) => colors.slice(0, 2).map((color) => ({ shape, color }))),
      )
      .concat(shapes.slice(0, 2).map((shape) => ({ shape, color: colors[2] ?? colors[0]! })));
    const makeItem = (i: number): Item =>
      vary === 'sprite'
        ? { kind: 'sprite', sprite: sprites[i]! }
        : vary === 'both'
          ? { kind: 'shape', ...combos[i]! }
          : {
              kind: 'shape',
              shape: vary === 'color' ? baseShape : shapes[i]!,
              color: vary === 'shape' ? baseColor : colors[i]!,
            };
    const bySymbol = new Map<string, Item>(symbols.map((s, i) => [s, makeItem(i)]));

    // ≥ 3 pilni kartojimai, bet ne ilgiau maxLen (+ galima pradėti kito kartojimo pradžia)
    const reps = Math.max(3, Math.floor(p.maxLen / pattern.length));
    const len = Math.min(Math.max(p.maxLen, pattern.length * 3), pattern.length * reps);
    const full: Item[] = Array.from({ length: len }, (_, i) =>
      bySymbol.get(pattern[i % pattern.length]!)!,
    );

    // Klaidos vieta — ne pirmame kartojime
    const errorAt = rng.int(pattern.length, len - 1);
    const right = full[errorAt]!;
    let wrong: Item;
    const existing = [...bySymbol.values()].filter((it) => key(it) !== key(right));
    if (vary === 'both' && right.kind === 'shape' && rng.next() < p.subtle) {
      // subtiliai: pakeistas vienas požymis; pirmiausia — kitas eilės elementas, kuris skiriasi vienu požymiu
      const oneOff = existing.filter(
        (it) => it.kind === 'shape' && (it.shape === right.shape) !== (it.color === right.color),
      );
      if (oneOff.length > 0 && rng.next() >= p.novel) {
        wrong = rng.pick(oneOff);
      } else {
        const others = rng.next() < 0.5;
        wrong = others
          ? { ...right, color: rng.pick(COLOR_IDS.filter((c) => c !== right.color)) }
          : { ...right, shape: rng.pick(SHAPE_IDS.filter((s) => s !== right.shape)) };
      }
    } else if (rng.next() < p.foreign) {
      wrong = makeItem(symbols.length); // svetimas elementas
    } else {
      wrong = rng.pick(existing);
    }
    full[errorAt] = wrong;

    const options = full.map((item, i) => ({ id: `c${i}`, item }));
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(PROMPT),
      visual: { kind: 'none' },
      interaction: { kind: 'choice', options, layout: 'strip' },
      solution: { kind: 'choice', optionId: `c${errorAt}` },
      explain: speak(EXPLAIN),
      variety: JSON.stringify(full),
    };
  },
  phrases() {
    return [PROMPT, EXPLAIN];
  },
};
