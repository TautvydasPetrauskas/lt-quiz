import { SPRITE_IDS, SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option } from '../types';
import { levelParams } from './helpers';

/**
 * „Kas priekyje?“ (pratybos „Lipk aukštyn!“, „Vingrybės“ 9; founderis 2026-12-20 išsirinko) — daiktai sudėti vienas
 * ant kito, uždengia vienas kitą. Kas priekyje (matosi visas)? Kas pačiame gale (labiausiai uždengtas)?
 *
 * Vieta ekrane **nesusieta** su tvarka (atsitiktinė), todėl triuko „dešinysis visada priekyje“ nėra — reikia
 * žiūrėti, kas ką uždengia. Tvarka kaskart kita.
 *
 *  L1 2 daiktai — kas priekyje?          L2 3 daiktai — kas priekyje / gale?
 *  L3 4 daiktai — priekyje / gale         L4 4 daiktai — kas antras nuo priekio?
 *  L5 4 daiktai — sudėk nuo priekio iki galo (eilė)
 */
const ID = 'layers';
type Ask = 'front' | 'back' | 'second' | 'order';
const LEVELS: Record<Level, { n: number; asks: Ask[] }> = {
  1: { n: 2, asks: ['front'] },
  2: { n: 3, asks: ['front', 'back'] },
  3: { n: 4, asks: ['front', 'back'] },
  4: { n: 4, asks: ['second', 'front', 'back'] },
  5: { n: 4, asks: ['order'] },
};

const PROMPT: Record<Ask, string> = {
  front: 'Kas priekyje?',
  back: 'Kas pačiame gale?',
  second: 'Kas antras nuo priekio?',
  order: 'Sudėk iš eilės: pirmas tas, kuris priekyje.',
};

/**
 * Vietos aplink centrą — arti viena kitos (centrai ne toliau nei ~0,3 krūvelės — persidengia, bet galinis dar atpažįstamas), daiktas ~60 % krūvelės:
 * kiekvienas **tikrai** uždengia kitą (founderis 2026-12-20: „nesimato realiai“ — buvo per toli, testas tikrina).
 */
export const SLOTS: [number, number][] = [
  [0.37, 0.4],
  [0.63, 0.4],
  [0.39, 0.62],
  [0.62, 0.61],
  [0.5, 0.5],
];
/** Tik „pilni“ daiktai — ploni (bananas, gėlė, lapas) persidengdami beveik nieko neuždengia. */
const ITEMS: SpriteId[] = SPRITE_IDS.filter((id) =>
  [
    'apple',
    'pear',
    'cat',
    'dog',
    'duck',
    'ball',
    'teddy',
    'car',
    'cupcake',
    'cookie',
    'frog',
    'mushroom',
  ].includes(id),
);

const say = (id: SpriteId) => `${capitalize(SPRITES[id].noun.nomSg)}!`;

export const layers: Generator = {
  id: ID,
  skillId: 'layers',
  title: 'Kas priekyje?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const ask = rng.pick(p.asks);
    // tvarka: [0] — pačiame gale, paskutinis — priekyje
    const order = rng.sample(ITEMS, p.n);
    const slots = rng.sample(SLOTS, p.n);
    const items = order.map((sprite, i) => ({ sprite, x: slots[i]![0], y: slots[i]![1] }));
    const front = order.at(-1)!;
    const base = {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(PROMPT[ask]),
      visual: { kind: 'stack' as const, items },
    };

    // variantai — tie patys daiktai (atsitiktine tvarka, ne krūvelės)
    let shown = rng.shuffle(order);
    if (ask === 'order' && shown.every((x, i) => x === order.at(-1 - i))) {
      // variantai jau teisinga tvarka — tada užtektų spausti iš kairės (kaip „Kas po ko?“)
      shown = shown.toReversed();
    }
    const options: Option[] = shown.map((sprite, i) => ({
      id: `l${i}`,
      item: { kind: 'sprite', sprite },
    }));
    const idOf = (sprite: SpriteId) =>
      options.find((o) => o.item.kind === 'sprite' && o.item.sprite === sprite)!.id;

    if (ask === 'order') {
      const fromFront = order.toReversed();
      return {
        ...base,
        interaction: { kind: 'orderSlots', options },
        solution: { kind: 'order', ids: fromFront.map(idOf) },
        explain: speak(say(front)),
      };
    }
    const answer = ask === 'front' ? front : ask === 'back' ? order[0]! : order.at(-2)!;
    return {
      ...base,
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: idOf(answer) },
      explain: speak(say(answer)),
    };
  },
  phrases() {
    return [...Object.values(PROMPT), ...ITEMS.map(say)];
  },
};
