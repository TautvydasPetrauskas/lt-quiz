import { FURNITURE, type Furniture } from '@/content/space';
import type { SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level } from '../types';
import { levelParams } from './helpers';

const ID = 'read-sentence';

/**
 * „Trumpi sakiniai“ (founderis 2026-12-14 išsirinko): parašyta „KATĖ ANT LOVOS“ — vaikas PERSKAITO ir paspaudžia
 * tinkamą paveikslėlį. Balsas sakinio nesako (kaip „Perskaityk“), pasako tik po teisingo atsakymo.
 * Kiekvienas klaidinantis variantas skiriasi 1–3 dalykais (daiktas / ANT–PO / baldas), ir taip, kad nebūtų triuko
 * „rinkis tą, kuris panašiausias į kitus“: ★★★★–★★★★★ kiekvieno požymio abi reikšmės pasitaiko po lygiai,
 * ★★–★★★ (3 variantai) rinkinys kaskart kitas.
 *  L1 3 variantai, skiriasi tik daiktas (KATĖ / ŠUO / ANTIS ant lovos) — skaitomas pirmas žodis
 *  L2 daiktas ir ANT / PO
 *  L3 ANT / PO ir baldas (LOVOS / KĖDĖS)
 *  L4 4 variantai: daiktas × ANT / PO (visi keturi deriniai)
 *  L5 mažosiomis, 4 variantai: daiktas, ANT / PO ir baldas; kitas daiktas — ta pačia raide (katė / kamuolys)
 */
type Diff = 'item' | 'rel' | 'furniture';
type P = { sets: Diff[][][]; lower: boolean; sameStart: boolean };
const LEVELS: Record<number, P> = {
  1: { sets: [[['item'], ['item']]], lower: false, sameStart: false },
  2: {
    sets: [
      [['item'], ['rel']],
      [['item'], ['item', 'rel']],
      [['rel'], ['item', 'rel']],
    ],
    lower: false,
    sameStart: false,
  },
  3: {
    sets: [
      [['rel'], ['furniture']],
      [['rel'], ['rel', 'furniture']],
      [['furniture'], ['rel', 'furniture']],
    ],
    lower: false,
    sameStart: false,
  },
  4: { sets: [[['item'], ['rel'], ['item', 'rel']]], lower: false, sameStart: false },
  5: {
    sets: [
      [['item'], ['rel', 'furniture'], ['item', 'rel', 'furniture']],
      [['rel'], ['item', 'furniture'], ['item', 'rel', 'furniture']],
      [['furniture'], ['item', 'rel'], ['item', 'rel', 'furniture']],
    ],
    lower: true,
    sameStart: true,
  },
};

/** Trumpi daiktavardžiai skaitymui (ne „katinėlis“) — tik tie, kuriuos natūralu padėti ant / po baldu. */
const NOUNS: { sprite: SpriteId; word: string }[] = [
  { sprite: 'cat', word: 'katė' },
  { sprite: 'dog', word: 'šuo' },
  { sprite: 'duck', word: 'antis' },
  { sprite: 'ball', word: 'kamuolys' },
  { sprite: 'apple', word: 'obuolys' },
  { sprite: 'teddy', word: 'meškiukas' },
  { sprite: 'car', word: 'mašina' },
];

type Rel = 'on' | 'under';
type Scene = { noun: (typeof NOUNS)[number]; rel: Rel; furniture: Furniture };

export const sentence = (s: Scene) =>
  `${s.noun.word} ${s.rel === 'on' ? `ant ${s.furniture.read.gen}` : `po ${s.furniture.read.ins}`}`;
export const READ_SENTENCE_PROMPT = 'Perskaityk. Kuris paveikslėlis tinka?';
/**
 * Klaida → paryškinamas žodis, kurį vaikas perskaitė ne taip (founderio kortelėje dažniausia — ANT / PO).
 * Jei klaidingas variantas skiriasi keliais dalykais, pirmiausia ANT / PO, tada daiktas, tada baldas.
 * Balsas žodžio nepasako (skaitymo užduotis) — tik paprašo perskaityti paryškintą.
 */
export const READ_AGAIN = 'Perskaityk paryškintą žodį dar kartą.';
const markFor = (answer: Scene, wrong: Scene): string =>
  wrong.rel !== answer.rel
    ? answer.rel === 'on'
      ? 'ant'
      : 'po'
    : wrong.noun !== answer.noun
      ? answer.noun.word
      : answer.rel === 'on'
        ? answer.furniture.read.gen
        : answer.furniture.read.ins;
export const sentenceExplain = (s: Scene) => `${capitalize(sentence(s))}!`;

const toItem = (s: Scene): Item => ({
  kind: 'scene',
  furniture: s.furniture.sprite,
  item: s.noun.sprite,
  rel: s.rel,
});

export const readSentence: Generator = {
  id: ID,
  skillId: 'reading',
  title: 'Trumpi sakiniai',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const answer: Scene = {
      noun: rng.pick(NOUNS),
      rel: rng.pick(['on', 'under'] as Rel[]),
      furniture: rng.pick(FURNITURE),
    };
    const set = rng.pick(p.sets);
    const rest = NOUNS.filter((n) => n !== answer.noun);
    const pref = p.sameStart ? rest.filter((n) => n.word[0] === answer.noun.word[0]) : [];
    const nouns = rng.shuffle(pref.length ? pref : rest);
    // L1 — kiekvienas variantas vis kitas daiktas; kitur — tas pats „kitas“ (požymiai pasiskirsto po lygiai)
    const onlyItems = set.every((d) => d.length === 1 && d[0] === 'item');
    const otherRel: Rel = answer.rel === 'on' ? 'under' : 'on';
    const otherFurniture = FURNITURE.find((f) => f !== answer.furniture)!;
    const scenes: Scene[] = [
      answer,
      ...set.map((diff, k) => ({
        noun: diff.includes('item') ? nouns[onlyItems ? k : 0]! : answer.noun,
        rel: diff.includes('rel') ? otherRel : answer.rel,
        furniture: diff.includes('furniture') ? otherFurniture : answer.furniture,
      })),
    ];
    const picked = rng.shuffle(scenes);
    const options = picked.map((s, i) => ({ id: `o${i}`, item: toItem(s) }));
    const text = sentence(answer);
    const display = (w: string) => (p.lower ? w : w.toLocaleUpperCase('lt'));
    const wrongHints = Object.fromEntries(
      options
        .filter((_, i) => picked[i] !== answer)
        .map((o) => [
          o.id,
          { say: speak(READ_AGAIN), mark: display(markFor(answer, picked[options.indexOf(o)]!)) },
        ]),
    );
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(READ_SENTENCE_PROMPT),
      variety: text,
      visual: { kind: 'word', text: display(text) },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: options[picked.indexOf(answer)]!.id },
      explain: speak(sentenceExplain(answer)),
      wrongHints,
    };
  },
  phrases() {
    const out = [READ_SENTENCE_PROMPT, READ_AGAIN];
    for (const noun of NOUNS) {
      for (const rel of ['on', 'under'] as Rel[]) {
        for (const furniture of FURNITURE) {
          out.push(sentenceExplain({ noun, rel, furniture }));
        }
      }
    }
    return out;
  },
};
