import { SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';
import { head } from './world';

/**
 * „Klausyk ir atsakyk“ (20 dok. #12) — priešmokyklinio programa, Kalbinis A3 (klausosi, supranta, atsako į klausimus).
 * Balsas pasako trumpą istoriją ir klausimą, vaikas paspaudžia paveikslėlį. Istorijos nerodomos paveikslėliais —
 * reikia išklausyti ir atsiminti. Paminėtas, bet neteisingas daiktas visada tarp variantų (tikėtina klaida).
 *
 *  L1 1 sakinys: „Kiškis valgo obuolį. Ką valgo kiškis?“ / „Kas valgo obuolį?“
 *  L2 2 veikėjai: „Kiškis valgo obuolį. Lapė valgo kriaušę. Ką valgo lapė?“
 *  L3 tas pats, bet klausiama ir „Kas valgo kriaušę?“, 4 variantai
 *  L4 eilė: „Pirma ežys suvalgė obuolį, o paskui — bananą. Ką ežys suvalgė pirma?“
 *  L5 3 daiktai: „… pirma …, paskui …, o pabaigoje …“ — pirma / pabaigoje, 4 variantai
 *
 * Istorijų sąrašai fiksuoti (sudaromi iš fiksuoto seed'o) — kad garsų būtų ribotas skaičius.
 */
const ID = 'listen';
const WHO: SpriteId[] = [
  'hare',
  'fox',
  'bear',
  'hedgehog',
  'cat',
  'dog',
  'pig',
  'mouse',
  'squirrel',
];
const FOOD: SpriteId[] = [
  'apple',
  'pear',
  'banana',
  'strawberry',
  'bread',
  'cookie',
  'candy',
  'cupcake',
];

const nom = (s: SpriteId) => SPRITES[s].noun.nomSg;
const acc = (s: SpriteId) => SPRITES[s].noun.accSg!;
const Nom = (s: SpriteId) => capitalize(nom(s));

type Q = { ask: string; answer: SpriteId; kind: 'who' | 'food'; explain: string };
type Story = { text: string; qs: Q[]; mentioned: SpriteId[] };

const R = createRng(20261222);
const uniq = <T>(make: () => T, key: (t: T) => string, n: number): T[] => {
  const out = new Map<string, T>();
  while (out.size < n) {
    const t = make();
    out.set(key(t), t);
  }
  return [...out.values()];
};

const ONE: Story[] = uniq(
  () => [R.pick(WHO), R.pick(FOOD)] as const,
  ([a, x]) => `${a}${x}`,
  14,
).map(([a, x]) => {
  const say = `${Nom(a)} valgo ${acc(x)}.`;
  return {
    text: say,
    mentioned: [a, x],
    qs: [
      { ask: `Ką valgo ${nom(a)}?`, answer: x, kind: 'food', explain: say },
      { ask: `Kas valgo ${acc(x)}?`, answer: a, kind: 'who', explain: say },
    ],
  };
});

const TWO: Story[] = uniq(
  () => {
    const [a, b] = R.sample(WHO, 2) as [SpriteId, SpriteId];
    const [x, y] = R.sample(FOOD, 2) as [SpriteId, SpriteId];
    return [a, b, x, y] as const;
  },
  (t) => t.join(),
  10,
).map(([a, b, x, y]) => {
  const sa = `${Nom(a)} valgo ${acc(x)}.`;
  const sb = `${Nom(b)} valgo ${acc(y)}.`;
  return {
    text: `${sa} ${sb}`,
    mentioned: [a, b, x, y],
    qs: [
      { ask: `Ką valgo ${nom(b)}?`, answer: y, kind: 'food', explain: sb },
      { ask: `Ką valgo ${nom(a)}?`, answer: x, kind: 'food', explain: sa },
      { ask: `Kas valgo ${acc(y)}?`, answer: b, kind: 'who', explain: sb },
      { ask: `Kas valgo ${acc(x)}?`, answer: a, kind: 'who', explain: sa },
    ],
  };
});

const ORDER2: Story[] = uniq(
  () => {
    const a = R.pick(WHO);
    const [x, y] = R.sample(FOOD, 2) as [SpriteId, SpriteId];
    return [a, x, y] as const;
  },
  (t) => t.join(),
  10,
).map(([a, x, y]) => ({
  text: `Pirma ${nom(a)} suvalgė ${acc(x)}, o paskui — ${acc(y)}.`,
  mentioned: [x, y],
  qs: [
    { ask: `Ką ${nom(a)} suvalgė pirma?`, answer: x, kind: 'food', explain: `Pirma — ${acc(x)}.` },
    {
      ask: `Ką ${nom(a)} suvalgė paskui?`,
      answer: y,
      kind: 'food',
      explain: `Paskui — ${acc(y)}.`,
    },
  ],
}));

const ORDER3: Story[] = uniq(
  () => {
    const a = R.pick(WHO);
    const [x, y, z] = R.sample(FOOD, 3) as [SpriteId, SpriteId, SpriteId];
    return [a, x, y, z] as const;
  },
  (t) => t.join(),
  10,
).map(([a, x, y, z]) => ({
  text: `Pirma ${nom(a)} suvalgė ${acc(x)}, paskui ${acc(y)}, o pabaigoje — ${acc(z)}.`,
  mentioned: [x, y, z],
  qs: [
    { ask: `Ką ${nom(a)} suvalgė pirma?`, answer: x, kind: 'food', explain: `Pirma — ${acc(x)}.` },
    {
      ask: `Ką ${nom(a)} suvalgė pabaigoje?`,
      answer: z,
      kind: 'food',
      explain: `Pabaigoje — ${acc(z)}.`,
    },
  ],
}));

const LEVELS: Record<Level, { stories: Story[]; n: number; whoAsk: boolean }> = {
  1: { stories: ONE, n: 3, whoAsk: true },
  2: { stories: TWO, n: 3, whoAsk: false },
  3: { stories: TWO, n: 4, whoAsk: true },
  4: { stories: ORDER2, n: 3, whoAsk: false },
  5: { stories: ORDER3, n: 4, whoAsk: false },
};

export const listen: Generator = {
  id: ID,
  skillId: 'listen',
  title: 'Klausyk ir atsakyk',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const story = rng.pick(p.stories);
    const q = rng.pick(story.qs.filter((x) => p.whoAsk || x.kind === 'food'));
    const pool = q.kind === 'who' ? WHO : FOOD;
    // paminėti tos pačios rūšies — pirmi klaidingi variantai, likę — atsitiktiniai
    const mentioned = story.mentioned.filter((s) => s !== q.answer && pool.includes(s));
    const rest = rng.shuffle(pool.filter((s) => s !== q.answer && !mentioned.includes(s)));
    const ids = rng.shuffle([q.answer, ...[...mentioned, ...rest].slice(0, p.n - 1)]);
    return {
      ...head(ID, this.skillId, seed, level),
      prompt: speak(`${story.text} ${q.ask}`),
      visual: { kind: 'none' },
      interaction: {
        kind: 'choice',
        options: ids.map((id) => ({ id, item: { kind: 'sprite', sprite: id } })),
      },
      solution: { kind: 'choice', optionId: q.answer },
      explain: speak(q.explain),
      variety: `${story.text}|${q.ask}`,
    };
  },
  phrases() {
    const all = [ONE, TWO, ORDER2, ORDER3].flat();
    return [...new Set(all.flatMap((s) => s.qs.flatMap((q) => [`${s.text} ${q.ask}`, q.explain])))];
  },
};
