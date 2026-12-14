import {
  COLOR_IDS,
  SHAPE_IDS,
  SPRITE_IDS,
  SPRITES,
  type ColorId,
  type ShapeId,
  type Sprite,
  type SpriteId,
} from '@/content/sprites';

import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams } from './helpers';

type Category = Sprite['category'];
const ofCategory = (c: Category) => SPRITE_IDS.filter((id) => SPRITES[id].category === c);
const sameItem = (a: Item, b: Item) => JSON.stringify(a) === JSON.stringify(b);
const shape = (s: ShapeId, color: ColorId): Item => ({ kind: 'shape', shape: s, color });
/** Apverstas turi atrodyti kitaip — simetriški (⚽, ⭐, 🌸) apversti nesiskiria. */
const FLIP_OK = SPRITE_IDS.filter((id) => !['ball', 'star', 'flower'].includes(id));
const sprite = (id: SpriteId, upsideDown = false): Item =>
  upsideDown ? { kind: 'sprite', sprite: id, upsideDown } : { kind: 'sprite', sprite: id };

function toOptions(
  rng: Rng,
  correct: Item,
  wrong: Item[],
): { options: Option[]; correctId: string } {
  const all = rng.shuffle([
    { item: correct, ok: true },
    ...wrong.map((item) => ({ item, ok: false })),
  ]);
  const options = all.map((x, i) => ({ id: `o${i}`, item: x.item }));
  return { options, correctId: options[all.findIndex((x) => x.ok)]!.id };
}

// ─── Rask tokį patį ──────────────────────────────────────────────────────────

const MATCH_ID = 'match-same';
/**
 * Viršuje vienas paveikslėlis, apačioje variantai. Distraktoriai artėja prie pavyzdžio:
 *  L1 figūros: viskas skiriasi · L2 paveikslėliai: skirtingi objektai
 *  L3 figūros: ta pati forma kita spalva + ta pati spalva kita forma
 *  L4 paveikslėliai: tos pačios kategorijos objektai (obuolys tarp kriaušių, braškių)
 *  L5 tas pats objektas **apverstas** + tos pačios kategorijos; arba figūros su □ / ▭ painiava
 */
const MATCH_LEVELS: Record<number, { options: number; modes: ('shapes' | 'sprites')[] }> = {
  1: { options: 3, modes: ['shapes'] },
  2: { options: 3, modes: ['sprites'] },
  3: { options: 4, modes: ['shapes'] },
  4: { options: 4, modes: ['sprites'] },
  5: { options: 5, modes: ['shapes', 'sprites'] },
};
// „paveikslėlį“ — vyr. g. tinka visiems objektams (ir „kriaušei“, ir „žvaigždei“)
const MATCH_PROMPT = 'Rask tokį patį paveikslėlį.';

export const matchSame: Generator = {
  id: MATCH_ID,
  skillId: 'logic',
  title: 'Rask tokį patį',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(MATCH_LEVELS, level, MATCH_ID);
    const mode = rng.pick(p.modes);
    const n = p.options - 1;
    let target: Item;
    const wrong: Item[] = [];
    const add = (it: Item) => {
      if (!sameItem(it, target) && !wrong.some((w) => sameItem(w, it)) && wrong.length < n) {
        wrong.push(it);
      }
    };

    if (mode === 'shapes') {
      const ts: ShapeId =
        level === 5 ? rng.pick(['square', 'rectangle'] as const) : rng.pick(SHAPE_IDS);
      const tc = rng.pick(COLOR_IDS);
      target = shape(ts, tc);
      if (level >= 3) {
        add(shape(rng.pick(SHAPE_IDS.filter((s) => s !== ts)), tc));
        add(shape(ts, rng.pick(COLOR_IDS.filter((c) => c !== tc))));
      }
      if (level === 5) {
        add(shape(ts === 'square' ? 'rectangle' : 'square', tc));
      }
      while (wrong.length < n) {
        // L1: skiriasi viskas
        const s = rng.pick(SHAPE_IDS.filter((x) => level >= 3 || x !== ts));
        const c = rng.pick(COLOR_IDS.filter((x) => level >= 3 || x !== tc));
        add(shape(s, c));
      }
    } else {
      const ts = rng.pick(level === 5 ? FLIP_OK : SPRITE_IDS);
      target = sprite(ts);
      if (level === 5) {
        add(sprite(ts, true));
      }
      if (level >= 4) {
        for (const id of rng.shuffle(ofCategory(SPRITES[ts].category))) {
          add(sprite(id));
        }
      }
      while (wrong.length < n) {
        add(sprite(rng.pick(SPRITE_IDS)));
      }
    }

    const { options, correctId } = toOptions(rng, target, wrong);
    return {
      id: `${MATCH_ID}:${seed}`,
      generatorId: MATCH_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(MATCH_PROMPT),
      visual: { kind: 'group', item: target, count: 1, layout: 'row' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: correctId },
      // tas pats ieškomas daiktas = ta pati užduotis, kad ir kiti variantai šalia
      variety: JSON.stringify(target),
    };
  },
  phrases() {
    return [MATCH_PROMPT];
  },
};

// ─── Kuris kitoks? ───────────────────────────────────────────────────────────

const ODD_ID = 'odd-one-out';
/**
 * Keli objektai, vienas skiriasi. Kiekviename lygyje skiriasi **vienas** požymis:
 *  L1 spalva (forma ta pati) · L2 forma (spalva ta pati)
 *  L3 forma, bet visų spalvos skirtingos — spalva klaidina, reikia žiūrėti į formą
 *  L4 kategorija: trys vaisiai + gyvūnas (objektai skirtingi — reikia suprasti „kas tai“)
 *  L5 5 objektai: keturi vienodi + vienas **apverstas** (pratybų pavyzdys 03) arba kategorija
 */
const ODD_LEVELS: Record<
  number,
  { count: number; modes: ('color' | 'shape' | 'shapeMixed' | 'category' | 'flip')[] }
> = {
  1: { count: 4, modes: ['color'] },
  2: { count: 4, modes: ['shape'] },
  3: { count: 4, modes: ['shapeMixed'] },
  4: { count: 4, modes: ['category'] },
  5: { count: 5, modes: ['flip', 'category'] },
};
const ODD_PROMPT = 'Kuris paveikslėlis kitoks?';
const ODD_CATEGORY_PROMPT = 'Kuris paveikslėlis netinka prie kitų?';
/** Daugumai reikia ≥ 4 skirtingų objektų (L5) — vaisiai ir gyvūnai; gamta (be žvaigždutės) — L4. */
const MAJORITY: Category[] = ['vaisiai', 'gyvūnai', 'gamta'];
const inCategory = (c: Category) => ofCategory(c).filter((id) => id !== 'star');
/** Kvadratas ir stačiakampis per panašūs „kitokio“ paieškai be lygio — vengiam porų. */
const CLEAR_SHAPES: ShapeId[] = ['circle', 'square', 'triangle', 'star', 'heart'];

export const oddOneOut: Generator = {
  id: ODD_ID,
  skillId: 'logic',
  title: 'Kuris kitoks',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(ODD_LEVELS, level, ODD_ID);
    const mode = rng.pick(p.modes);
    const k = p.count - 1;
    let same: Item[];
    let odd: Item;

    if (mode === 'color') {
      const s = rng.pick(CLEAR_SHAPES);
      const [c, oc] = rng.sample(COLOR_IDS, 2) as [ColorId, ColorId];
      same = Array.from({ length: k }, () => shape(s, c));
      odd = shape(s, oc);
    } else if (mode === 'shape' || mode === 'shapeMixed') {
      const [s, os] = rng.sample(CLEAR_SHAPES, 2) as [ShapeId, ShapeId];
      const colors = rng.sample(COLOR_IDS, p.count);
      const c = colors[0]!;
      same = Array.from({ length: k }, (_, i) => shape(s, mode === 'shape' ? c : colors[i]!));
      odd = shape(os, mode === 'shape' ? c : colors[k]!);
    } else if (mode === 'flip') {
      const id = rng.pick(FLIP_OK);
      same = Array.from({ length: k }, () => sprite(id));
      odd = sprite(id, true);
    } else {
      const pool = MAJORITY.filter((c) => inCategory(c).length >= k);
      const cat = rng.pick(pool);
      same = rng.sample(inCategory(cat), k).map((id) => sprite(id));
      odd = sprite(
        rng.pick(SPRITE_IDS.filter((id) => SPRITES[id].category !== cat && id !== 'star')),
      );
    }

    const { options, correctId } = toOptions(rng, odd, same);
    return {
      id: `${ODD_ID}:${seed}`,
      generatorId: ODD_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(mode === 'category' ? ODD_CATEGORY_PROMPT : ODD_PROMPT),
      visual: { kind: 'none' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: correctId },
    };
  },
  phrases() {
    return [ODD_PROMPT, ODD_CATEGORY_PROMPT];
  },
};
