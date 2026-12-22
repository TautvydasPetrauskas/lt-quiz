import type { ColorId } from '@/content/sprites';

import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option, Task } from '../types';
import { levelParams } from './helpers';

/**
 * „Lietuvos vėliava“ (pasaulio pažinimas; `docs/product/19-pasaulis-programa.md`). Priešmokyklinė programa:
 * „Atpažįsta Lietuvos valstybės simbolius (herbą, vėliavą, himną)“, „Kūrybiniuose darbuose vaizduoja Lietuvos
 * valstybinę vėliavą“ (A4.1). Vėliavos — SVG juostos (`Item` `flag`), paveikslėlių nereikia.
 *
 * Founderis 2026-12-22: „viena kart vėliavą randa ir? tai žino, kaip atrodo“ — ★ buvo 8× „Rask vėliavą“.
 * Todėl kiekviena užduoties rūšis turi savo `variety` (pvz. visi „rask“ — `find`), ir sesija jų nekartoja:
 * vaikas kiekvieną kartą atsako į **kitą** klausimą apie vėliavą. Rūšys:
 *  find  — rask Lietuvos vėliavą tarp kitų (sesijoje vieną kartą);
 *  miss  — vienos juostos trūksta (viršuje / viduryje / apačioje): kokios spalvos?
 *  copy  — nuspalvink kaip pavyzdyje; memory — be pavyzdžio, iš atminties;
 *  not   — kurios spalvos nėra vėliavoje? (★ vėliava matoma, toliau — iš atminties);
 *  ask   — kokia spalva viršuje / viduryje / apačioje? (iš atminties, vėliavos nerodo);
 *  rel   — kokios spalvos juosta po geltona / virš raudonos / tarp…? (iš atminties, tvarka).
 *
 *  ★     rask iš 3 visai kitų · trūksta (3 spalvos) · nuspalvink pagal pavyzdį · ko nėra (vėliava matoma)
 *  ★★    rask iš tų pačių spalvų · trūksta (+ mėlyna) · nuspalvink (+ mėlyna) · kokia spalva viršuje… · ko nėra
 *  ★★★   iš atminties: nuspalvink be pavyzdžio, kokia spalva…, po / virš / tarp · rask, kai skiriasi tik tvarka
 *  ★★★★  tas pats, daugiau spalvų paletėje · trūksta (5 spalvos)
 *  ★★★★★ viskas iš atminties, 4–5 spalvos paletėje · rask iš 5 pagal tvarką
 */
const ID = 'lt-flag';
const LT: ColorId[] = ['yellow', 'green', 'red'];
const ODD: ColorId[] = ['blue', 'orange', 'purple'];

type Flag = { stripes: ColorId[]; vertical?: boolean };
/** Visai kitų spalvų (tikros vėliavos, kurias galima nupiešti mūsų spalvomis). */
const OTHER: Flag[] = [
  { stripes: ['blue', 'yellow'] }, // Ukraina
  { stripes: ['red', 'blue', 'orange'] }, // Armėnija
  { stripes: ['blue', 'yellow', 'red'], vertical: true }, // Rumunija
  { stripes: ['green', 'yellow', 'blue'] }, // Gabonas
  { stripes: ['yellow', 'blue', 'red'] }, // Kolumbija (be 2:1:1)
];
/** Tos pačios trys spalvos, bet kitaip (kai kurios stačios). */
const SAME_COLORS: Flag[] = [
  { stripes: ['red', 'yellow', 'green'] }, // Bolivija
  { stripes: ['green', 'yellow', 'red'] }, // Etiopija (be herbo)
  { stripes: ['red', 'yellow', 'green'], vertical: true }, // Gvinėja
  { stripes: ['green', 'yellow', 'red'], vertical: true }, // Malis
  { stripes: LT, vertical: true },
];
/** ★★★+: visos gulsčios, tos pačios spalvos — skiriasi tik tvarka. */
const ORDER: Flag[] = [
  { stripes: ['yellow', 'red', 'green'] },
  { stripes: ['green', 'yellow', 'red'] },
  { stripes: ['green', 'red', 'yellow'] },
  { stripes: ['red', 'yellow', 'green'] },
  { stripes: ['red', 'green', 'yellow'] },
];

const POS = ['viršuje', 'viduryje', 'apačioje'] as const;
/** Tvarkos klausimai: [tekstas, atsakymas]. „po“ + įnagininkas, „virš/tarp“ + kilmininkas. */
const REL: [string, ColorId][] = [
  ['Kokios spalvos juosta Lietuvos vėliavoje yra po geltona?', 'green'],
  ['Kokios spalvos juosta Lietuvos vėliavoje yra po žalia?', 'red'],
  ['Kokios spalvos juosta Lietuvos vėliavoje yra virš žalios?', 'yellow'],
  ['Kokios spalvos juosta Lietuvos vėliavoje yra virš raudonos?', 'green'],
  ['Kokios spalvos juosta Lietuvos vėliavoje yra tarp geltonos ir raudonos?', 'green'],
];

type Mode =
  | { kind: 'find'; from: Flag[]; options: number }
  | { kind: 'copy'; palette: ColorId[]; memory?: boolean }
  | { kind: 'miss'; palette: ColorId[] }
  | { kind: 'not'; shown: boolean; options: number }
  | { kind: 'ask'; palette: ColorId[] }
  | { kind: 'rel'; palette: ColorId[] };
const LT_BLUE: ColorId[] = [...LT, 'blue'];
const LT_4: ColorId[] = [...LT, 'orange', 'blue'];
const ALL: ColorId[] = [...LT, ...ODD];
const LEVELS: Record<Level, Mode[]> = {
  1: [
    { kind: 'find', from: OTHER, options: 3 },
    { kind: 'miss', palette: LT },
    { kind: 'copy', palette: LT },
    { kind: 'not', shown: true, options: 3 },
  ],
  2: [
    { kind: 'find', from: SAME_COLORS, options: 4 },
    { kind: 'miss', palette: LT_BLUE },
    { kind: 'copy', palette: LT_BLUE },
    { kind: 'not', shown: false, options: 3 },
    { kind: 'ask', palette: LT },
  ],
  3: [
    { kind: 'copy', palette: LT, memory: true },
    { kind: 'ask', palette: LT_BLUE },
    { kind: 'rel', palette: LT },
    { kind: 'find', from: ORDER, options: 4 },
    { kind: 'not', shown: false, options: 4 },
  ],
  4: [
    { kind: 'copy', palette: LT_BLUE, memory: true },
    { kind: 'ask', palette: LT_4 },
    { kind: 'rel', palette: LT_BLUE },
    { kind: 'find', from: ORDER, options: 4 },
    { kind: 'miss', palette: LT_4 },
  ],
  5: [
    // oranžinė lengva supainioti su geltona (> 4 spalvų paletėje netelpa telefone)
    { kind: 'copy', palette: [...LT, 'orange'], memory: true },
    { kind: 'ask', palette: ALL },
    { kind: 'rel', palette: LT_4 },
    { kind: 'find', from: ORDER, options: 5 },
    { kind: 'miss', palette: ALL },
  ],
};

const FIND = 'Rask Lietuvos vėliavą.';
const FIND_ORDER = 'Rask Lietuvos vėliavą. Gerai įsižiūrėk, kaip eina spalvos.';
const COPY = 'Nuspalvink Lietuvos vėliavą kaip pavyzdyje.';
const COPY_MORE = 'Nuspalvink Lietuvos vėliavą kaip pavyzdyje. Pasirink tinkamas spalvas.';
const COPY_MEMORY =
  'Nuspalvink Lietuvos vėliavą. Prisimink, kokia spalva viršuje, kokia viduryje ir kokia apačioje.';
const MISS = 'Kokios spalvos juostos trūksta Lietuvos vėliavoje?';
const NOT = 'Kurios spalvos nėra Lietuvos vėliavoje?';
const ASK = POS.map((p) => `Kokia spalva yra Lietuvos vėliavos ${p}?`);
const EXPLAIN = 'Geltona, žalia, raudona – Lietuvos vėliava!';

const flag = (f: Flag): Item => ({ kind: 'flag', stripes: f.stripes, vertical: f.vertical });
const sig = (f: Flag) => `${f.vertical ? '|' : '='}${f.stripes.join('-')}`;
const swatch = (c: ColorId): Option => ({
  id: c,
  item: { kind: 'shape', shape: 'square', color: c },
});

function base(seed: number, level: Level) {
  return {
    id: `${ID}:${seed}`,
    generatorId: ID,
    skillId: 'flag',
    level,
    seed,
    explain: speak(EXPLAIN),
  };
}

/** Pasirink spalvą (kvadratėliai). Visos paletės turi visas LT spalvas, tad atsakymas visada tarp jų. */
function pickColor(
  rng: Rng,
  seed: number,
  level: Level,
  prompt: string,
  palette: ColorId[],
  answer: ColorId,
  variety: string,
  visual: Task['visual'] = { kind: 'none' },
): Task {
  return {
    ...base(seed, level),
    prompt: speak(prompt),
    visual,
    interaction: { kind: 'choice', options: rng.shuffle(palette).map(swatch) },
    solution: { kind: 'choice', optionId: answer },
    variety,
  };
}

function find(rng: Rng, seed: number, level: Level, m: Extract<Mode, { kind: 'find' }>): Task {
  const flags = rng.shuffle([{ stripes: LT }, ...rng.sample(m.from, m.options - 1)]);
  const options: Option[] = flags.map((f, i) => ({ id: `f${i}`, item: flag(f) }));
  const correct = flags.findIndex((f) => sig(f) === sig({ stripes: LT }));
  return {
    ...base(seed, level),
    prompt: speak(m.from === ORDER ? FIND_ORDER : FIND),
    visual: { kind: 'none' },
    interaction: { kind: 'choice', options },
    solution: { kind: 'choice', optionId: `f${correct}` },
    variety: 'find',
  };
}

function copy(rng: Rng, seed: number, level: Level, m: Extract<Mode, { kind: 'copy' }>): Task {
  // 3 eilutės × 2 stulpeliai: kairėje pavyzdys, dešinėje vaikas spalvina
  const cells: (ColorId | null)[] = LT.flatMap((c) => [c, null]);
  const solution: (ColorId | null)[] = LT.flatMap((c) => [c, c]);
  const palette = rng.shuffle(m.palette);
  return {
    ...base(seed, level),
    prompt: speak(m.memory ? COPY_MEMORY : m.palette.length > LT.length ? COPY_MORE : COPY),
    visual: { kind: 'none' },
    interaction: {
      kind: 'mirror',
      rows: 3,
      cols: 2,
      axis: 'vertical',
      given: 'first',
      cells,
      colors: palette,
      cubes: false,
      copy: true,
      hideModel: m.memory,
    },
    solution: { kind: 'mirror', cells: solution },
    variety: m.memory ? 'memory' : 'copy',
  };
}

function miss(rng: Rng, seed: number, level: Level, m: Extract<Mode, { kind: 'miss' }>): Task {
  const gap = rng.int(0, LT.length - 1);
  const stripes = LT.map((c, i) => (i === gap ? null : c));
  return pickColor(rng, seed, level, MISS, m.palette, LT[gap]!, `miss:${gap}`, {
    kind: 'group',
    item: { kind: 'flag', stripes },
    count: 1,
    layout: 'row',
  });
}

function not(rng: Rng, seed: number, level: Level, m: Extract<Mode, { kind: 'not' }>): Task {
  const odd = rng.pick(ODD);
  const palette = [...rng.sample(LT, m.options - 1), odd];
  const visual: Task['visual'] = m.shown
    ? { kind: 'group', item: { kind: 'flag', stripes: LT }, count: 1, layout: 'row' }
    : { kind: 'none' };
  return pickColor(rng, seed, level, NOT, palette, odd, `not:${odd}`, visual);
}

function ask(rng: Rng, seed: number, level: Level, m: Extract<Mode, { kind: 'ask' }>): Task {
  const pos = rng.int(0, POS.length - 1);
  return pickColor(rng, seed, level, ASK[pos]!, m.palette, LT[pos]!, `ask:${pos}`);
}

function rel(rng: Rng, seed: number, level: Level, m: Extract<Mode, { kind: 'rel' }>): Task {
  const i = rng.int(0, REL.length - 1);
  const [text, answer] = REL[i]!;
  return pickColor(rng, seed, level, text, m.palette, answer, `rel:${i}`);
}

export const ltFlag: Generator = {
  id: ID,
  skillId: 'flag',
  title: 'Lietuvos vėliava',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const m = rng.pick(levelParams(LEVELS, level, ID));
    switch (m.kind) {
      case 'find':
        return find(rng, seed, level, m);
      case 'copy':
        return copy(rng, seed, level, m);
      case 'miss':
        return miss(rng, seed, level, m);
      case 'not':
        return not(rng, seed, level, m);
      case 'ask':
        return ask(rng, seed, level, m);
      case 'rel':
        return rel(rng, seed, level, m);
    }
  },
  phrases() {
    return [
      FIND,
      FIND_ORDER,
      COPY,
      COPY_MORE,
      COPY_MEMORY,
      MISS,
      NOT,
      ...ASK,
      ...REL.map(([t]) => t),
      EXPLAIN,
    ];
  },
};

/** Testams: kurios spalvos Lietuvos vėliavoje iš viršaus. */
export const LT_FLAG = LT;
