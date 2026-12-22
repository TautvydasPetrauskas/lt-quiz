import { SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option, Task } from '../types';
import { levelParams } from './helpers';

/**
 * „Pasaulis“: gyvūnai ir medžiai pagal programas (`docs/product/19-pasaulis-programa.md`).
 * Founderis 2026-12-21: „5 metų vaikas tikrai žino tokius gyvūnus… sunkesniame lygyje iškart sudėtingesnius
 * ir vis daugiau“ — ★ tik įšilimas, ★★★–★★★★★ pagal 2 kl. turinį (Lietuvos miško gyvūnai, paukščiai, vabzdžiai,
 * ropliai, žuvys, kitų šalių gyvūnai, kaip žiemoja, kas iš ko išauga, medžių lapai ir vaisiai, krūmai ir žolės).
 * Paveikslėliai — `story` sprite'ai (kol Codex jų nesugeneravo — emoji).
 */

const sprite = (id: SpriteId): Item => ({ kind: 'sprite', sprite: id });
const nom = (id: SpriteId) => SPRITES[id].noun.nomSg;

/** „Kur ūdra?“ — vienas teisingas iš `n`; kiti — iš `others` (be teisingo). */
function pickTask(
  rng: Rng,
  base: Omit<Task, 'prompt' | 'visual' | 'interaction' | 'solution' | 'explain' | 'variety'>,
  prompt: string,
  target: SpriteId,
  others: SpriteId[],
  n: number,
  explain: string,
  visual: Task['visual'] = { kind: 'none' },
): Task {
  const ids = rng.shuffle([
    target,
    ...rng.sample(
      others.filter((o) => o !== target),
      n - 1,
    ),
  ]);
  const options: Option[] = ids.map((id) => ({ id, item: sprite(id) }));
  return {
    ...base,
    prompt: speak(prompt),
    visual,
    interaction: { kind: 'choice', options },
    solution: { kind: 'choice', optionId: target },
    explain: speak(explain),
    variety: `${prompt}|${ids.join(',')}`,
  };
}

/** `ask` — klausimas „pasirink vieną“ (pvz. „Kas gyvena miške?“), kad sesijoje ne vien rūšiavimas. */
/** `icon` nėra — dėžė be paveikslėlio („Nepritrauks“: kita nei magneto dėžė). */
export type Bin = { id: string; label: string; icon?: Item; pool: SpriteId[]; ask: string };

/** Rūšiavimas: kiekviena grupė gauna bent vieną; visi daiktai skirtingi. */
export function sortTask(
  rng: Rng,
  base: Omit<Task, 'prompt' | 'visual' | 'interaction' | 'solution' | 'explain' | 'variety'>,
  prompt: string,
  bins: Bin[],
  total: number,
  explain: string,
): Task {
  const used = new Set<SpriteId>();
  const take = (b: number): SpriteId => {
    const free = bins[b]!.pool.filter((s) => !used.has(s));
    const s = rng.pick(free);
    used.add(s);
    return s;
  };
  // kiekviena grupė — bent vienas; likę — tik į grupes, kuriose dar yra laisvų (mažos grupės neperpildomos)
  const count = bins.map(() => 1);
  for (let k = bins.length; k < total; k++) {
    const open = bins.map((_, i) => i).filter((i) => count[i]! < bins[i]!.pool.length);
    count[rng.pick(open)]! += 1;
  }
  const binOf = rng.shuffle(count.flatMap((c, i) => Array.from({ length: c }, () => i)));
  const items = binOf.map((b, i) => ({ id: `i${i}`, b, s: take(b) }));
  const placement: Record<string, string> = {};
  for (const it of items) {
    placement[it.id] = bins[it.b]!.id;
  }
  return {
    ...base,
    prompt: speak(prompt),
    visual: { kind: 'scatter', items: items.map((it) => ({ id: it.id, item: sprite(it.s) })) },
    interaction: {
      kind: 'sortToBins',
      bins: bins.map((b) => ({
        id: b.id,
        label: speak(b.label),
        ...(b.icon ? { item: b.icon } : {}),
      })),
    },
    solution: { kind: 'sortToBins', placement },
    explain: speak(explain),
    variety: items
      .map((it) => it.s)
      .toSorted()
      .join(','),
  };
}

export const head = (id: string, skillId: string, seed: number, level: Level) => ({
  id: `${id}:${seed}`,
  generatorId: id,
  skillId,
  level,
  seed,
});

/**
 * Founderis 2026-12-22 („daugiau įvairovės“): rūšiavimo kortelėse pusė užduočių — „pasirink vieną“ iš tų pačių
 * grupių: „Kas gyvena miške?“ — vienas iš miško, kiti iš kitų grupių. Sesija (`pickVaried`) jas maišo.
 */
function sortOrPick(
  rng: Rng,
  base: Omit<Task, 'prompt' | 'visual' | 'interaction' | 'solution' | 'explain' | 'variety'>,
  prompt: string,
  bins: Bin[],
  total: number,
  explain: string,
  n: number,
): Task {
  if (rng.next() < 0.5) {
    return sortTask(rng, base, prompt, bins, total, explain);
  }
  const bin = rng.pick(bins);
  const target = rng.pick(bin.pool);
  const others = bins.filter((b) => b !== bin).flatMap((b) => b.pool);
  const ids = rng.shuffle(sampleApart(rng, [target], others, n));
  return {
    ...base,
    prompt: speak(bin.ask),
    visual: { kind: 'none' },
    interaction: { kind: 'choice', options: ids.map((id) => ({ id, item: sprite(id) })) },
    solution: { kind: 'choice', optionId: target },
    explain: speak(pickExplain(target)),
    variety: `${bin.ask}|${ids.toSorted().join(',')}`,
  };
}
const pickExplain = (id: SpriteId) => `Taip, ${nom(id)}!`;
/** Visos „pasirink vieną“ frazės rūšiavimo grupėms. */
const binPhrases = (bins: Bin[]) => [
  ...bins.map((b) => b.ask),
  ...bins.flatMap((b) => b.pool.map(pickExplain)),
];

// ─── Gyvūnų grupės ────────────────────────────────────────────────────────────

const FARM: SpriteId[] = [
  'cow',
  'horse',
  'pig',
  'sheep',
  'goat',
  'rabbit',
  'hen',
  'rooster',
  'goose',
];
const FOREST_EASY: SpriteId[] = [
  'fox',
  'wolf',
  'hare',
  'hedgehog',
  'squirrel',
  'deer',
  'boar',
  'bear',
];
const FOREST_HARD: SpriteId[] = ['badger', 'marten', 'lynx', 'elk', 'owl', 'woodpecker', 'mole'];
/** Be ūdros ir bebro (gyvena ir miške) — kitaip „Kas gyvena miške?“ dviprasmiška. */
const WATER: SpriteId[] = ['fish', 'pike', 'perch', 'swan', 'tadpole', 'frog', 'crayfish'];
/** Kitų šalių (2 kl.: „dažnai matomus informacijos šaltiniuose kitų šalių gyvūnus“). */
const ABROAD: SpriteId[] = [
  'elephant',
  'giraffe',
  'lion',
  'monkey',
  'penguin',
  'kangaroo',
  'zebra',
  'polarbear',
  'camel',
  'crocodile',
  'tiger',
];
const COLD: SpriteId[] = ['polarbear', 'penguin', 'seal'];
/** Tigras — ne čia: gyvena ir šaltame Sibire. */
const HOT: SpriteId[] = ['camel', 'lion', 'elephant', 'crocodile', 'giraffe', 'zebra', 'monkey'];
const LITHUANIA: SpriteId[] = [
  ...FARM,
  ...FOREST_EASY,
  ...FOREST_HARD,
  'otter',
  'beaver',
  'stork',
  'swan',
  'tit',
];
/**
 * Per daug panašūs paveikslėliuose — **niekada kartu** (founderis 2026-12-22 apie kiaunę ir ūdrą: „kuo skiriasi
 * pirmas ir paskutinis?“).
 */
const NEVER_TOGETHER: [SpriteId, SpriteId][] = [['marten', 'otter']];
const clash = (a: SpriteId, b: SpriteId) =>
  NEVER_TOGETHER.some(([x, y]) => (a === x && b === y) || (a === y && b === x));

// ─── 1. „Kur …?“ — atpažink: žvėrys, paukščiai, vandens gyvūnai, vabzdžiai ────────────────
//
// Founderis 2026-12-22: „geras žaidimas, bet daugiau įvairovės… atskirai paukščiai, atskirai gyvūnai, atskirai
// vandens… išplėsti stipriai“. Kiekviena grupė — sava kortelė, 5 lygiai: ★ pažįstami → ★★★★★ panašūs kartu.

type NameLevel =
  /** „Kur ūdra?“ — vienas iš `n` */
  | { kind: 'name'; pool: SpriteId[]; n: number }
  /** ★★★★★ — rodoma panaši grupė (+ papildomi iki `n`), klausiama vieno iš jų */
  | { kind: 'alike'; groups: SpriteId[][]; n: number }
  /** „Kuris čia ne vabzdys?“ — vienas iš `odd`, kiti iš `rest` */
  | { kind: 'odd'; odd: SpriteId[]; rest: SpriteId[]; n: number; prompt: string; why: string }
  /** Rūšiuok į dvi grupes */
  | { kind: 'sort'; bins: Bin[]; total: number; prompt: string; explain: string };

const namePrompt = (id: SpriteId) => `Kur ${nom(id)}?`;
const nameExplain = (id: SpriteId) => `Čia ${nom(id)}!`;

/** `n` skirtingų iš `pool`, be `clash` porų su jau parinktais. */
function sampleApart(rng: Rng, chosen: SpriteId[], pool: SpriteId[], n: number): SpriteId[] {
  const out = [...chosen];
  for (const s of rng.shuffle(pool)) {
    if (out.length >= n) {
      break;
    }
    if (!out.includes(s) && !out.some((o) => clash(o, s))) {
      out.push(s);
    }
  }
  return out;
}

function choiceOf(
  base: ReturnType<typeof head>,
  rng: Rng,
  prompt: string,
  target: SpriteId,
  ids: SpriteId[],
  explain: string,
): Task {
  const shown = rng.shuffle(ids);
  return {
    ...base,
    prompt: speak(prompt),
    visual: { kind: 'none' },
    interaction: { kind: 'choice', options: shown.map((id) => ({ id, item: sprite(id) })) },
    solution: { kind: 'choice', optionId: target },
    explain: speak(explain),
    variety: `${prompt}|${shown.toSorted().join(',')}`,
  };
}

function nameGenerator(
  id: string,
  skillId: string,
  title: string,
  levels: Record<Level, NameLevel | NameLevel[]>,
): Generator {
  const all = Object.values(levels).flat();
  return {
    id,
    skillId,
    title,
    levels: [1, 2, 3, 4, 5],
    generate(seed, level: Level) {
      const rng = createRng(seed);
      const modes = levelParams(levels, level, id);
      const p = Array.isArray(modes) ? rng.pick(modes) : modes;
      const base = head(id, skillId, seed, level);
      switch (p.kind) {
        case 'name': {
          const target = rng.pick(p.pool);
          const ids = sampleApart(rng, [target], p.pool, p.n);
          return choiceOf(base, rng, namePrompt(target), target, ids, nameExplain(target));
        }
        case 'alike': {
          const group = rng.pick(p.groups);
          const target = rng.pick(group);
          const others = [...new Set(p.groups.flat())].filter((s) => !group.includes(s));
          const ids = sampleApart(rng, sampleApart(rng, [target], group, p.n), others, p.n);
          return choiceOf(base, rng, namePrompt(target), target, ids, nameExplain(target));
        }
        case 'odd': {
          const target = rng.pick(p.odd);
          const ids = sampleApart(rng, [target], p.rest, p.n);
          return choiceOf(
            base,
            rng,
            p.prompt,
            target,
            ids,
            `${capitalize(nom(target))} – ${p.why}`,
          );
        }
        case 'sort':
          return sortOrPick(rng, base, p.prompt, p.bins, p.total, p.explain, 4);
      }
    },
    phrases() {
      return all.flatMap((l): string[] => {
        switch (l.kind) {
          case 'name':
            return l.pool.flatMap((s) => [namePrompt(s), nameExplain(s)]);
          case 'alike':
            return l.groups.flat().flatMap((s) => [namePrompt(s), nameExplain(s)]);
          case 'odd':
            return [l.prompt, ...l.odd.map((s) => `${capitalize(nom(s))} – ${l.why}`)];
          case 'sort':
            return [l.prompt, l.explain, ...l.bins.map((b) => b.label), ...binPhrases(l.bins)];
        }
      });
    },
  };
}

// 🦊 Koks žvėris?
const MAMMAL_FARM: SpriteId[] = ['cow', 'horse', 'pig', 'sheep', 'goat', 'rabbit', 'cat', 'dog'];
const MAMMAL_HARD: SpriteId[] = [
  'badger',
  'marten',
  'lynx',
  'elk',
  'mole',
  'otter',
  'beaver',
  'bat',
  'mouse',
];
const MAMMAL_ABROAD: SpriteId[] = [
  'elephant',
  'giraffe',
  'lion',
  'tiger',
  'monkey',
  'kangaroo',
  'zebra',
  'polarbear',
  'camel',
  'hippo',
  'rhino',
  'panda',
  'koala',
];
export const animalName = nameGenerator('animal-name', 'animal-name', 'Koks žvėris?', {
  1: { kind: 'name', pool: MAMMAL_FARM, n: 3 },
  2: { kind: 'name', pool: FOREST_EASY, n: 4 },
  3: { kind: 'name', pool: MAMMAL_HARD, n: 4 },
  4: { kind: 'name', pool: MAMMAL_ABROAD, n: 4 },
  5: {
    kind: 'alike',
    n: 4,
    groups: [
      ['hare', 'rabbit', 'squirrel'],
      ['deer', 'elk', 'goat'],
      ['wolf', 'fox', 'lynx', 'dog'],
      ['otter', 'beaver', 'mole'],
      ['lion', 'tiger', 'lynx'],
      ['badger', 'hedgehog', 'mole'],
      ['hippo', 'rhino', 'elephant'],
      ['panda', 'polarbear', 'bear', 'koala'],
      ['marten', 'squirrel', 'mouse'],
    ],
  },
});

// 🐦 Koks paukštis?
const BIRD_HARD: SpriteId[] = [
  'bullfinch',
  'chaffinch',
  'lark',
  'heron',
  'crane',
  'starling',
  'cuckoo',
  'magpie',
];
const BIRD_ABROAD: SpriteId[] = [
  'penguin',
  'ostrich',
  'parrot',
  'flamingo',
  'peacock',
  'pelican',
  'eagle',
];
export const birdName = nameGenerator('bird-name', 'birds', 'Koks paukštis?', {
  1: {
    kind: 'name',
    pool: ['hen', 'rooster', 'duck', 'goose', 'swan', 'stork', 'owl', 'crow', 'woodpecker'],
    n: 3,
  },
  2: {
    kind: 'name',
    pool: [
      'swallow',
      'sparrow',
      'tit',
      'cuckoo',
      'pigeon',
      'magpie',
      'woodpecker',
      'starling',
      'stork',
      'owl',
    ],
    n: 4,
  },
  3: { kind: 'name', pool: BIRD_HARD, n: 4 },
  // kitų šalių (7) + ★★★ — kad 8 klausimai nesikartotų
  4: { kind: 'name', pool: [...BIRD_ABROAD, ...BIRD_HARD], n: 4 },
  5: {
    kind: 'alike',
    n: 4,
    groups: [
      ['stork', 'heron', 'crane', 'flamingo'],
      ['sparrow', 'tit', 'chaffinch', 'lark'],
      ['swan', 'goose', 'duck', 'pelican'],
      ['crow', 'magpie', 'starling', 'pigeon'],
      ['bullfinch', 'tit', 'chaffinch'],
      ['owl', 'eagle', 'cuckoo'],
      ['hen', 'rooster', 'peacock'],
      ['swallow', 'starling', 'sparrow'],
    ],
  },
});

// 🐟 Kas gyvena vandenyje?
const LAKE: SpriteId[] = [
  'pike',
  'perch',
  'carp',
  'catfish',
  'crayfish',
  'tadpole',
  'frog',
  'otter',
  'beaver',
];
const SEA_LIFE: SpriteId[] = [
  'whale',
  'dolphin',
  'shark',
  'octopus',
  'jellyfish',
  'starfish',
  'seahorse',
  'crab',
  'seal',
];
export const waterName = nameGenerator('water-name', 'water-animals', 'Kas gyvena vandenyje?', {
  1: {
    kind: 'name',
    pool: ['fish', 'frog', 'duck', 'swan', 'crab', 'turtle', 'beaver', 'seal'],
    n: 3,
  },
  2: { kind: 'name', pool: LAKE, n: 4 },
  3: { kind: 'name', pool: [...SEA_LIFE, 'turtle'], n: 4 },
  4: {
    kind: 'sort',
    total: 6,
    prompt: 'Kas gyvena ežere, o kas jūroje? Sudėliok.',
    explain: 'Lydeka ežere, banginis jūroje!',
    bins: [
      { id: 'lake', label: 'Ežeras.', icon: sprite('pond'), pool: LAKE, ask: 'Kas gyvena ežere?' },
      { id: 'sea', label: 'Jūra.', icon: sprite('sea'), pool: SEA_LIFE, ask: 'Kas gyvena jūroje?' },
    ],
  },
  5: {
    kind: 'alike',
    n: 4,
    groups: [
      ['pike', 'perch', 'carp', 'catfish'],
      ['whale', 'dolphin', 'shark', 'seal'],
      ['crayfish', 'crab', 'starfish'],
      ['octopus', 'jellyfish', 'starfish', 'seahorse'],
      ['frog', 'tadpole', 'turtle'],
      ['otter', 'beaver', 'seal'],
    ],
  },
});

// 🐞 Vabzdžiai ir kiti mažyliai
const BUG_HARD: SpriteId[] = [
  'stagbeetle',
  'potatobeetle',
  'tick',
  'lizard',
  'grasssnake',
  'adder',
  'mosquito',
  'dragonfly',
  'grasshopper',
];
const INSECTS: SpriteId[] = [
  'ladybug',
  'butterfly',
  'bee',
  'ant',
  'dragonfly',
  'grasshopper',
  'wasp',
  'bumblebee',
  'fly',
  'mosquito',
  'stagbeetle',
  'potatobeetle',
];
export const bugName = nameGenerator('bug-name', 'bugs', 'Vabzdžiai ir mažyliai', {
  1: {
    kind: 'name',
    pool: ['ladybug', 'butterfly', 'bee', 'ant', 'snail', 'spider', 'caterpillar', 'worm'],
    n: 3,
  },
  2: {
    kind: 'name',
    pool: [
      'dragonfly',
      'grasshopper',
      'wasp',
      'bumblebee',
      'fly',
      'mosquito',
      'snail',
      'spider',
      'caterpillar',
      'worm',
    ],
    n: 4,
  },
  3: { kind: 'name', pool: BUG_HARD, n: 4 },
  // „kuris ne vabzdys?“ (5 atsakymai) + ★★★ atpažinimas — kad 8 klausimai nesikartotų
  4: [
    { kind: 'name', pool: BUG_HARD, n: 4 },
    {
      kind: 'odd',
      n: 4,
      prompt: 'Kuris čia ne vabzdys?',
      why: 'ne vabzdys. Vabzdžiai turi šešias kojas.',
      odd: ['spider', 'snail', 'worm', 'tick', 'lizard'],
      rest: INSECTS,
    },
  ],
  5: {
    kind: 'alike',
    n: 4,
    groups: [
      ['bee', 'wasp', 'bumblebee', 'fly'],
      ['ladybug', 'potatobeetle', 'stagbeetle'],
      ['spider', 'tick', 'ant'],
      ['grasssnake', 'adder', 'lizard', 'worm'],
      ['dragonfly', 'mosquito', 'butterfly'],
      ['caterpillar', 'worm', 'snail'],
    ],
  },
});

// ─── 2. Kur gyvena? ───────────────────────────────────────────────────────────

const HOME_ID = 'animal-home';
const B = {
  farm: { id: 'farm', label: 'Ūkis.', icon: sprite('barn'), ask: 'Kas gyvena ūkyje?' },
  forest: { id: 'forest', label: 'Miškas.', icon: sprite('forest'), ask: 'Kas gyvena miške?' },
  water: { id: 'water', label: 'Vanduo.', icon: sprite('pond'), ask: 'Kas gyvena vandenyje?' },
  lt: {
    id: 'lt',
    label: 'Lietuva.',
    icon: { kind: 'flag', stripes: ['yellow', 'green', 'red'] },
    ask: 'Kas gyvena Lietuvoje?',
  },
  abroad: {
    id: 'abroad',
    label: 'Kiti kraštai.',
    icon: sprite('globe'),
    ask: 'Kas gyvena toli, kituose kraštuose?',
  },
  cold: {
    id: 'cold',
    label: 'Šalti kraštai.',
    icon: sprite('iceberg'),
    ask: 'Kas gyvena šaltuose kraštuose?',
  },
  hot: {
    id: 'hot',
    label: 'Karšti kraštai.',
    icon: sprite('desert'),
    ask: 'Kas gyvena karštuose kraštuose?',
  },
} satisfies Record<string, Omit<Bin, 'pool'>>;
const HOME_LEVELS: Record<Level, { prompt: string; bins: Bin[]; total: number }> = {
  1: {
    prompt: 'Kas gyvena ūkyje, o kas – miške? Sutempk.',
    bins: [
      { ...B.farm, pool: FARM.slice(0, 6) },
      { ...B.forest, pool: FOREST_EASY },
    ],
    total: 4,
  },
  2: {
    prompt: 'Kas gyvena ūkyje, o kas – miške? Sutempk.',
    bins: [
      { ...B.farm, pool: FARM },
      { ...B.forest, pool: [...FOREST_EASY, ...FOREST_HARD] },
    ],
    total: 6,
  },
  3: {
    prompt: 'Kas gyvena ūkyje, kas miške, o kas vandenyje? Sutempk.',
    bins: [
      // žąsis plaukioja — ne kartu su „vanduo“
      { ...B.farm, pool: FARM.filter((x) => x !== 'goose') },
      { ...B.forest, pool: [...FOREST_EASY, ...FOREST_HARD] },
      { ...B.water, pool: WATER },
    ],
    total: 6,
  },
  4: {
    prompt: 'Kas gyvena Lietuvoje, o kas – kituose kraštuose? Sutempk.',
    bins: [
      { ...B.lt, pool: LITHUANIA },
      { ...B.abroad, pool: ABROAD },
    ],
    total: 6,
  },
  5: {
    prompt: 'Kas gyvena šaltuose kraštuose, o kas – karštuose? Sutempk.',
    bins: [
      { ...B.cold, pool: COLD },
      { ...B.hot, pool: HOT },
    ],
    total: 6,
  },
};
const HOME_EXPLAIN = 'Kiekvienas savo namuose!';

export const animalHome: Generator = {
  id: HOME_ID,
  skillId: 'animal-home',
  title: 'Kur gyvena?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(HOME_LEVELS, level, HOME_ID);
    return sortOrPick(
      rng,
      head(HOME_ID, this.skillId, seed, level),
      p.prompt,
      p.bins,
      p.total,
      HOME_EXPLAIN,
      level === 1 ? 3 : 4,
    );
  },
  phrases() {
    return [
      ...new Set(
        Object.values(HOME_LEVELS).flatMap((l) => [
          l.prompt,
          ...l.bins.map((b) => b.label),
          ...binPhrases(l.bins),
        ]),
      ),
      HOME_EXPLAIN,
    ];
  },
};

// ─── 3. Kaip žiemoja? ─────────────────────────────────────────────────────────

const WINTER_ID = 'animal-winter';
/** Žiemą miega (žiemos miegas, sustingsta): PU „kaip žiemoja gyvūnai“. */
const SLEEP = [
  'bear',
  'hedgehog',
  'frog',
  'badger',
  'bat',
  'lizard',
  'grasssnake',
  'adder',
] as const;
/** Išskrenda į šiltus kraštus: PU „kodėl kai kurie paukščiai migruoja“. */
const FLY = ['stork', 'swallow', 'cuckoo', 'starling'] as const;
/** Lieka ir ieško maisto (1 kl.: „kaip jiems padėti išgyventi šaltą žiemą (lesyklėlė)“). */
const STAY = [
  'squirrel',
  'hare',
  'tit',
  'fox',
  'sparrow',
  'crow',
  'woodpecker',
  'deer',
  'elk',
  'boar',
  'wolf',
  'owl',
  'lynx',
  'beaver',
  'marten',
  'otter',
] as const;
const W = {
  sleep: { id: 'sleep', label: 'Žiemą miega.', icon: sprite('den'), ask: 'Kas žiemą miega?' },
  fly: {
    id: 'fly',
    label: 'Išskrenda į šiltus kraštus.',
    icon: sprite('flock'),
    ask: 'Kas rudenį išskrenda į šiltus kraštus?',
  },
  stay: {
    id: 'stay',
    label: 'Lieka čia ir ieško maisto.',
    icon: sprite('feeder'),
    ask: 'Kas žiemą lieka čia ir ieško maisto?',
  },
};
const WINTER_LEVELS: Record<Level, { n: [number, number, number]; total: number; three: boolean }> =
  {
    // kiek iš kiekvieno sąrašo pradžios (lengviausi pirmi)
    1: { n: [4, 3, 0], total: 4, three: false },
    2: { n: [3, 2, 4], total: 6, three: true },
    3: { n: [5, 4, 10], total: 6, three: true },
    4: { n: [7, 4, 14], total: 7, three: true },
    5: { n: [8, 4, 16], total: 8, three: true },
  };
const WINTER_2 = 'Kas žiemą miega, o kas išskrenda į šiltus kraštus? Sutempk.';
const WINTER_3 = 'Kaip žiemoja? Kas miega, kas išskrenda, o kas lieka čia? Sutempk.';
const WINTER_EXPLAIN = 'Taip jie žiemoja!';

export const animalWinter: Generator = {
  id: WINTER_ID,
  skillId: 'animal-winter',
  title: 'Kaip žiemoja?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(WINTER_LEVELS, level, WINTER_ID);
    const bins: Bin[] = [
      { ...W.sleep, pool: SLEEP.slice(0, p.n[0]) },
      { ...W.fly, pool: FLY.slice(0, p.n[1]) },
      ...(p.three ? [{ ...W.stay, pool: STAY.slice(0, p.n[2]) as SpriteId[] }] : []),
    ];
    return sortOrPick(
      rng,
      head(WINTER_ID, this.skillId, seed, level),
      p.three ? WINTER_3 : WINTER_2,
      bins,
      p.total,
      WINTER_EXPLAIN,
      level === 1 ? 3 : 4,
    );
  },
  phrases() {
    const all: Bin[] = [
      { ...W.sleep, pool: [...SLEEP] },
      { ...W.fly, pool: [...FLY] },
      { ...W.stay, pool: [...STAY] },
    ];
    return [
      WINTER_2,
      WINTER_3,
      W.sleep.label,
      W.fly.label,
      W.stay.label,
      WINTER_EXPLAIN,
      ...binPhrases(all),
    ];
  },
};

// ─── 4. Kieno vaikas? Kas iš ko išauga? ───────────────────────────────────────

const BABY_ID = 'animal-baby';
/** Mama (kilmininkas — „Kur karvės vaikas?“) → jauniklis. */
type Pair = { mom: SpriteId; gen: string; baby: SpriteId };
const P = (mom: SpriteId, gen: string, baby: SpriteId): Pair => ({ mom, gen, baby });
const FARM_PAIRS = [
  P('hen', 'vištos', 'chick'),
  P('cow', 'karvės', 'calf'),
  P('pig', 'kiaulės', 'piglet'),
  P('sheep', 'avies', 'lamb'),
];
const HOME_PAIRS = [
  P('horse', 'arklio', 'foal'),
  P('goat', 'ožkos', 'kid'),
  P('dog', 'šuns', 'puppy'),
  P('cat', 'katės', 'kitten'),
  P('duck', 'anties', 'duckling'),
];
const WILD_PAIRS = [
  P('fox', 'lapės', 'foxcub'),
  P('wolf', 'vilko', 'wolfcub'),
  P('bear', 'meškos', 'bearcub'),
  P('hare', 'kiškio', 'leveret'),
  P('boar', 'šerno', 'boarlet'),
];
const HARD_PAIRS = [P('deer', 'stirnos', 'fawn'), P('goose', 'žąsies', 'gosling')];
/** ★★★★★: kas iš ko išauga (PU augalo gyvenimo ciklas; 1 kl. „dygimas, augimas…“). */
type Grow = { from: SpriteId; gen: string; to: SpriteId; others: SpriteId[] };
const GROW: Grow[] = [
  { from: 'tadpole', gen: 'buožgalvio', to: 'frog', others: ['fish', 'lizard', 'perch'] },
  {
    from: 'caterpillar',
    gen: 'vikšro',
    to: 'butterfly',
    others: ['bee', 'dragonfly', 'grasshopper'],
  },
  { from: 'acorn', gen: 'gilės', to: 'oak', others: ['maple', 'birch', 'spruce'] },
  { from: 'cone', gen: 'eglės kankorėžio', to: 'spruce', others: ['pine', 'birch', 'oak'] },
  { from: 'pinecone', gen: 'pušies kankorėžio', to: 'pine', others: ['spruce', 'birch', 'linden'] },
  { from: 'conker', gen: 'kaštono', to: 'chestnut', others: ['oak', 'maple', 'linden'] },
  { from: 'seed', gen: 'sėklos', to: 'sunflower', others: ['tulip', 'dandelion', 'clover'] },
];
/** Kiekviename lygyje ≥ 8 skirtingi klausimai — sesijoje tas pats „Kur vištos vaikas?“ nesikartoja (2026-12-22). */
const BABY_LEVELS: Record<Level, { pairs: Pair[]; n: number; grow: number }> = {
  1: { pairs: [...FARM_PAIRS, ...HOME_PAIRS], n: 3, grow: 0 },
  2: { pairs: [...HOME_PAIRS, ...WILD_PAIRS], n: 4, grow: 0 },
  3: { pairs: [...WILD_PAIRS, ...HARD_PAIRS], n: 4, grow: 0.3 },
  4: { pairs: [...WILD_PAIRS, ...HARD_PAIRS, ...HOME_PAIRS], n: 4, grow: 0.3 },
  5: { pairs: [...WILD_PAIRS, ...HARD_PAIRS], n: 4, grow: 0.6 },
};
const ALL_PAIRS = [...FARM_PAIRS, ...HOME_PAIRS, ...WILD_PAIRS, ...HARD_PAIRS];
const babyPrompt = (p: Pair) => `Kur ${p.gen} vaikas?`;
const babyExplain = (p: Pair) => `${capitalize(p.gen)} vaikas – ${nom(p.baby)}!`;
const growPrompt = (g: Grow) => `Kas išaugs iš ${g.gen}?`;
const growExplain = (g: Grow) => `Iš ${g.gen} išaugs ${nom(g.to)}!`;

export const animalBaby: Generator = {
  id: BABY_ID,
  skillId: 'animal-baby',
  title: 'Kieno vaikas?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(BABY_LEVELS, level, BABY_ID);
    const base = head(BABY_ID, this.skillId, seed, level);
    const single = (id: SpriteId): Task['visual'] => ({
      kind: 'group',
      item: sprite(id),
      count: 1,
      layout: 'row',
    });
    if (rng.next() < p.grow) {
      const g = rng.pick(GROW);
      return pickTask(rng, base, growPrompt(g), g.to, g.others, 3, growExplain(g), single(g.from));
    }
    const pair = rng.pick(p.pairs);
    // klaidinantys — kitų tame lygyje mamų vaikai (aukštesniuose — ir panašūs: lapiukas / vilkiukas / šuniukas)
    const others = (level >= 4 ? ALL_PAIRS : p.pairs).map((q) => q.baby);
    return pickTask(
      rng,
      base,
      babyPrompt(pair),
      pair.baby,
      others,
      p.n,
      babyExplain(pair),
      single(pair.mom),
    );
  },
  phrases() {
    return [
      ...ALL_PAIRS.flatMap((p) => [babyPrompt(p), babyExplain(p)]),
      ...GROW.flatMap((g) => [growPrompt(g), growExplain(g)]),
    ];
  },
};

// ─── 5. Koks medis? ───────────────────────────────────────────────────────────

const TREE_ID = 'tree-name';
/**
 * Klevas, ąžuolas, liepa kaip visi medžiai paveikslėliuose beveik vienodi (lapas peržiūrėtas 2026-12-21) —
 * ★–★★ tik aiškiai skirtingi, o tie trys — tik pagal lapą ar vaisių.
 */
const TREES_EASY: SpriteId[] = ['spruce', 'birch', 'appletree', 'chestnut', 'rowan'];
const TREES_ALL: SpriteId[] = [...TREES_EASY, 'pine', 'oak', 'maple', 'linden'];
/** Kas auga ant kurio medžio: lapas, vaisius, žiedas. */
const ON_TREE: { what: SpriteId; tree: SpriteId; hard: boolean }[] = [
  { what: 'apple', tree: 'appletree', hard: false },
  { what: 'rowanberry', tree: 'rowan', hard: false },
  { what: 'conker', tree: 'chestnut', hard: false },
  { what: 'oakleaf', tree: 'oak', hard: false },
  { what: 'mapleleaf', tree: 'maple', hard: false },
  { what: 'acorn', tree: 'oak', hard: true },
  { what: 'cone', tree: 'spruce', hard: true },
  { what: 'pinecone', tree: 'pine', hard: true },
  { what: 'mapleseed', tree: 'maple', hard: true },
  { what: 'catkin', tree: 'birch', hard: true },
  { what: 'lindenflower', tree: 'linden', hard: true },
];
const FRUIT: SpriteId[] = ['apple', 'rowanberry', 'conker'];
const TREE_BINS: Bin[] = [
  {
    id: 'tree',
    label: 'Medis.',
    icon: sprite('maple'),
    ask: 'Kuris augalas – medis?',
    pool: ['spruce', 'pine', 'birch', 'oak', 'appletree', 'rowan', 'chestnut', 'linden'],
  },
  {
    id: 'bush',
    label: 'Krūmas.',
    icon: sprite('lilac'),
    pool: ['hazel', 'birdcherry'],
    ask: 'Kuris augalas – krūmas?',
  },
  {
    id: 'grass',
    label: 'Žolė.',
    icon: sprite('tulip'),
    ask: 'Kuris augalas – žolė?',
    pool: ['dandelion', 'clover', 'hepatica', 'sunflower'],
  },
];
type TreeMode = 'name' | 'onFruit' | 'on' | 'onHard' | 'sort';
const TREE_LEVELS: Record<Level, { modes: TreeMode[]; pool: SpriteId[]; n: number }> = {
  // ★ — visi aiškiai skirtingi (6), kad sesijoje tas pats „Kur eglė?“ nesikartotų
  1: { modes: ['name', 'name', 'onFruit'], pool: [...TREES_EASY, 'pine'], n: 3 },
  2: { modes: ['name', 'name', 'onFruit'], pool: [...TREES_EASY, 'pine'], n: 4 },
  3: { modes: ['on', 'name'], pool: [...TREES_EASY, 'pine'], n: 3 },
  4: { modes: ['onHard', 'on'], pool: TREES_ALL, n: 4 },
  5: { modes: ['onHard', 'sort'], pool: TREES_ALL, n: 4 },
};
const treePrompt = (id: SpriteId) => `Kur ${nom(id)}?`;
const treeExplain = (id: SpriteId) => `Čia ${nom(id)}!`;
const ON_PROMPT = 'Ant kurio medžio tai auga?';
/** Kilmininkas atsakymui „Ant ąžuolo!“ */
const TREE_GEN: Partial<Record<SpriteId, string>> = {
  spruce: 'eglės',
  pine: 'pušies',
  birch: 'beržo',
  appletree: 'obels',
  chestnut: 'kaštono',
  rowan: 'šermukšnio',
  oak: 'ąžuolo',
  maple: 'klevo',
  linden: 'liepos',
};
const onExplain = (tree: SpriteId) => `Ant ${TREE_GEN[tree]!}!`;
const SORT_PROMPT = 'Kas medis, kas krūmas, o kas žolė? Sutempk.';
const SORT_EXPLAIN = 'Medžiai, krūmai ir žolės!';

export const treeName: Generator = {
  id: TREE_ID,
  skillId: 'trees',
  title: 'Koks medis?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(TREE_LEVELS, level, TREE_ID);
    const base = head(TREE_ID, this.skillId, seed, level);
    const mode = rng.pick(p.modes);
    if (mode === 'sort') {
      return sortOrPick(rng, base, SORT_PROMPT, TREE_BINS, 7, SORT_EXPLAIN, 4);
    }
    if (mode === 'on' || mode === 'onHard' || mode === 'onFruit') {
      const o = rng.pick(
        mode === 'onFruit'
          ? ON_TREE.filter((x) => FRUIT.includes(x.what))
          : ON_TREE.filter((x) => x.hard === (mode === 'onHard')),
      );
      // ★: tik vaisiai (obuolys, šermukšnio uogos, kaštonas), kiti — aiškiai skirtingi medžiai
      const others = mode === 'onFruit' ? p.pool : TREES_ALL;
      return pickTask(rng, base, ON_PROMPT, o.tree, others, p.n, onExplain(o.tree), {
        kind: 'group',
        item: sprite(o.what),
        count: 1,
        layout: 'row',
      });
    }
    const target = rng.pick(p.pool);
    return pickTask(rng, base, treePrompt(target), target, p.pool, p.n, treeExplain(target));
  },
  phrases() {
    return [
      ...TREES_ALL.flatMap((id) => [treePrompt(id), treeExplain(id)]),
      ON_PROMPT,
      ...ON_TREE.map((o) => onExplain(o.tree)),
      SORT_PROMPT,
      SORT_EXPLAIN,
      ...TREE_BINS.map((b) => b.label),
      ...binPhrases(TREE_BINS),
    ];
  },
};

// ─── 6. Kuo keliausi? (transportas) ───────────────────────────────────────────

const TRANSPORT_ID = 'transport';
/**
 * 1 kl. gamtos mokslai: „atpažinti ir įvardyti oro (lėktuvas, sraigtasparnis, oro balionas), sausumos
 * (automobilis, motociklas, dviratis, traukinys) ir vandens (valtis, laivas, burlaivis) transporto priemones“;
 * „parinkti transporto priemonę skirtingam atstumui įveikti“ (★★★★★ klausimai).
 */
const AIR: SpriteId[] = ['airplane', 'helicopter', 'hotairballoon'];
const LAND: SpriteId[] = ['automobile', 'bus', 'bicycle', 'train', 'motorcycle', 'tractor'];
const SEA_TRANSPORT: SpriteId[] = ['ship', 'boat', 'sailboat'];
const TB = {
  air: { id: 'air', label: 'Skrenda.', icon: sprite('cloud'), ask: 'Kas skrenda?' },
  land: { id: 'land', label: 'Važiuoja.', icon: sprite('road'), ask: 'Kas važiuoja keliu?' },
  sea: { id: 'sea', label: 'Plaukia.', icon: sprite('sea'), ask: 'Kas plaukia vandeniu?' },
};
/** Vienareikšmiai: tik vienas variantas tinka (pvz. tramvajaus nėra — jis irgi važiuoja bėgiais). */
const TRANSPORT_Q: { ask: string; answer: SpriteId; others: SpriteId[] }[] = [
  {
    ask: 'Kuo greičiausiai nukeliausi į kitą šalį?',
    answer: 'airplane',
    others: ['bicycle', 'tractor', 'boat'],
  },
  { ask: 'Kuo nuplauksi per jūrą?', answer: 'ship', others: ['automobile', 'bicycle', 'train'] },
  { ask: 'Kas važiuoja bėgiais?', answer: 'train', others: ['bus', 'automobile', 'motorcycle'] },
  {
    ask: 'Kas plaukia, kai pučia vėjas?',
    answer: 'sailboat',
    others: ['airplane', 'automobile', 'bicycle'],
  },
  { ask: 'Kur reikia minti pedalus?', answer: 'bicycle', others: ['automobile', 'bus', 'train'] },
  { ask: 'Kas dirba laukuose ūkyje?', answer: 'tractor', others: ['bus', 'airplane', 'boat'] },
  {
    ask: 'Kas gali nusileisti ant stogo?',
    answer: 'helicopter',
    others: ['airplane', 'bus', 'ship'],
  },
];
const TRANSPORT_LEVELS: Record<Level, { three: boolean; easy: boolean; total: number; q: number }> =
  {
    1: { three: false, easy: true, total: 4, q: 0 },
    2: { three: true, easy: true, total: 6, q: 0 },
    3: { three: true, easy: false, total: 6, q: 0 },
    4: { three: true, easy: false, total: 8, q: 0.3 },
    5: { three: true, easy: false, total: 9, q: 0.6 },
  };
const T_PROMPT_2 = 'Kas skrenda, o kas važiuoja? Sutempk.';
const T_PROMPT_3 = 'Kas skrenda, kas važiuoja, o kas plaukia? Sutempk.';
const T_EXPLAIN = 'Kiekvienas savo kelyje!';
const tExplain = (id: SpriteId) => `Taip, ${nom(id)}!`;

export const transport: Generator = {
  id: TRANSPORT_ID,
  skillId: 'transport',
  title: 'Kuo keliausi?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(TRANSPORT_LEVELS, level, TRANSPORT_ID);
    const base = head(TRANSPORT_ID, this.skillId, seed, level);
    if (rng.next() < p.q) {
      const q = rng.pick(TRANSPORT_Q);
      return pickTask(rng, base, q.ask, q.answer, q.others, 4, tExplain(q.answer));
    }
    const bins: Bin[] = [
      { ...TB.air, pool: p.easy ? AIR.slice(0, 2) : AIR },
      { ...TB.land, pool: p.easy ? LAND.slice(0, 4) : LAND },
      ...(p.three ? [{ ...TB.sea, pool: p.easy ? SEA_TRANSPORT.slice(0, 2) : SEA_TRANSPORT }] : []),
    ];
    return sortOrPick(
      rng,
      base,
      p.three ? T_PROMPT_3 : T_PROMPT_2,
      bins,
      p.total,
      T_EXPLAIN,
      level === 1 ? 3 : 4,
    );
  },
  phrases() {
    return [
      T_PROMPT_2,
      T_PROMPT_3,
      T_EXPLAIN,
      TB.air.label,
      TB.land.label,
      TB.sea.label,
      ...TRANSPORT_Q.flatMap((q) => [q.ask, tExplain(q.answer)]),
      ...binPhrases([
        { ...TB.air, pool: AIR },
        { ...TB.land, pool: LAND },
        { ...TB.sea, pool: SEA_TRANSPORT },
      ]),
    ];
  },
};

// ─── 7. Gyva ar negyva? ───────────────────────────────────────────────────────

const LIVING_ID = 'living';
/**
 * PU: grupuoja „pagal požymius (gyvas, negyvas)“, „kuo skiriasi gamtos daiktai nuo žmogaus sukurtų“; tyrinėja
 * „gyvąją ir negyvąją gamtą“ (A1). 1 kl.: „atskirti gyvus organizmus nuo negyvų daiktų… (juda, kvėpuoja, auga,
 * maitinasi, dauginasi)“, „atskirti gamtinius daiktus nuo žmogaus sukurtų“.
 * Tik vienareikšmiai pavyzdžiai: gilė, kankorėžis, lapas — gamtos, bet ar „gyvi“, ginčytina → ne gyvas/negyvas.
 */
const ALIVE_EASY: SpriteId[] = ['dog', 'cat', 'fish', 'hen', 'cow', 'frog'];
const ALIVE_MORE: SpriteId[] = [
  'flower',
  'ladybug',
  'butterfly',
  'bee',
  'bear',
  'sprout',
  'mushroom',
  'oak',
];
const THINGS_EASY: SpriteId[] = ['ball', 'chair', 'car', 'bowl', 'balloon', 'bed'];
/** Gudrūs: žaislinis meškiukas (ne meška), žadintuvas juda ir skamba, debesis plaukia — bet negyvi. */
const THINGS_TRICKY: SpriteId[] = [
  'teddy',
  'alarm',
  'cloud',
  'rain',
  'rainbow',
  'stone',
  'snowflake',
];
const NATURE_THINGS: SpriteId[] = [
  'stone',
  'cone',
  'acorn',
  'leaf',
  'snowflake',
  'apple',
  'mushroom',
  'flower',
];
const MADE: SpriteId[] = [
  'ball',
  'chair',
  'bowl',
  'car',
  'balloon',
  'teddy',
  'bread',
  'alarm',
  'lollipop',
];
const NONLIVING_NATURE: SpriteId[] = ['cloud', 'rain', 'rainbow', 'snowflake'];
const LB = {
  alive: { id: 'alive', label: 'Gyvas.', icon: sprite('sprout'), ask: 'Kas čia gyvas?' },
  dead: { id: 'dead', label: 'Negyvas.', icon: sprite('stone'), ask: 'Kas čia negyvas?' },
  nature: { id: 'nature', label: 'Sukūrė gamta.', icon: sprite('forest'), ask: 'Ką sukūrė gamta?' },
  made: { id: 'made', label: 'Sukūrė žmogus.', icon: sprite('hammer'), ask: 'Ką sukūrė žmogus?' },
  aliveNature: {
    id: 'alive',
    label: 'Gyvoji gamta.',
    icon: sprite('sprout'),
    ask: 'Kas čia gyvoji gamta?',
  },
  deadNature: {
    id: 'deadNature',
    label: 'Negyvoji gamta.',
    icon: sprite('stone'),
    ask: 'Kas čia negyvoji gamta?',
  },
};
const LIVING_LEVELS: Record<Level, { prompt: string; bins: Bin[]; total: number }> = {
  1: {
    prompt: 'Kas gyvas, o kas negyvas? Sutempk.',
    bins: [
      { ...LB.alive, pool: ALIVE_EASY },
      { ...LB.dead, pool: THINGS_EASY },
    ],
    total: 4,
  },
  2: {
    prompt: 'Kas gyvas, o kas negyvas? Sutempk.',
    bins: [
      { ...LB.alive, pool: [...ALIVE_EASY, ...ALIVE_MORE.slice(0, 4)] },
      { ...LB.dead, pool: [...THINGS_EASY, 'teddy', 'alarm'] },
    ],
    total: 6,
  },
  3: {
    prompt: 'Kas gyvas, o kas negyvas? Gerai pagalvok. Sutempk.',
    bins: [
      // daigas ir grybas — gyvi (auga), akmuo — ne (ženkle), todėl ne tarp daiktų
      { ...LB.alive, pool: ALIVE_MORE.filter((s) => s !== 'sprout') },
      { ...LB.dead, pool: THINGS_TRICKY.filter((s) => s !== 'stone') },
    ],
    total: 7,
  },
  4: {
    prompt: 'Ką sukūrė gamta, o ką – žmogus? Sutempk.',
    bins: [
      { ...LB.nature, pool: NATURE_THINGS },
      { ...LB.made, pool: MADE },
    ],
    total: 7,
  },
  5: {
    prompt: 'Kas gyvoji gamta, kas negyvoji gamta, o ką sukūrė žmogus? Sutempk.',
    bins: [
      { ...LB.aliveNature, pool: [...ALIVE_EASY, 'flower', 'bee', 'mushroom', 'oak'] },
      { ...LB.deadNature, pool: NONLIVING_NATURE },
      { ...LB.made, pool: MADE },
    ],
    total: 8,
  },
};
const LIVING_EXPLAIN = 'Teisingai surūšiavai!';

export const living: Generator = {
  id: LIVING_ID,
  skillId: 'living',
  title: 'Gyva ar negyva?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LIVING_LEVELS, level, LIVING_ID);
    return sortOrPick(
      rng,
      head(LIVING_ID, this.skillId, seed, level),
      p.prompt,
      p.bins,
      p.total,
      LIVING_EXPLAIN,
      level === 1 ? 3 : 4,
    );
  },
  phrases() {
    return [
      ...new Set(
        Object.values(LIVING_LEVELS).flatMap((l) => [
          l.prompt,
          ...l.bins.map((b) => b.label),
          ...binPhrases(l.bins),
        ]),
      ),
      LIVING_EXPLAIN,
    ];
  },
};

// ─── 8. Koks metų laikas? ─────────────────────────────────────────────────────

const SEASON_ID = 'seasons';
/**
 * Visuomeninis 1 kl.: „Aptariant pavyzdžius, aiškinamasi, kaip keičiasi metų laikai: vasara, ruduo, žiema,
 * pavasaris. Nusakomi metų laikų požymiai.“ PU: „rudenį gelsta medžių lapai“ (A1.3), „kaip žiemoja gyvūnai“.
 * Požymiai — tik vienareikšmiai (kiaulpienė, drugelis — ir pavasarį, ir vasarą → ne čia).
 */
type Season = 'spring' | 'summer' | 'autumn' | 'winter';
const SEASONS: Season[] = ['spring', 'summer', 'autumn', 'winter'];
const SIGNS: Record<Season, { easy: SpriteId[]; more: SpriteId[]; hard: SpriteId[] }> = {
  spring: {
    easy: ['sprout'],
    more: ['tulip'],
    hard: ['hepatica', 'birdcherry', 'lilac', 'catkin'],
  },
  summer: { easy: ['strawberry'], more: ['sunflower'], hard: ['grasshopper'] },
  autumn: {
    easy: ['leaf'],
    more: ['mushroom'],
    hard: ['acorn', 'conker', 'rowanberry', 'flock', 'mapleseed'],
  },
  // sniegena — žiemos paukštis (pas mus atskrenda iš šiaurės)
  winter: { easy: ['snowflake'], more: ['feeder'], hard: ['den', 'bullfinch'] },
};
const SEASON_BINS = (pools: Record<Season, SpriteId[]>): Bin[] =>
  SEASONS.map((s) => ({
    id: s,
    label: `${capitalize(nom(s))}.`,
    icon: sprite(s),
    pool: pools[s],
    ask: `Kas būna ${SEASON_WHEN[s]}?`,
  }));
const SEASON_WHEN: Record<Season, string> = {
  spring: 'pavasarį',
  summer: 'vasarą',
  autumn: 'rudenį',
  winter: 'žiemą',
};
const signsOf = (keys: ('easy' | 'more' | 'hard')[]) =>
  Object.fromEntries(SEASONS.map((s) => [s, keys.flatMap((k) => SIGNS[s][k])])) as Record<
    Season,
    SpriteId[]
  >;
const SEASON_LEVELS: Record<Level, { pick?: ('easy' | 'more' | 'hard')[]; sort?: number }> = {
  // ≥ 8 požymiai lygyje — kad sesijoje tas pats klausimas nesikartotų (2026-12-22)
  1: { pick: ['easy', 'more'] },
  2: { pick: ['more', 'hard'] },
  3: { pick: ['hard'] },
  4: { sort: 5 },
  5: { sort: 8 },
};
const SEASON_PROMPT = 'Kada taip būna? Pasirink metų laiką.';
const SEASON_SORT = 'Kada taip būna? Sutempk į metų laikus.';
const seasonExplain = (s: Season) => `${capitalize(nom(s))}!`;
const SEASON_SORT_EXPLAIN = 'Pavasaris, vasara, ruduo, žiema!';

export const seasons: Generator = {
  id: SEASON_ID,
  skillId: 'seasons',
  title: 'Koks metų laikas?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SEASON_LEVELS, level, SEASON_ID);
    const base = head(SEASON_ID, this.skillId, seed, level);
    if (p.sort) {
      const pools = signsOf(level === 4 ? ['easy', 'more', 'hard'] : ['more', 'hard']);
      return sortOrPick(rng, base, SEASON_SORT, SEASON_BINS(pools), p.sort, SEASON_SORT_EXPLAIN, 4);
    }
    const pools = signsOf(p.pick!);
    const season = rng.pick(SEASONS.filter((s) => pools[s].length > 0));
    const sign = rng.pick(pools[season]);
    const order = rng.shuffle(SEASONS);
    return {
      ...base,
      prompt: speak(SEASON_PROMPT),
      visual: { kind: 'group', item: sprite(sign), count: 1, layout: 'row' },
      interaction: { kind: 'choice', options: order.map((s) => ({ id: s, item: sprite(s) })) },
      solution: { kind: 'choice', optionId: season },
      explain: speak(seasonExplain(season)),
      variety: `${sign}|${order.join(',')}`,
    };
  },
  phrases() {
    return [
      SEASON_PROMPT,
      SEASON_SORT,
      SEASON_SORT_EXPLAIN,
      ...SEASONS.flatMap((s) => [seasonExplain(s), `${capitalize(nom(s))}.`]),
      ...binPhrases(SEASON_BINS(signsOf(['easy', 'more', 'hard']))),
    ];
  },
};
