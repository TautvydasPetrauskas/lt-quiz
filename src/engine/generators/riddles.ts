import { SPRITES, type SpriteId } from '@/content/sprites';

import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';
import { head } from './world';

/**
 * „Mįslės“ (20 dok. #9) — priešmokyklinio programa, Kalbinis B5 (klausosi, supranta, atsako). Balsas pasako
 * trumpą mįslę „Kas aš?“, vaikas paspaudžia paveikslėlį. Mįslės savos, aprašomosios (2 požymiai) — liaudies
 * mįslės 5-mečiui per sunkios (perkeltinė prasmė). Kiekviena mįslė tinka tik vienam savo grupės paveikslėliui.
 *
 *  L1 3 variantai iš skirtingų grupių (gyvūnas, vaisius, daiktas) — užtenka vieno žodžio
 *  L2 3 variantai, bet kurie
 *  L3 3 variantai iš tos pačios grupės — reikia išklausyti visą mįslę
 *  L4 4 iš tos pačios grupės
 *  L5 5 iš tos pačios grupės
 */
const ID = 'riddles';

type Group = 'animal' | 'fruit' | 'thing';
type Riddle = { sprite: SpriteId; group: Group; text: string };

const RIDDLES: Riddle[] = [
  { sprite: 'cow', group: 'animal', text: 'Esu didelė, sakau mū. Duodu pieno.' },
  { sprite: 'cat', group: 'animal', text: 'Turiu ūsus, sakau miau. Gaudau peles.' },
  { sprite: 'dog', group: 'animal', text: 'Saugau namus ir loju: au au!' },
  { sprite: 'hare', group: 'animal', text: 'Turiu ilgas ausis ir greitai šokinėju.' },
  { sprite: 'fox', group: 'animal', text: 'Esu ruda ir gudri, turiu purią uodegą.' },
  { sprite: 'bear', group: 'animal', text: 'Esu didelė ir ruda. Visą žiemą miegu.' },
  { sprite: 'frog', group: 'animal', text: 'Esu žalia, šokinėju ir kvarkiu.' },
  { sprite: 'hedgehog', group: 'animal', text: 'Esu mažas, o ant nugaros — daug spyglių.' },
  { sprite: 'owl', group: 'animal', text: 'Dieną miegu, o naktį skraidau ir sakau: uhu!' },
  { sprite: 'duck', group: 'animal', text: 'Plaukioju tvenkinyje, turiu plokščią snapą.' },
  { sprite: 'pig', group: 'animal', text: 'Esu rausva ir sakau: kriu kriu!' },
  { sprite: 'horse', group: 'animal', text: 'Turiu karčius ir greitai bėgu. Ant manęs jojama.' },
  { sprite: 'sheep', group: 'animal', text: 'Esu garbanota, iš mano vilnos mezga megztinius.' },
  { sprite: 'elephant', group: 'animal', text: 'Esu labai didelis ir turiu ilgą straublį.' },
  { sprite: 'giraffe', group: 'animal', text: 'Turiu labai ilgą kaklą ir valgau medžių lapus.' },
  { sprite: 'snail', group: 'animal', text: 'Nešioju namelį ant nugaros ir šliaužiu lėtai.' },
  { sprite: 'ladybug', group: 'animal', text: 'Esu maža, raudona, su juodais taškeliais.' },
  { sprite: 'bee', group: 'animal', text: 'Esu dryžuota, zyziu ir renku medų.' },
  {
    sprite: 'butterfly',
    group: 'animal',
    text: 'Turiu didelius spalvotus sparnus. Anksčiau buvau vikšras.',
  },
  { sprite: 'fish', group: 'animal', text: 'Gyvenu vandenyje, turiu pelekus ir žvynus.' },
  { sprite: 'apple', group: 'fruit', text: 'Esu apvalus, raudonas arba žalias. Augu ant obels.' },
  {
    sprite: 'banana',
    group: 'fruit',
    text: 'Esu ilgas ir geltonas. Mane labai mėgsta beždžionės.',
  },
  { sprite: 'pear', group: 'fruit', text: 'Augu ant medžio ir esu panaši į lemputę.' },
  { sprite: 'strawberry', group: 'fruit', text: 'Esu maža ir raudona, sėklytės — ant viršaus.' },
  { sprite: 'ball', group: 'thing', text: 'Esu apvalus. Mane spardo, mėto ir gaudo.' },
  { sprite: 'car', group: 'thing', text: 'Turiu keturis ratus ir vairą. Važiuoju keliu.' },
  { sprite: 'train', group: 'thing', text: 'Turiu daug vagonų ir važiuoju bėgiais.' },
  { sprite: 'boat', group: 'thing', text: 'Plaukioju ežere, mane irkluoja irklais.' },
  { sprite: 'teddy', group: 'thing', text: 'Esu minkštas žaislas, su manimi miegi lovoje.' },
  { sprite: 'bread', group: 'thing', text: 'Mane kepa krosnyje, o tu valgai su sviestu.' },
];

const LEVELS: Record<Level, { n: number; mode: 'mixed' | 'any' | 'same' }> = {
  1: { n: 3, mode: 'mixed' },
  2: { n: 3, mode: 'any' },
  3: { n: 3, mode: 'same' },
  4: { n: 4, mode: 'same' },
  5: { n: 5, mode: 'same' },
};

const ask = (r: Riddle) => `${r.text} Kas aš?`;
const answer = (r: Riddle) => `Tai ${SPRITES[r.sprite].noun.nomSg}!`;

export const riddles: Generator = {
  id: ID,
  skillId: 'riddles',
  title: 'Mįslės',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    // vaisių tik 4 — 5 variantų iš vienos grupės jiems neužtenka
    const pool = RIDDLES.filter(
      (r) => p.mode !== 'same' || RIDDLES.filter((x) => x.group === r.group).length >= p.n,
    );
    const r = rng.pick(pool);
    const rest = RIDDLES.filter((x) => x.sprite !== r.sprite);
    let others: Riddle[];
    if (p.mode === 'mixed') {
      const groups = (['animal', 'fruit', 'thing'] as Group[]).filter((g) => g !== r.group);
      others = groups.map((g) => rng.pick(rest.filter((x) => x.group === g)));
    } else if (p.mode === 'same') {
      others = rng.sample(
        rest.filter((x) => x.group === r.group),
        p.n - 1,
      );
    } else {
      others = rng.sample(rest, p.n - 1);
    }
    const ids = rng.shuffle([r, ...others].map((x) => x.sprite));
    return {
      ...head(ID, this.skillId, seed, level),
      prompt: speak(ask(r)),
      visual: { kind: 'none' },
      interaction: {
        kind: 'choice',
        options: ids.map((id) => ({ id, item: { kind: 'sprite', sprite: id } })),
      },
      solution: { kind: 'choice', optionId: r.sprite },
      explain: speak(answer(r)),
      variety: `${r.sprite}|${ids.toSorted().join(',')}`,
    };
  },
  phrases() {
    return RIDDLES.flatMap((r) => [ask(r), answer(r)]);
  },
};

/** Testams. */
export const RIDDLE_LIST = RIDDLES;
