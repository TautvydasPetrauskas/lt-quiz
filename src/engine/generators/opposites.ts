import { OPPOSITE, type Prop, PROP_ADJ, STRICT, THINGS } from '@/content/opposites';
import { SPRITES, type SpriteId } from '@/content/sprites';

import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option } from '../types';
import { levelParams } from './helpers';

/**
 * „Priešingybės“ (20 dok. #3) — priešmokyklinio programa, Kalbinis A6 „antonimai“.
 * Balsas pristato daiktą su savybe („Dramblys didelis“), vaikas randa priešingą. Klaidingi variantai — **tos pačios
 * savybės** daiktai (banginis, begemotas): visi dideli, vienas mažas — reikia suprasti žodį, ne spėti.
 * Pagyrime abu žodžiai: „Dramblys didelis, o pelė maža.“
 *
 *  L1 „Dramblys didelis. O kas mažas?“ — balsas pasako ir priešingą žodį; dramblys rodomas; 3 variantai
 *  L2 „Dramblys didelis. Rask priešingą.“ — priešingą žodį vaikas sugalvoja pats; 3 variantai
 *  L3 tas pats, 4 variantai
 *  L4 „Kas priešinga žodžiui didelis?“ — be paveikslėlio, tik žodis; 3 variantai
 *  L5 tas pats, 4 variantai
 */
const ID = 'opposites';
type Mode = 'named' | 'find' | 'word';
const LEVELS: Record<Level, { mode: Mode; options: number }> = {
  1: { mode: 'named', options: 3 },
  2: { mode: 'find', options: 3 },
  3: { mode: 'find', options: 4 },
  4: { mode: 'word', options: 3 },
  5: { mode: 'word', options: 4 },
};

const ITEMS = Object.keys(THINGS) as SpriteId[];
const has = (s: SpriteId, p: Prop) => THINGS[s]!.includes(p);
const noun = (s: SpriteId) => SPRITES[s].noun;
const adj = (s: SpriteId, p: Prop) => PROP_ADJ[p][noun(s).gender];
const cap = (x: string) => x[0]!.toUpperCase() + x.slice(1);
const intro = (s: SpriteId, p: Prop) => `${cap(noun(s).nomSg)} ${adj(s, p)}.`;

const prompt = (mode: Mode, s: SpriteId, p: Prop) =>
  mode === 'named'
    ? `${intro(s, p)} O kas ${PROP_ADJ[OPPOSITE[p]].m}?`
    : mode === 'find'
      ? `${intro(s, p)} Rask priešingą.`
      : `Kas priešinga žodžiui ${PROP_ADJ[p].m}?`;
const explain = (s: SpriteId, p: Prop, c: SpriteId) =>
  `${cap(noun(s).nomSg)} ${adj(s, p)}, o ${noun(c).nomSg} ${adj(c, OPPOSITE[p])}.`;

/** Klaidingi variantai: tos pačios savybės (ne subjektas); temperatūroje ir amžiuje — ir neutralūs. */
const distractorPool = (s: SpriteId, p: Prop) => {
  const opp = OPPOSITE[p];
  const same = ITEMS.filter((x) => x !== s && has(x, p) && !has(x, opp));
  if (STRICT.includes(p)) {
    return { same, neutral: [] as SpriteId[] };
  }
  const neutral = ITEMS.filter((x) => x !== s && !has(x, p) && !has(x, opp));
  return { same, neutral };
};

/** Visi įmanomi klausimai (subjektas, savybė, teisingas) — kiek variantų užtenka šiam lygiui. */
function questions(options: number) {
  const out: { s: SpriteId; p: Prop; c: SpriteId }[] = [];
  for (const s of ITEMS) {
    for (const p of THINGS[s]!) {
      const { same, neutral } = distractorPool(s, p);
      if (same.length + neutral.length < options - 1) {
        continue;
      }
      for (const c of ITEMS) {
        if (has(c, OPPOSITE[p]) && !has(c, p)) {
          out.push({ s, p, c });
        }
      }
    }
  }
  return out;
}

export const opposites: Generator = {
  id: ID,
  skillId: 'opposites',
  title: 'Priešingybės',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const q = rng.pick(questions(p.options));
    const { same, neutral } = distractorPool(q.s, q.p);
    // pirmiausia tos pačios savybės (spąstai), trūksta — neutralūs; žodžio režime subjektas irgi gali būti spąstas
    const traps = rng.shuffle(p.mode === 'word' ? [...same, q.s] : same);
    const wrong = [...traps, ...rng.shuffle(neutral)].slice(0, p.options - 1);
    const all = rng.shuffle([q.c, ...wrong]);
    const options: Option[] = all.map((sprite, i) => ({
      id: `o${i}`,
      item: { kind: 'sprite', sprite },
    }));
    const correct = options[all.indexOf(q.c)]!;
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt(p.mode, q.s, q.p)),
      visual:
        p.mode === 'word'
          ? { kind: 'none' }
          : { kind: 'group', item: { kind: 'sprite', sprite: q.s }, count: 1, layout: 'row' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: correct.id },
      explain: speak(explain(q.s, q.p, q.c)),
      variety: p.mode === 'word' ? `${q.p}|${q.c}` : `${q.s}|${q.p}|${q.c}`,
    };
  },
  phrases() {
    const out = new Set<string>();
    for (const { s, p, c } of questions(3)) {
      for (const mode of ['named', 'find', 'word'] as Mode[]) {
        out.add(prompt(mode, s, p));
      }
      out.add(explain(s, p, c));
    }
    return [...out];
  },
};
