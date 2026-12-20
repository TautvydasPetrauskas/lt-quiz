import { READ_WORDS, confusable, letterOf } from '@/content/letters';
import { FURNITURE } from '@/content/space';
import { SPRITES, type SpriteId } from '@/content/sprites';

import { startsWithPrompt } from './generators/letters';
import { countAcc, numberToWordsAccG } from './lt';
import { createRng, type Rng } from './rng';
import { speak } from './speech';
import type { Level, Speech } from './types';

/**
 * „Meškiuko lobis“ — lobių paieška namuose (Notion 2026-12-19 „Surask namuose“; prototipas kaip iškyla).
 * Vaikas išgirsta užduotį, **ieško tikrų daiktų namuose**, grįžęs atsako paveikslėliu. Trys etapai, kiekvienas
 * atidengia dalį lobio:
 *  1. skaičiai — „Surask du obuolius.“ → „Kiek bus, jei pridėsi dar vieną?“ (grupės paveikslėliais);
 *  2. raidės — „Surask daiktą, kuris prasideda raide K.“ (balsas — garsas „kė“) → „Kas prasideda raide K?“;
 *  3. erdvė — „Padėk savo žaislą po kėde.“ → „Kur dabar tavo žaislas?“ (scenos paveikslėliai).
 * Realų veiksmą patvirtina vaikas/tėvai („Radau!“); paveikslėlio atsakymą tikrina tik `checkStage`.
 * „Neturime“ — tas pats etapas su kitu daiktu (`createStage` su kitu seed).
 */

export type HuntKind = 'count' | 'letter' | 'place';
export type HuntOption =
  | { id: string; kind: 'group'; sprite: SpriteId; count: number }
  | { id: string; kind: 'sprite'; sprite: SpriteId }
  | { id: string; kind: 'scene'; furniture: SpriteId; rel: 'on' | 'under'; item: SpriteId };

/** Ką rodyti, kol vaikas ieško (be atsakymo!). */
export type HuntFindVisual =
  | { kind: 'group'; sprite: SpriteId; count: number }
  | { kind: 'letter'; value: string }
  | { kind: 'furniture'; furniture: SpriteId };

export type HuntStage = {
  kind: HuntKind;
  /** kas namuose surandama — kad „Neturime“ duotų kitą */
  thing: string;
  find: Speech;
  findVisual: HuntFindVisual;
  ask: Speech;
  options: HuntOption[];
  answer: string;
};

/**
 * Lygiai (iš „Skaičiavimo“ įgūdžio):
 *  L1 surask 1–2, pridėk 1; raidė iš 2 paveikslėlių; vieta iš 2 (ant / po)
 *  L2 2–3, pridėk 1; 3 paveikslėliai
 *  L3 2–4, pridėk 1
 *  L4–5 2–4 (L5 iki 5), pridėk 2
 */
const LEVELS: Record<Level, { find: [number, number]; add: number; options: number }> = {
  1: { find: [1, 2], add: 1, options: 2 },
  2: { find: [2, 3], add: 1, options: 3 },
  3: { find: [2, 4], add: 1, options: 3 },
  4: { find: [2, 4], add: 2, options: 3 },
  5: { find: [3, 5], add: 2, options: 3 },
};

/** Daiktai, kurių dažnai yra namuose (ir yra paveikslėlis). */
export const HUNT_COUNT_ITEMS: SpriteId[] = [
  'apple',
  'banana',
  'pear',
  'cookie',
  'egg',
  'car',
  'ball',
];
/** Raidės, kuriomis prasideda daug namų daiktų (kėdė, knyga, lova, lėkštė, batas, dubuo, stalas, mašinėlė). */
export const HUNT_LETTERS = ['K', 'M', 'L', 'S', 'B', 'D'] as const;
/** Žaislas paveikslėlyje — meškiukas (vaiko žaislas gali būti bet koks). */
const TOY: SpriteId = 'teddy';

const findCountText = (n: number, sprite: SpriteId) =>
  `Surask ${countAcc(n, SPRITES[sprite].noun)}.`;
const addText = (k: number, sprite: SpriteId) =>
  `Kiek bus, jei pridėsi dar ${numberToWordsAccG(k, SPRITES[sprite].noun.gender)}?`;
const findLetterText = (upper: string) => `Surask daiktą, kuris prasideda raide ${upper}.`;
const placeText = (f: (typeof FURNITURE)[number], rel: 'on' | 'under') =>
  `Padėk savo žaislą ${rel === 'on' ? `ant ${f.read.gen}` : `po ${f.read.ins}`}.`;
const PLACE_ASK = 'Kur dabar tavo žaislas? Surask tokį paveikslėlį.';

export const HUNT_UI = {
  intro: 'Meškiukas pametė lobį! Padėk jį surasti.',
  found: 'Šaunu! O dabar atsakyk.',
  piece: 'Radai lobio dalį!',
  done: 'Valio! Meškiuko lobis rastas!',
};

const opt = (rng: Rng, list: Omit<HuntOption, 'id'>[]): HuntOption[] =>
  rng.shuffle(list).map((o, i) => ({ ...o, id: `o${i}` }) as HuntOption);

function countStage(rng: Rng, level: Level, avoid?: string): HuntStage {
  const L = LEVELS[level];
  const sprite = rng.pick(HUNT_COUNT_ITEMS.filter((s) => s !== avoid));
  const n = rng.int(L.find[0], L.find[1]);
  const total = n + L.add;
  // tikėtinos klaidos: nepridėjo (n), pridėjo per daug (total + 1); L1 — tik dvi
  const wrong = L.options === 2 ? [n] : [n, total + 1];
  const options = opt(
    rng,
    [total, ...wrong].map((count) => ({ kind: 'group' as const, sprite, count })),
  );
  return {
    kind: 'count',
    thing: sprite,
    find: speak(findCountText(n, sprite)),
    findVisual: { kind: 'group', sprite, count: n },
    ask: speak(addText(L.add, sprite)),
    options,
    answer: options.find((o) => o.kind === 'group' && o.count === total)!.id,
  };
}

/** Paveikslėliai, kurių žodis prasideda raide (tik nedviprasmiški). */
const wordsFor = (upper: string) =>
  READ_WORDS.filter(
    (w) => w.word[0]!.toUpperCase() === upper && w.sprite !== 'bowl' && w.sprite !== 'mom',
  );

function letterStage(rng: Rng, level: Level, avoid?: string): HuntStage {
  const L = LEVELS[level];
  const upper = rng.pick(HUNT_LETTERS.filter((l) => l !== avoid && wordsFor(l).length > 0));
  const right = rng.pick(wordsFor(upper));
  const others: SpriteId[] = [];
  for (const w of rng.shuffle(READ_WORDS)) {
    if (others.length === L.options - 1) {
      break;
    }
    const first = w.word[0]!.toUpperCase();
    if (
      first !== upper &&
      w.sprite !== 'bowl' &&
      !others.some((o) => o === w.sprite || confusable(o, w.sprite)) &&
      !confusable(right.sprite, w.sprite) &&
      !others.some((o) => READ_WORDS.find((r) => r.sprite === o)?.word[0]?.toUpperCase() === first)
    ) {
      others.push(w.sprite);
    }
  }
  const options = opt(
    rng,
    [right.sprite, ...others].map((sprite) => ({ kind: 'sprite' as const, sprite })),
  );
  return {
    kind: 'letter',
    thing: upper,
    find: speak(findLetterText(upper)),
    findVisual: { kind: 'letter', value: upper },
    ask: speak(startsWithPrompt(letterOf(upper)!)),
    options,
    answer: options.find((o) => o.kind === 'sprite' && o.sprite === right.sprite)!.id,
  };
}

function placeStage(rng: Rng, level: Level, avoid?: string): HuntStage {
  const L = LEVELS[level];
  const combos = FURNITURE.flatMap((f) => (['on', 'under'] as const).map((rel) => ({ f, rel })));
  // „Neturime“ — nėra to baldo: kitas baldas (ne tik kita padėtis)
  const { f, rel } = rng.pick(combos.filter((c) => !avoid?.startsWith(`${c.f.sprite}-`)));
  const other = FURNITURE.find((x) => x.sprite !== f.sprite)!;
  const flip = rel === 'on' ? 'under' : 'on';
  const list = [
    { kind: 'scene' as const, furniture: f.sprite, rel, item: TOY },
    { kind: 'scene' as const, furniture: f.sprite, rel: flip, item: TOY },
    // L2+: ta pati vieta, kitas baldas — reikia klausytis ir baldo
    ...(L.options > 2 ? [{ kind: 'scene' as const, furniture: other.sprite, rel, item: TOY }] : []),
  ];
  const options = opt(rng, list);
  return {
    kind: 'place',
    thing: `${f.sprite}-${rel}`,
    find: speak(placeText(f, rel)),
    findVisual: { kind: 'furniture', furniture: f.sprite },
    ask: speak(PLACE_ASK),
    options,
    answer: options.find((o) => o.kind === 'scene' && o.furniture === f.sprite && o.rel === rel)!
      .id,
  };
}

const BUILD: Record<HuntKind, (rng: Rng, level: Level, avoid?: string) => HuntStage> = {
  count: countStage,
  letter: letterStage,
  place: placeStage,
};

export const HUNT_ORDER: HuntKind[] = ['count', 'letter', 'place'];

/** Vienas etapas; `avoid` — „Neturime“: kitas daiktas nei buvo. Tas pats seed → tas pats etapas. */
export function createStage(kind: HuntKind, seed: number, level: Level, avoid?: string): HuntStage {
  return BUILD[kind](createRng(seed), level, avoid);
}

export function createHunt(seed: number, level: Level): HuntStage[] {
  return HUNT_ORDER.map((k, i) => createStage(k, seed + i * 7919, level));
}

export const checkStage = (stage: HuntStage, optionId: string) => stage.answer === optionId;

export const HUNT_PHRASES: string[] = (() => {
  const out = new Set<string>(Object.values(HUNT_UI));
  for (const sprite of HUNT_COUNT_ITEMS) {
    for (let n = 1; n <= 5; n++) {
      out.add(findCountText(n, sprite));
    }
    for (const k of [1, 2]) {
      out.add(addText(k, sprite));
    }
  }
  for (const l of HUNT_LETTERS) {
    out.add(findLetterText(l));
    out.add(startsWithPrompt(letterOf(l)!));
  }
  for (const f of FURNITURE) {
    for (const rel of ['on', 'under'] as const) {
      out.add(placeText(f, rel));
    }
  }
  out.add(PLACE_ASK);
  return [...out];
})();
