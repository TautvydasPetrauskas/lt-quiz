import { SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option, Task } from '../types';
import { levelParams } from './helpers';
import { type Bin, head, sortTask } from './world';

/**
 * „Skęsta ar plūduriuoja?“ (20 dok. #4) — priešmokyklinio programa, Gamtamokslinis A3 „daiktai ir medžiagos:
 * skęsta, plūduriuoja, magnetas“. Geriausia — išbandyti namie dubenyje; ekrane vaikas spėja ir rūšiuoja.
 *
 *  L1 „Kas nuskęs vandenyje?“ — vienas iš 3, akivaizdu (akmuo tarp lapo ir kamuolio)
 *  L2 surūšiuok 4 akivaizdžius: skęsta / plūduriuoja
 *  L3 + netikėti: obuolys ir ledkalnis plūduriuoja, moneta ir raktas skęsta (rūšiuok 6 arba pasirink)
 *  L4 magnetas: „Ką pritrauks magnetas?“ — metaliniai (raktas, šaukštas, vinis, sąvaržėlė) ir ne
 *  L5 viskas kartu, 4 variantai, daugiau daiktų rūšiavime
 * Moneta į magneto užduotis neįtraukta (euro centai vieni pritraukiami, kiti ne — dviprasmiška).
 */
const ID = 'sink-float';

const SINK_EASY: SpriteId[] = ['stone', 'hammer', 'anchor'];
const FLOAT_EASY: SpriteId[] = ['leaf', 'ball', 'boat', 'feather', 'duck', 'stick'];
const SINK_HARD: SpriteId[] = [...SINK_EASY, 'key', 'coin', 'spoon', 'nail'];
const FLOAT_HARD: SpriteId[] = [...FLOAT_EASY, 'apple', 'iceberg', 'pinecone', 'balloon'];
const MAGNET_YES: SpriteId[] = ['key', 'spoon', 'nail', 'paperclip', 'hammer'];
const MAGNET_NO: SpriteId[] = ['leaf', 'ball', 'teddy', 'apple', 'stone', 'feather', 'stick'];

type Dim = 'water' | 'magnet';
const LEVELS: Record<
  Level,
  { dims: Dim[]; hard: boolean; sortShare: number; total: number; n: number }
> = {
  1: { dims: ['water'], hard: false, sortShare: 0, total: 0, n: 3 },
  2: { dims: ['water'], hard: false, sortShare: 1, total: 4, n: 3 },
  3: { dims: ['water'], hard: true, sortShare: 0.5, total: 6, n: 3 },
  4: { dims: ['magnet'], hard: true, sortShare: 0.5, total: 5, n: 3 },
  5: { dims: ['water', 'magnet'], hard: true, sortShare: 0.5, total: 7, n: 4 },
};

const nom = (s: SpriteId) => SPRITES[s].noun.nomSg;
const acc = (s: SpriteId) => SPRITES[s].noun.accSg;

const SORT_WATER = 'Kas skęsta, o kas plūduriuoja? Sudėk.';
const SORT_MAGNET = 'Ką magnetas pritrauks, o ko ne? Sudėk.';
const SORT_EXPLAIN = 'Puiku! Namie galima išbandyti.';

type Pick = { ask: string; yes: SpriteId[]; no: SpriteId[]; explain: (s: SpriteId) => string };
const picks = (dim: Dim, hard: boolean): Pick[] =>
  dim === 'water'
    ? [
        {
          ask: 'Kas nuskęs vandenyje?',
          yes: hard ? SINK_HARD : SINK_EASY,
          no: hard ? FLOAT_HARD : FLOAT_EASY,
          explain: (s) => `${capitalize(nom(s))} skęsta.`,
        },
        {
          ask: 'Kas plūduriuos vandenyje?',
          yes: hard ? FLOAT_HARD : FLOAT_EASY,
          no: hard ? SINK_HARD : SINK_EASY,
          explain: (s) => `${capitalize(nom(s))} plūduriuoja.`,
        },
      ]
    : [
        {
          ask: 'Ką pritrauks magnetas?',
          yes: MAGNET_YES,
          no: MAGNET_NO,
          explain: (s) => `Magnetas pritraukia ${acc(s)}.`,
        },
      ];

const bins = (dim: Dim, hard: boolean): Bin[] =>
  dim === 'water'
    ? [
        {
          id: 'sink',
          label: 'Skęsta.',
          icon: { kind: 'sprite', sprite: 'anchor' },
          pool: (hard ? SINK_HARD : SINK_EASY).filter((s) => s !== 'anchor'),
          ask: '',
        },
        {
          id: 'float',
          label: 'Plūduriuoja.',
          icon: { kind: 'sprite', sprite: 'boat' },
          pool: (hard ? FLOAT_HARD : FLOAT_EASY).filter((s) => s !== 'boat'),
          ask: '',
        },
      ]
    : [
        {
          id: 'yes',
          label: 'Pritrauks.',
          icon: { kind: 'sprite', sprite: 'magnet' },
          pool: MAGNET_YES,
          ask: '',
        },
        {
          id: 'no',
          label: 'Nepritrauks.',
          pool: MAGNET_NO,
          ask: '',
        },
      ];

function pickTask(rng: Rng, base: ReturnType<typeof head>, pick: Pick, n: number): Task {
  const target = rng.pick(pick.yes);
  const ids = rng.shuffle([target, ...rng.sample(pick.no, n - 1)]);
  const options: Option[] = ids.map((id) => ({ id, item: { kind: 'sprite', sprite: id } }));
  return {
    ...base,
    prompt: speak(pick.ask),
    visual: { kind: 'none' },
    interaction: { kind: 'choice', options },
    solution: { kind: 'choice', optionId: target },
    explain: speak(pick.explain(target)),
    variety: `${pick.ask}|${ids.toSorted().join(',')}`,
  };
}

export const sinkFloat: Generator = {
  id: ID,
  skillId: 'materials',
  title: 'Skęsta ar plūduriuoja?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const base = head(ID, this.skillId, seed, level);
    const dim = rng.pick(p.dims);
    if (rng.next() < p.sortShare) {
      return sortTask(
        rng,
        base,
        dim === 'water' ? SORT_WATER : SORT_MAGNET,
        bins(dim, p.hard),
        p.total,
        SORT_EXPLAIN,
      );
    }
    return pickTask(rng, base, rng.pick(picks(dim, p.hard)), p.n);
  },
  phrases() {
    const out = new Set([SORT_WATER, SORT_MAGNET, SORT_EXPLAIN]);
    for (const dim of ['water', 'magnet'] as Dim[]) {
      for (const hard of [false, true]) {
        for (const b of bins(dim, hard)) {
          out.add(b.label);
        }
        for (const pk of picks(dim, hard)) {
          out.add(pk.ask);
          for (const s of pk.yes) {
            out.add(pk.explain(s));
          }
        }
      }
    }
    return [...out];
  },
};
