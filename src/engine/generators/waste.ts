import { SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option, WasteBin } from '../types';
import { levelParams } from './helpers';
import { type Bin, head, sortTask } from './world';

/**
 * „Kur išmesti?“ (20 dok. #5) — priešmokyklinio programa, Gamtamokslinis C3 „tausojimas, atliekų rūšiavimas“.
 * Konteineriai spalvoti kaip Lietuvoje (popierius — mėlynas, plastikas — geltonas, stiklas — žalias, maisto atliekos —
 * rudas) su ženklu priekyje (`WasteBinView`). Pusė užduočių — rūšiavimas, pusė — „Kur išmesti laikraštį?“.
 *
 *  L1 2 konteineriai: popierius, plastikas; 4 šiukšlės
 *  L2 + stiklas; 5
 *  L3 + maisto atliekos; 6
 *  L4 4 konteineriai, 7 šiukšlės
 *  L5 4 konteineriai, 8
 */
const ID = 'waste-sort';

const POOL: Record<WasteBin, SpriteId[]> = {
  paper: ['newspaper', 'cardboard', 'notebook'],
  plastic: ['plasticbottle', 'yogurt', 'plasticbag'],
  glass: ['glassbottle', 'jar'],
  food: ['bananapeel', 'applecore', 'eggshell'],
};
const ORDER: WasteBin[] = ['paper', 'plastic', 'glass', 'food'];
const LABEL: Record<WasteBin, string> = {
  paper: 'Popierius.',
  plastic: 'Plastikas.',
  glass: 'Stiklas.',
  food: 'Maisto atliekos.',
};
/** „Į popieriaus konteinerį“ — kilmininkas */
const INTO: Record<WasteBin, string> = {
  paper: 'į popieriaus konteinerį',
  plastic: 'į plastiko konteinerį',
  glass: 'į stiklo konteinerį',
  food: 'į maisto atliekų konteinerį',
};

const LEVELS: Record<Level, { bins: number; total: number }> = {
  1: { bins: 2, total: 4 },
  2: { bins: 3, total: 5 },
  3: { bins: 4, total: 6 },
  4: { bins: 4, total: 7 },
  5: { bins: 4, total: 8 },
};

const SORT = 'Surūšiuok šiukšles į konteinerius.';
const SORT_EXPLAIN = 'Puiku! Taip saugome gamtą.';
const ask = (s: SpriteId) => `Kur išmesti ${SPRITES[s].noun.accSg}?`;
const explain = (s: SpriteId, b: WasteBin) => `${capitalize(SPRITES[s].noun.nomSg)} — ${INTO[b]}.`;
const binOf = (s: SpriteId) => ORDER.find((b) => POOL[b].includes(s))!;

export const wasteSort: Generator = {
  id: ID,
  skillId: 'waste',
  title: 'Kur išmesti?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const base = head(ID, this.skillId, seed, level);
    const used = ORDER.slice(0, p.bins);
    if (rng.next() < 0.5) {
      const bins: Bin[] = used.map((b) => ({
        id: b,
        label: LABEL[b],
        icon: { kind: 'wasteBin', bin: b },
        pool: POOL[b],
        ask: '',
      }));
      return sortTask(rng, base, SORT, bins, p.total, SORT_EXPLAIN);
    }
    // „Kur išmesti laikraštį?“ — paspausk konteinerį
    const item = rng.pick(used.flatMap((b) => POOL[b]));
    const options: Option[] = rng
      .shuffle(used)
      .map((b) => ({ id: b, item: { kind: 'wasteBin', bin: b } }));
    return {
      ...base,
      prompt: speak(ask(item)),
      visual: { kind: 'group', item: { kind: 'sprite', sprite: item }, count: 1, layout: 'row' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: binOf(item) },
      explain: speak(explain(item, binOf(item))),
      variety: `${item}|${used.length}`,
    };
  },
  phrases() {
    const all = ORDER.flatMap((b) => POOL[b]);
    return [
      SORT,
      SORT_EXPLAIN,
      ...ORDER.map((b) => LABEL[b]),
      ...all.map(ask),
      ...all.map((s) => explain(s, binOf(s))),
    ];
  },
};
