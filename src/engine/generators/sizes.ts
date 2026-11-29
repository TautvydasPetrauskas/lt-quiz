import { SPRITE_IDS, SPRITES, type Sprite, type SpriteId } from '@/content/sprites';

import { capitalize, SIZE_WORDS } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams } from './helpers';

// ─── Kuris didžiausias? ──────────────────────────────────────────────────────

const SIZE_ID = 'size-order';
/**
 * Tas pats objektas keliais dydžiais (`Item.scale`), klausiama didžiausio / mažiausio.
 * Tas pats daiktavardis → aiški giminė: „Kuris obuolys didžiausias?“, „Kuri kriaušė mažiausia?“.
 *  L1 2 dydžiai, skirtumas dvigubas („didesnis / mažesnis“) · L2 3, aiškus skirtumas
 *  L3 3, artimesni · L4 4 artimi · L5 5, skiriasi ~10 %.
 * Surikiuoti nuo mažiausio (`orderSlots`) — vėliau, kai bus nauja sąveika.
 */
const SIZE_LEVELS: Record<number, { scales: number[] }> = {
  1: { scales: [0.5, 1] },
  2: { scales: [0.45, 0.7, 1] },
  3: { scales: [0.65, 0.82, 1] },
  4: { scales: [0.55, 0.7, 0.85, 1] },
  5: { scales: [0.6, 0.7, 0.8, 0.9, 1] },
};
type SizeAsk = keyof typeof SIZE_WORDS;
const sizePrompt = (id: SpriteId, ask: SizeAsk) => {
  const n = SPRITES[id].noun;
  return `${n.gender === 'f' ? 'Kuri' : 'Kuris'} ${n.nomSg} ${SIZE_WORDS[ask][n.gender]}?`;
};

export const sizeOrder: Generator = {
  id: SIZE_ID,
  skillId: 'sizes',
  title: 'Kuris didžiausias',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SIZE_LEVELS, level, SIZE_ID);
    const id = rng.pick(SPRITE_IDS);
    const big = rng.next() < 0.5;
    const ask: SizeAsk =
      p.scales.length === 2 ? (big ? 'bigger' : 'smaller') : big ? 'biggest' : 'smallest';
    const scales = rng.shuffle(p.scales);
    const want = big ? Math.max(...scales) : Math.min(...scales);
    const options: Option[] = scales.map((scale, i) => ({
      id: `s${i}`,
      item: { kind: 'sprite', sprite: id, scale },
    }));

    return {
      id: `${SIZE_ID}:${seed}`,
      generatorId: SIZE_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(sizePrompt(id, ask)),
      visual: { kind: 'none' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: `s${scales.indexOf(want)}` },
    };
  },
  phrases() {
    const asks = Object.keys(SIZE_WORDS) as SizeAsk[];
    return SPRITE_IDS.flatMap((id) => asks.map((a) => sizePrompt(id, a)));
  },
};

// ─── Kieno šešėlis? ──────────────────────────────────────────────────────────

const SHADOW_ID = 'shadow-match';
/**
 * Viršuje juodas siluetas (`silhouette` — tas pats sprite, CSS), apačioje spalvoti variantai.
 *  L1 3 variantai iš skirtingų kategorijų · L2 3 bet kokie · L3 4 bet kokie
 *  L4 4, kiek galima tos pačios kategorijos (obuolys tarp kriaušių, braškių) · L5 5, tos pačios kategorijos.
 * Su emoji placeholder'iais siluetai artimi tikriems; su sugeneruotais sprite'ais — dar aiškiau.
 */
const SHADOW_LEVELS: Record<number, { options: number; mode: 'apart' | 'any' | 'near' }> = {
  1: { options: 3, mode: 'apart' },
  2: { options: 3, mode: 'any' },
  3: { options: 4, mode: 'any' },
  4: { options: 4, mode: 'near' },
  5: { options: 5, mode: 'near' },
};
const SHADOW_PROMPT = 'Kieno čia šešėlis?';
const cat = (id: SpriteId): Sprite['category'] => SPRITES[id].category;

export const shadowMatch: Generator = {
  id: SHADOW_ID,
  skillId: 'logic',
  title: 'Kieno šešėlis',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SHADOW_LEVELS, level, SHADOW_ID);
    const target = rng.pick(SPRITE_IDS);
    const others = rng.shuffle(SPRITE_IDS.filter((id) => id !== target));
    const k = p.options - 1;
    let wrong: SpriteId[];
    if (p.mode === 'apart') {
      // po vieną iš skirtingų kategorijų, ne taikinio
      const seen = new Set([cat(target)]);
      wrong = others.filter((id) => !seen.has(cat(id)) && seen.add(cat(id))).slice(0, k);
    } else if (p.mode === 'near') {
      const near = others.filter((id) => cat(id) === cat(target));
      wrong = [...near, ...others.filter((id) => cat(id) !== cat(target))].slice(0, k);
    } else {
      wrong = others.slice(0, k);
    }
    const all = rng.shuffle([target, ...wrong]);
    const options: Option[] = all.map((id, i) => ({
      id: `h${i}`,
      item: { kind: 'sprite', sprite: id },
    }));
    const shadow: Item = { kind: 'sprite', sprite: target, silhouette: true };

    return {
      id: `${SHADOW_ID}:${seed}`,
      generatorId: SHADOW_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(SHADOW_PROMPT),
      visual: { kind: 'group', item: shadow, count: 1, layout: 'row' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: `h${all.indexOf(target)}` },
      explain: speak(`${capitalize(SPRITES[target].noun.nomSg)}!`),
    };
  },
  phrases() {
    return [SHADOW_PROMPT, ...SPRITE_IDS.map((id) => `${capitalize(SPRITES[id].noun.nomSg)}!`)];
  },
};
