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
 * Vienos vėliavos turinio mažai, todėl kiekviename lygyje maišomi būdai (kad 8 iš eilės nesikartotų):
 *  find  — „Rask Lietuvos vėliavą“ tarp kitų;
 *  copy  — nuspalvink juostas kaip pavyzdyje (ta pati sąveika kaip „Kopijuok tinklelyje“);
 *  miss  — vienos juostos trūksta: „Kokios spalvos trūksta?“ (pasirink spalvą).
 *
 *  ★     rask iš 3, kitos visai kitų spalvų (Ukraina, Armėnija, Rumunija…)
 *  ★★    rask iš 4 tų pačių spalvų (Bolivija, Etiopija, Gvinėja, Malis — kai kurios stačios) · trūksta (3 spalvos)
 *  ★★★   nuspalvink (3 spalvos) · trūksta (4 spalvos) · rask iš tų pačių spalvų
 *  ★★★★  nuspalvink, paletėje + mėlyna · rask, kai visos gulsčios, tik spalvų tvarka kita · trūksta (5 spalvos)
 *  ★★★★★ nuspalvink **be pavyzdžio** (iš atminties), paletėje + oranžinė · rask pagal tvarką · trūksta (6)
 * Founderis 2026-12-21: „sunkesniame lygyje iškart sudėtingesnius“ — ★★★★–★★★★★ reikia tikrai atsiminti tvarką
 * (geltona viršuje, žalia viduryje, raudona apačioje), ne tik spalvas.
 */
const ID = 'lt-flag';
const LT: ColorId[] = ['yellow', 'green', 'red'];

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
/** ★★★★–★★★★★: visos gulsčios, tos pačios spalvos — skiriasi tik tvarka. */
const ORDER: Flag[] = [
  { stripes: ['yellow', 'red', 'green'] },
  { stripes: ['green', 'yellow', 'red'] },
  { stripes: ['green', 'red', 'yellow'] },
  { stripes: ['red', 'yellow', 'green'] },
  { stripes: ['red', 'green', 'yellow'] },
];

type Mode =
  | { kind: 'find'; from: Flag[]; options: number }
  | { kind: 'copy'; palette: ColorId[]; memory?: boolean }
  | { kind: 'miss'; palette: ColorId[] };
const LEVELS: Record<Level, Mode[]> = {
  1: [{ kind: 'find', from: OTHER, options: 3 }],
  2: [
    { kind: 'find', from: SAME_COLORS, options: 4 },
    { kind: 'miss', palette: LT },
  ],
  3: [
    { kind: 'copy', palette: LT },
    { kind: 'miss', palette: [...LT, 'blue'] },
    { kind: 'find', from: SAME_COLORS, options: 4 },
  ],
  4: [
    { kind: 'copy', palette: [...LT, 'blue'] },
    { kind: 'find', from: ORDER, options: 4 },
    { kind: 'miss', palette: [...LT, 'orange', 'blue'] },
  ],
  5: [
    // be pavyzdžio — iš atminties; oranžinė lengva supainioti su geltona (> 4 spalvų netelpa telefone)
    { kind: 'copy', palette: [...LT, 'orange'], memory: true },
    { kind: 'find', from: ORDER, options: 4 },
    { kind: 'miss', palette: ['yellow', 'green', 'red', 'blue', 'orange', 'purple'] },
  ],
};

const FIND = 'Rask Lietuvos vėliavą.';
const FIND_ORDER = 'Rask Lietuvos vėliavą. Gerai įsižiūrėk, kaip eina spalvos.';
const COPY = 'Nuspalvink Lietuvos vėliavą kaip pavyzdyje.';
const COPY_MORE = 'Nuspalvink Lietuvos vėliavą kaip pavyzdyje. Pasirink tinkamas spalvas.';
const COPY_MEMORY =
  'Nuspalvink Lietuvos vėliavą. Prisimink, kokia spalva viršuje, kokia viduryje ir kokia apačioje.';
const MISS = 'Kokios spalvos juostos trūksta Lietuvos vėliavoje?';
const EXPLAIN = 'Geltona, žalia, raudona – Lietuvos vėliava!';

const flag = (f: Flag): Item => ({ kind: 'flag', stripes: f.stripes, vertical: f.vertical });
const sig = (f: Flag) => `${f.vertical ? '|' : '='}${f.stripes.join('-')}`;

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
    variety: `find:${flags.map(sig).join(',')}`,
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
    variety: `${m.memory ? 'memory' : 'copy'}:${palette.join(',')}`,
  };
}

function miss(rng: Rng, seed: number, level: Level, m: Extract<Mode, { kind: 'miss' }>): Task {
  const gap = rng.int(0, LT.length - 1);
  const stripes = LT.map((c, i) => (i === gap ? null : c));
  const palette = rng.shuffle(m.palette);
  const options: Option[] = palette.map((c) => ({
    id: c,
    item: { kind: 'shape', shape: 'square', color: c },
  }));
  return {
    ...base(seed, level),
    prompt: speak(MISS),
    visual: { kind: 'group', item: { kind: 'flag', stripes }, count: 1, layout: 'row' },
    interaction: { kind: 'choice', options },
    solution: { kind: 'choice', optionId: LT[gap]! },
    variety: `miss:${gap}:${palette.join(',')}`,
  };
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
    }
  },
  phrases() {
    return [FIND, FIND_ORDER, COPY, COPY_MORE, COPY_MEMORY, MISS, EXPLAIN];
  },
};

/** Testams: kurios spalvos Lietuvos vėliavoje iš viršaus. */
export const LT_FLAG = LT;
