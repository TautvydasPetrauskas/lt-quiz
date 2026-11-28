import {
  COLOR_IDS,
  COLORS,
  SHAPE_IDS,
  SHAPES,
  SPRITE_IDS,
  SPRITES,
  type ColorId,
  type ShapeId,
  type Sprite,
} from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Task } from '../types';
import { levelParams } from './helpers';

// ─── Rask visas figūras ──────────────────────────────────────────────────────

const FIND_ID = 'find-shapes';
/**
 * L1–3: viena savybė (forma), objektų daugėja, spalvos pradeda maišytis.
 * L4–5: **dvi savybės** — „Rask visus raudonus trikampius“; aplink būtinai yra tos pačios formos kitos
 * spalvos ir tos pačios spalvos kitos formos (tikėtina klaida — paspausti tik pagal vieną požymį).
 * `twoAttr` — tikimybė, kad užduotis bus su dviem savybėm.
 */
const FIND_LEVELS: Record<
  number,
  {
    shapes: ShapeId[];
    total: number;
    targets: [number, number];
    sameColor: boolean;
    twoAttr: number;
  }
> = {
  1: {
    shapes: ['circle', 'square', 'triangle'],
    total: 6,
    targets: [2, 3],
    sameColor: true,
    twoAttr: 0,
  },
  2: {
    shapes: ['circle', 'square', 'triangle', 'heart', 'star'],
    total: 7,
    targets: [2, 3],
    sameColor: false,
    twoAttr: 0,
  },
  // stačiakampis vs kvadratas — tikras iššūkis 6–7 m.
  3: {
    shapes: ['square', 'rectangle', 'triangle', 'circle', 'heart', 'star'],
    total: 9,
    targets: [2, 4],
    sameColor: false,
    twoAttr: 0,
  },
  4: {
    shapes: ['circle', 'square', 'triangle', 'heart', 'star'],
    total: 9,
    targets: [2, 3],
    sameColor: false,
    twoAttr: 0.6,
  },
  5: {
    shapes: ['square', 'rectangle', 'triangle', 'circle', 'star', 'heart'],
    total: 10,
    targets: [2, 4],
    sameColor: false,
    twoAttr: 1,
  },
};
// „visus trikampius“, bet „visas žvaigždes“ — įvardis ir būdvardis derinami su gimine
const findPrompt = (shape: ShapeId, color?: ColorId) => {
  const { gender } = SHAPES[shape].noun;
  const adj = color ? `${COLORS[color].accPl[gender]} ` : '';
  return `Rask ${gender === 'f' ? 'visas' : 'visus'} ${adj}${SHAPES[shape].accusativePl}.`;
};

type Shaped = { shape: ShapeId; color: ColorId };

export const findShapes: Generator = {
  id: FIND_ID,
  skillId: 'shapes',
  title: 'Rask figūras',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(FIND_LEVELS, level, FIND_ID);
    const target = rng.pick(p.shapes);
    const others = p.shapes.filter((s) => s !== target);
    const nTargets = rng.int(p.targets[0], p.targets[1]);
    const nRest = p.total - nTargets;
    const twoAttr = rng.next() < p.twoAttr;

    let list: Shaped[];
    let isTarget: (x: Shaped) => boolean;
    let promptText: string;

    if (twoAttr) {
      const tColor = rng.pick(COLOR_IDS);
      const otherColors = COLOR_IDS.filter((c) => c !== tColor);
      // Bent po 2 „pusiau teisingus“: ta pati forma kita spalva / ta pati spalva kita forma
      const nearShape = Array.from({ length: 2 }, () => ({
        shape: target,
        color: rng.pick(otherColors),
      }));
      const nearColor = Array.from({ length: 2 }, () => ({
        shape: rng.pick(others),
        color: tColor,
      }));
      const filler = Array.from({ length: nRest - 4 }, () => {
        const shape = rng.pick(p.shapes);
        return { shape, color: rng.pick(shape === target ? otherColors : COLOR_IDS) };
      });
      list = [
        ...Array.from({ length: nTargets }, () => ({ shape: target, color: tColor })),
        ...nearShape,
        ...nearColor,
        ...filler,
      ];
      isTarget = (x) => x.shape === target && x.color === tColor;
      promptText = findPrompt(target, tColor);
    } else {
      const oneColor: ColorId = rng.pick(COLOR_IDS);
      const color = () => (p.sameColor ? oneColor : rng.pick(COLOR_IDS));
      list = [
        ...Array.from({ length: nTargets }, () => ({ shape: target, color: color() })),
        ...Array.from({ length: nRest }, () => ({ shape: rng.pick(others), color: color() })),
      ];
      isTarget = (x) => x.shape === target;
      promptText = findPrompt(target);
    }

    const items = rng
      .shuffle(list)
      .map((x, i) => ({ id: `s${i}`, item: { kind: 'shape', ...x } as Item }));
    const targetIds = items
      .filter((x) => x.item.kind === 'shape' && isTarget(x.item))
      .map((x) => x.id);
    return {
      id: `${FIND_ID}:${seed}`,
      generatorId: FIND_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(promptText),
      visual: { kind: 'scatter', items },
      interaction: { kind: 'multiSelect', targetIds },
      solution: { kind: 'multiSelect', ids: targetIds },
    };
  },
  phrases() {
    return SHAPE_IDS.flatMap((s) => [findPrompt(s), ...COLOR_IDS.map((c) => findPrompt(s, c))]);
  },
};

// ─── Rūšiavimas į krepšelius ─────────────────────────────────────────────────

/** Bendra visiems rūšiavimams: kiek krepšelių ir objektų. Kiekvienas krepšelis gauna bent vieną. */
const SORT_LEVELS: Record<number, { bins: number; items: number }> = {
  1: { bins: 2, items: 4 },
  2: { bins: 2, items: 6 },
  3: { bins: 3, items: 6 },
  4: { bins: 3, items: 8 },
  5: { bins: 4, items: 9 },
};

type Bin = { id: string; label: string; item: Item };

/** Objektai → krepšeliai. `makeItem(binIndex)` sukuria objektą, priklausantį tam krepšeliui. */
function sortTask(
  id: string,
  skillId: string,
  seed: number,
  level: Level,
  promptText: string,
  bins: Bin[],
  itemsTotal: number,
  makeItem: (binIndex: number) => Item,
  rng: ReturnType<typeof createRng>,
): Task {
  const binOf = rng.shuffle([
    ...bins.map((_, i) => i),
    ...Array.from({ length: itemsTotal - bins.length }, () => rng.int(0, bins.length - 1)),
  ]);
  const items = binOf.map((b, i) => ({ id: `i${i}`, item: makeItem(b) }));
  const placement: Record<string, string> = {};
  binOf.forEach((b, i) => {
    placement[`i${i}`] = bins[b]!.id;
  });
  return {
    id: `${id}:${seed}`,
    generatorId: id,
    skillId,
    level,
    seed,
    prompt: speak(promptText),
    visual: { kind: 'scatter', items },
    interaction: {
      kind: 'sortToBins',
      bins: bins.map((b) => ({ id: b.id, label: speak(b.label), item: b.item })),
    },
    solution: { kind: 'sortToBins', placement },
  };
}

// Pagal spalvą

const SORT_ID = 'sort-by-color';
const SORT_PROMPT = 'Sudėk į krepšelius pagal spalvą.';
const colorLabel = (c: ColorId) => `${capitalize(COLORS[c].label)}.`;

export const sortByColor: Generator = {
  id: SORT_ID,
  skillId: 'sorting',
  title: 'Rūšiuok pagal spalvą',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SORT_LEVELS, level, SORT_ID);
    const colors = rng.sample(COLOR_IDS, p.bins);
    const bins = colors.map((c) => ({
      id: `bin-${c}`,
      label: colorLabel(c),
      item: { kind: 'shape', shape: 'circle', color: c } as Item,
    }));
    return sortTask(
      SORT_ID,
      this.skillId,
      seed,
      level,
      SORT_PROMPT,
      bins,
      p.items,
      (b) => ({
        kind: 'shape',
        shape: rng.pick(SHAPE_IDS),
        color: colors[b]!,
      }),
      rng,
    );
  },
  phrases() {
    return [SORT_PROMPT, ...COLOR_IDS.map(colorLabel)];
  },
};

// Pagal formą

const SORT_SHAPE_ID = 'sort-by-shape';
const SORT_SHAPE_PROMPT = 'Sudėk į krepšelius pagal formą.';
const shapeLabel = (s: ShapeId) => `${capitalize(SHAPES[s].noun.nomSg)}.`;
/**
 * L1–2: visos figūros vienos spalvos — skiriasi tik forma.
 * L3+: spalvos maišosi (spalva klaidina — reikia žiūrėti į formą).
 * L5: visada ir kvadratas, ir stačiakampis.
 */
const SORT_SHAPE_POOL: ShapeId[] = ['circle', 'square', 'triangle', 'star', 'heart'];

export const sortByShape: Generator = {
  id: SORT_SHAPE_ID,
  skillId: 'sorting',
  title: 'Rūšiuok pagal formą',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SORT_LEVELS, level, SORT_SHAPE_ID);
    const shapes: ShapeId[] =
      level === 5
        ? rng.shuffle([
            'square',
            'rectangle',
            ...rng.sample(
              SORT_SHAPE_POOL.filter((s) => s !== 'square'),
              p.bins - 2,
            ),
          ])
        : rng.sample(SORT_SHAPE_POOL, p.bins);
    const oneColor = rng.pick(COLOR_IDS);
    const binColor = rng.pick(COLOR_IDS);
    const bins = shapes.map((s) => ({
      id: `bin-${s}`,
      label: shapeLabel(s),
      item: { kind: 'shape', shape: s, color: binColor } as Item,
    }));
    return sortTask(
      SORT_SHAPE_ID,
      this.skillId,
      seed,
      level,
      SORT_SHAPE_PROMPT,
      bins,
      p.items,
      (b) => ({
        kind: 'shape',
        shape: shapes[b]!,
        color: level <= 2 ? oneColor : rng.pick(COLOR_IDS),
      }),
      rng,
    );
  },
  phrases() {
    return [SORT_SHAPE_PROMPT, ...SHAPE_IDS.map(shapeLabel)];
  },
};

// Pagal kategoriją (vaisiai / gyvūnai / žaislai / gamta)

const SORT_CAT_ID = 'sort-by-category';
const SORT_CAT_PROMPT = 'Kas kur tinka? Sudėk į krepšelius.';
type Category = Sprite['category'];
/** Tik aiškios kategorijos su ≥ 2 objektais; žvaigždutė „gamtoje“ 5-mečiui neaiški — nenaudojama. */
const CATEGORY_LABEL: Partial<Record<Category, string>> = {
  vaisiai: 'Vaisiai.',
  gyvūnai: 'Gyvūnai.',
  žaislai: 'Žaislai.',
  gamta: 'Gamta.',
};
const CATEGORIES = Object.keys(CATEGORY_LABEL) as Category[];
const spritesOf = (c: Category) =>
  SPRITE_IDS.filter((id) => SPRITES[id].category === c && id !== 'star');

export const sortByCategory: Generator = {
  id: SORT_CAT_ID,
  skillId: 'sorting',
  title: 'Rūšiuok: kas kur tinka',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SORT_LEVELS, level, SORT_CAT_ID);
    const cats = rng.sample(CATEGORIES, p.bins);
    const bins = cats.map((c) => ({
      id: `bin-${c}`,
      label: CATEGORY_LABEL[c]!,
      item: { kind: 'sprite', sprite: rng.pick(spritesOf(c)) } as Item,
    }));
    return sortTask(
      SORT_CAT_ID,
      this.skillId,
      seed,
      level,
      SORT_CAT_PROMPT,
      bins,
      p.items,
      (b) => ({
        kind: 'sprite',
        sprite: rng.pick(spritesOf(cats[b]!)),
      }),
      rng,
    );
  },
  phrases() {
    return [SORT_CAT_PROMPT, ...Object.values(CATEGORY_LABEL)];
  },
};
