import {
  COLOR_IDS,
  COLORS,
  SHAPE_IDS,
  SHAPES,
  type ColorId,
  type ShapeId,
} from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { levelParams } from './helpers';

// ─── Rask visas figūras ──────────────────────────────────────────────────────

const FIND_ID = 'find-shapes';
const FIND_LEVELS: Record<
  number,
  { shapes: ShapeId[]; total: number; targets: [number, number]; sameColor: boolean }
> = {
  1: { shapes: ['circle', 'square', 'triangle'], total: 5, targets: [1, 2], sameColor: true },
  2: {
    shapes: ['circle', 'square', 'triangle', 'heart', 'star'],
    total: 6,
    targets: [2, 3],
    sameColor: false,
  },
  3: {
    shapes: ['circle', 'square', 'triangle', 'rectangle', 'heart', 'star'],
    total: 8,
    targets: [2, 4],
    sameColor: false,
  },
  // stačiakampis vs kvadratas — tikras iššūkis 6–7 m.
  4: {
    shapes: ['square', 'rectangle', 'triangle', 'circle'],
    total: 9,
    targets: [3, 4],
    sameColor: false,
  },
  5: {
    shapes: ['square', 'rectangle', 'triangle', 'circle', 'star', 'heart'],
    total: 10,
    targets: [3, 5],
    sameColor: false,
  },
};
// „visus trikampius“, bet „visas žvaigždes“ — įvardis derinamas su gimine
const findPrompt = (shape: ShapeId) =>
  `Rask ${SHAPES[shape].noun.gender === 'f' ? 'visas' : 'visus'} ${SHAPES[shape].accusativePl}.`;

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
    const oneColor: ColorId = rng.pick(COLOR_IDS);
    const color = () => (p.sameColor ? oneColor : rng.pick(COLOR_IDS));
    const shapes: ShapeId[] = [
      ...Array.from({ length: nTargets }, () => target),
      ...Array.from({ length: p.total - nTargets }, () => rng.pick(others)),
    ];
    const items = rng
      .shuffle(shapes)
      .map((shape, i) => ({ id: `s${i}`, item: { kind: 'shape', shape, color: color() } as Item }));
    const targetIds = items
      .filter((x) => x.item.kind === 'shape' && x.item.shape === target)
      .map((x) => x.id);
    return {
      id: `${FIND_ID}:${seed}`,
      generatorId: FIND_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(findPrompt(target)),
      visual: { kind: 'scatter', items },
      interaction: { kind: 'multiSelect', targetIds },
      solution: { kind: 'multiSelect', ids: targetIds },
    };
  },
  phrases() {
    return SHAPE_IDS.map(findPrompt);
  },
};

// ─── Surūšiuok pagal spalvą ──────────────────────────────────────────────────

const SORT_ID = 'sort-by-color';
const SORT_LEVELS: Record<number, { colors: number; items: number }> = {
  1: { colors: 2, items: 4 },
  2: { colors: 2, items: 6 },
  3: { colors: 3, items: 6 },
  4: { colors: 3, items: 8 },
  5: { colors: 4, items: 9 },
};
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
    const colors = rng.sample(COLOR_IDS, p.colors);
    // Kiekviena spalva bent kartą
    const itemColors: ColorId[] = [
      ...colors,
      ...Array.from({ length: p.items - p.colors }, () => rng.pick(colors)),
    ];
    const items = rng.shuffle(itemColors).map((color, i) => ({
      id: `i${i}`,
      item: { kind: 'shape', shape: rng.pick(SHAPE_IDS), color } as Item,
    }));
    const placement: Record<string, string> = {};
    for (const it of items) {
      if (it.item.kind === 'shape') {
        placement[it.id] = `bin-${it.item.color}`;
      }
    }
    return {
      id: `${SORT_ID}:${seed}`,
      generatorId: SORT_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(SORT_PROMPT),
      visual: { kind: 'scatter', items },
      interaction: {
        kind: 'sortToBins',
        bins: colors.map((c) => ({
          id: `bin-${c}`,
          label: speak(colorLabel(c)),
          item: { kind: 'shape', shape: 'circle', color: c },
        })),
      },
      solution: { kind: 'sortToBins', placement },
    };
  },
  phrases() {
    return [SORT_PROMPT, ...COLOR_IDS.map(colorLabel)];
  },
};
