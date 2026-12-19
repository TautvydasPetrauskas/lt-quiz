import {
  AMBIGUOUS_NAME,
  confusable,
  LETTERS,
  LOOKALIKES,
  letterOf,
  READ_WORDS,
  type Letter,
} from '@/content/letters';

import { capitalize } from '../lt';
import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams } from './helpers';

/**
 * Raidės ir skaitymas (founderis 2026-12-13: „nėra nei vieno su skaitymu“). Trys užduotys, visos — pasirinkimas
 * iš didelių variantų (ekranui natūralu, be ilgų užuominų — pamoka iš „Bokštelio“):
 *  - „Rask raidę“: balsas — pavadinimas + žodis („Rask raidę em, kaip žodyje mama.“), vaikas randa raidę;
 *  - „Kokia raide prasideda?“: paveikslėlis → raidė (L5 atvirkščiai: raidė → paveikslėlis);
 *  - „Perskaityk“: parašytas žodis → paveikslėlis. Balsas žodžio NEPASAKO — vaikas skaito pats.
 * Kad reikėtų galvoti kaskart: aukštesniuose lygiuose klaidinantys variantai — panašios raidės (E/Ė, b/d)
 * arba žodžiai ta pačia raide (SAUSAINIS / SALDAINIS).
 */

const upper = (s: string) => s.toLocaleUpperCase('lt');
const letterItem = (value: string): Item => ({ kind: 'letter', value });
const toOptions = (items: Item[]): Option[] => items.map((item, i) => ({ id: `o${i}`, item }));

/** Klaidinantys variantai raidei `target`: pirmiau panašios (jei `lookalike`), tada atsitiktinės iš `pool`. */
function letterDistractors(
  rng: Rng,
  target: string,
  pool: string[],
  count: number,
  lookalike: boolean,
): string[] {
  const out: string[] = [];
  if (lookalike) {
    const group = LOOKALIKES.find((g) => g.includes(target)) ?? [];
    out.push(...rng.shuffle(group.filter((c) => c !== target)).slice(0, count));
  }
  for (const c of rng.shuffle(pool)) {
    if (out.length >= count) {
      break;
    }
    if (c !== target && !out.includes(c)) {
      out.push(c);
    }
  }
  return out;
}

// ─── Rask raidę ───────────────────────────────────────────────────────────────

/**
 *  L1 8 dažniausios didžiosios (A M O S T L I U), 3 variantai
 *  L2 16 didžiųjų, 4 variantai
 *  L3 visos didžiosios, panašios (E/Ė, S/Š, M/N)
 *  L4 mažosios iš 16 dažniausių
 *  L5 visos mažosios, panašios (b/d/p, i/j/l), 5 variantai
 */
const FIND_LEVELS: Record<
  number,
  { pool: number; lower: boolean; options: number; lookalike: boolean }
> = {
  1: { pool: 8, lower: false, options: 3, lookalike: false },
  2: { pool: 16, lower: false, options: 4, lookalike: false },
  3: { pool: LETTERS.length, lower: false, options: 4, lookalike: true },
  4: { pool: 16, lower: true, options: 4, lookalike: false },
  5: { pool: LETTERS.length, lower: true, options: 5, lookalike: true },
};

export const findLetterPrompt = (l: Letter, lower: boolean) =>
  `Rask ${lower ? 'mažąją ' : ''}raidę ${lower ? l.lower : l.upper}, kaip žodyje ${l.word}.`;

/** ekrane — be raidės ir žodžio (žodis išduoda pirmą raidę) */
export const FIND_LETTER_DISPLAY = 'Rask raidę.';

export const findLetter: Generator = {
  id: 'find-letter',
  skillId: 'letters',
  title: 'Rask raidę',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(FIND_LEVELS, level, this.id);
    const pool = LETTERS.slice(0, p.pool);
    const target = rng.pick(pool);
    const ch = (l: Letter) => (p.lower ? l.lower : l.upper);
    const others = letterDistractors(rng, ch(target), pool.map(ch), p.options - 1, p.lookalike);
    const options = toOptions(rng.shuffle([ch(target), ...others]).map(letterItem));
    const correct = options.find((o) => o.item.kind === 'letter' && o.item.value === ch(target))!;
    return {
      id: `${this.id}:${seed}`,
      generatorId: this.id,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(findLetterPrompt(target, p.lower)),
      display: FIND_LETTER_DISPLAY,
      variety: target.upper,
      visual: { kind: 'none' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: correct.id },
    };
  },
  phrases() {
    return LETTERS.flatMap((l) => [findLetterPrompt(l, false), findLetterPrompt(l, true)]);
  },
};

// ─── Kokia raide prasideda? ──────────────────────────────────────────────────

/**
 *  L1 trumpi žodžiai (≤ 5 raidės), didžiosios, 3 variantai
 *  L2 visi žodžiai, 4 variantai
 *  L3 + panašios raidės (Ž/Z, Š/S, K…)
 *  L4 mažosios + panašios
 *  L5 atvirkščiai: rodoma raidė — rask paveikslėlį, kuris ja prasideda (4, visi skirtingomis raidėmis)
 */
const FIRST_LEVELS: Record<
  number,
  { words: number; lower: boolean; options: number; lookalike: boolean; reverse: boolean }
> = {
  1: { words: 14, lower: false, options: 3, lookalike: false, reverse: false },
  2: { words: READ_WORDS.length, lower: false, options: 4, lookalike: false, reverse: false },
  3: { words: READ_WORDS.length, lower: false, options: 4, lookalike: true, reverse: false },
  4: { words: READ_WORDS.length, lower: true, options: 4, lookalike: true, reverse: false },
  5: { words: READ_WORDS.length, lower: false, options: 4, lookalike: false, reverse: true },
};

export const firstLetterPrompt = (word: string) => `Kokia raide prasideda žodis ${word}?`;
export const firstLetterExplain = (word: string) =>
  `${capitalize(word)} prasideda raide ${letterOf(word[0]!)!.upper}.`;
export const startsWithPrompt = (l: Letter) => `Kas prasideda raide ${l.upper}?`;
/** ekrane — be žodžio (paveikslėlis rodomas) */
export const FIRST_LETTER_DISPLAY = 'Kokia raide prasideda žodis?';

export const firstLetter: Generator = {
  id: 'first-letter',
  skillId: 'letters',
  title: 'Kokia raide prasideda?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(FIRST_LEVELS, level, this.id);
    const words = READ_WORDS.slice(0, p.words);
    const base = {
      id: `${this.id}:${seed}`,
      generatorId: this.id,
      skillId: this.skillId,
      level,
      seed,
    };

    if (p.reverse) {
      // 4 žodžiai skirtingomis pirmosiomis raidėmis; vienas iš jų — atsakymas
      const picked: typeof words = [];
      for (const w of rng.shuffle(words)) {
        if (!picked.some((x) => x.word[0] === w.word[0] || confusable(x.sprite, w.sprite))) {
          picked.push(w);
        }
        if (picked.length === p.options) {
          break;
        }
      }
      const answer = rng.pick(picked);
      const l = letterOf(answer.word[0]!)!;
      const options = toOptions(picked.map((w) => ({ kind: 'sprite', sprite: w.sprite })));
      return {
        ...base,
        prompt: speak(startsWithPrompt(l)),
        visual: {
          kind: 'group',
          item: letterItem(rng.next() < 0.5 ? l.upper : l.lower),
          count: 1,
          layout: 'row',
        },
        interaction: { kind: 'choice', options },
        solution: { kind: 'choice', optionId: options[picked.indexOf(answer)]!.id },
        explain: speak(firstLetterExplain(answer.word)),
      };
    }

    const w = rng.pick(words);
    const l = letterOf(w.word[0]!)!;
    const ch = (x: Letter) => (p.lower ? x.lower : x.upper);
    const pool = LETTERS.slice(0, 20).map(ch);
    const others = letterDistractors(rng, ch(l), pool, p.options - 1, p.lookalike);
    const options = toOptions(rng.shuffle([ch(l), ...others]).map(letterItem));
    const correct = options.find((o) => o.item.kind === 'letter' && o.item.value === ch(l))!;
    return {
      ...base,
      prompt: speak(firstLetterPrompt(w.word)),
      display: FIRST_LETTER_DISPLAY,
      visual: {
        kind: 'group',
        item: { kind: 'sprite', sprite: w.sprite },
        count: 1,
        layout: 'row',
      },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: correct.id },
      explain: speak(firstLetterExplain(w.word)),
    };
  },
  phrases() {
    const starts = [...new Set(READ_WORDS.map((w) => w.word[0]!))].map((c) =>
      startsWithPrompt(letterOf(c)!),
    );
    return [
      ...READ_WORDS.flatMap((w) => [firstLetterPrompt(w.word), firstLetterExplain(w.word)]),
      ...starts,
    ];
  },
};

// ─── Perskaityk ───────────────────────────────────────────────────────────────

/**
 *  L1 trumpiausi 8 žodžiai (MAMA, ŠUO, KATĖ … ANTIS, LAPAS), DIDŽIOSIOMIS, 3 paveikslėliai
 *  L2 + 5 raidžių (ANTIS, LAPAS)
 *  L3 + 6–7 raidžių; klaidinantys — ta pačia pirmąja raide (reikia skaityti toliau nei pirmą raidę)
 *  L4 tas pats mažosiomis raidėmis
 *  L5 ilgi žodžiai mažosiomis (sausainis / saldainis, kiaušinis / kūdikis)
 */
const READ_LEVELS: Record<
  number,
  { words: number; lower: boolean; options: number; sameStart: boolean }
> = {
  1: { words: 8, lower: false, options: 3, sameStart: false },
  2: { words: 14, lower: false, options: 3, sameStart: false },
  3: { words: 24, lower: false, options: 4, sameStart: true },
  4: { words: 24, lower: true, options: 4, sameStart: true },
  5: { words: READ_WORDS.length, lower: true, options: 4, sameStart: true },
};

export const READ_PROMPT = 'Perskaityk. Kas čia parašyta?';
export const readExplain = (word: string) => `${capitalize(word)}!`;

export const readWord: Generator = {
  id: 'read-word',
  skillId: 'reading',
  title: 'Perskaityk',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(READ_LEVELS, level, this.id);
    // L5 — tik ilgi žodžiai (paskutiniai sąraše), kitur — visi iki ribos
    const words = level === 5 ? READ_WORDS.slice(14) : READ_WORDS.slice(0, p.words);
    const answer = rng.pick(words);
    const rest = READ_WORDS.filter(
      (w) => w.sprite !== answer.sprite && !confusable(w.sprite, answer.sprite),
    );
    const same = p.sameStart ? rng.shuffle(rest.filter((w) => w.word[0] === answer.word[0])) : [];
    // godžiai: pirmiau ta pačia raide, be tarpusavyje painiojamų paveikslėlių
    const distractors: typeof rest = [];
    for (const w of [...same, ...rng.shuffle(rest.filter((x) => !same.includes(x)))]) {
      if (
        distractors.length < p.options - 1 &&
        !distractors.some((d) => confusable(d.sprite, w.sprite))
      ) {
        distractors.push(w);
      }
    }
    const picked = rng.shuffle([answer, ...distractors]);
    const options = toOptions(picked.map((w) => ({ kind: 'sprite', sprite: w.sprite })));
    return {
      id: `${this.id}:${seed}`,
      generatorId: this.id,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(READ_PROMPT),
      // ★–★★ suskaidyta skiemenimis (KA-TĖ), kaip darželyje; nuo ★★★ — visas žodis
      visual: {
        kind: 'word',
        text: (p.lower ? (s: string) => s : upper)(level <= 2 ? answer.syl : answer.word),
      },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: options[picked.indexOf(answer)]!.id },
      explain: speak(readExplain(answer.word)),
    };
  },
  phrases() {
    return [READ_PROMPT, ...READ_WORDS.map((w) => readExplain(w.word))];
  },
};

// ─── Sudėk žodį iš skiemenų ──────────────────────────────────────────────────

/**
 * Paveikslėlis + skiemenų plytelės; vaikas spaudžia skiemenis iš eilės → žodis susideda □□ vietose
 * (`orderSlots`). Balsas žodžio nesako — vaikas pats susieja paveikslėlį su skiemenimis (skaitymas).
 *  L1 dviskiemeniai (KA-TĖ, LO-VA) + 1 klaidinantis skiemuo
 *  L2 dviskiemeniai ir triskiemeniai (BA-NA-NAS) + 1 klaidinantis
 *  L3 dviskiemeniai ir triskiemeniai + 2 klaidinantys
 *  L4 mažosiomis, + 2 klaidinantys
 *  L5 tik triskiemeniai mažosiomis (ba-na-nas … sau-sai-nis), klaidinantys — iš žodžių ta pačia raide
 * Žodžiai su pasikartojančiu skiemeniu (MA-MA) ir vienaskiemeniai (ŠUO) — netinka.
 * Visada bent 1 klaidinantis: be jo 2 plytelės turi tik 2 tvarkas — arba jau sudėta, arba visada
 * atvirkščiai (founderis 2026-12-14: „pirmas skiemuo paskutinis“ — vaikas išmoktų spausti iš dešinės).
 */
const BUILD_LEVELS: Record<
  number,
  { minSyl: number; maxSyl: number; lower: boolean; extra: number; long: boolean }
> = {
  1: { minSyl: 2, maxSyl: 2, lower: false, extra: 1, long: false },
  2: { minSyl: 2, maxSyl: 3, lower: false, extra: 1, long: false },
  3: { minSyl: 2, maxSyl: 3, lower: false, extra: 2, long: false },
  4: { minSyl: 2, maxSyl: 3, lower: true, extra: 2, long: false },
  5: { minSyl: 3, maxSyl: 3, lower: true, extra: 2, long: false },
};

export const BUILD_PROMPT = 'Sudėk, kas nupiešta.';
const sylOf = (w: { syl: string }) => w.syl.split('-');
const BUILDABLE = READ_WORDS.filter((w) => {
  const s = sylOf(w);
  return s.length >= 2 && new Set(s).size === s.length && !AMBIGUOUS_NAME.includes(w.sprite);
});

export const buildWord: Generator = {
  id: 'build-word',
  skillId: 'reading',
  title: 'Sudėk žodį iš skiemenų',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(BUILD_LEVELS, level, this.id);
    const pool = BUILDABLE.filter((w) => {
      const n = sylOf(w).length;
      return n >= p.minSyl && n <= p.maxSyl && (!p.long || w.word.length >= 8);
    });
    const w = rng.pick(pool);
    const parts = sylOf(w);
    const show = (s: string) => (p.lower ? s : upper(s));

    // klaidinantys skiemenys: pirmiau iš žodžių ta pačia raide, tada bet kurie; ne tokie patys kaip žodyje
    const others = BUILDABLE.filter((x) => x !== w);
    const near = rng.shuffle(others.filter((x) => x.word[0] === w.word[0])).flatMap(sylOf);
    const far = rng.shuffle(others).flatMap(sylOf);
    const extra: string[] = [];
    for (const s of [...near, ...far]) {
      if (extra.length < p.extra && !parts.includes(s) && !extra.includes(s)) {
        extra.push(s);
      }
    }

    const tiles = parts.map((s, i) => ({ id: `s${i}`, s }));
    const extraTiles = extra.map((s, i) => ({ id: `x${i}`, s }));
    // atsitiktinė tvarka, tik ne tokia, kad žodis susidėtų spaudžiant iš eilės (iš kairės ar iš dešinės)
    const all = [...tiles, ...extraTiles];
    const trivial = (xs: typeof all) => {
      const pos = tiles.map((t) => xs.indexOf(t));
      return pos.every((p, i) => p === i) || pos.every((p, i) => p === xs.length - 1 - i);
    };
    let shuffled = rng.shuffle(all);
    for (let i = 0; i < 20 && trivial(shuffled); i++) {
      shuffled = rng.shuffle(all);
    }
    return {
      id: `${this.id}:${seed}`,
      generatorId: this.id,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(BUILD_PROMPT),
      visual: {
        kind: 'group',
        item: { kind: 'sprite', sprite: w.sprite },
        count: 1,
        layout: 'row',
      },
      interaction: {
        kind: 'orderSlots',
        options: shuffled.map((t) => ({ id: t.id, item: letterItem(show(t.s)) })),
      },
      solution: { kind: 'order', ids: tiles.map((t) => t.id) },
      explain: speak(readExplain(w.word)),
    };
  },
  phrases() {
    return [BUILD_PROMPT, ...BUILDABLE.map((w) => readExplain(w.word))];
  },
};

// ─── Skiemenys ───────────────────────────────────────────────────────────────

/**
 * „Rask skiemenį ma.“ — tarpinis žingsnis tarp raidžių ir žodžių (founderis 2026-12-13: „skaitymas nuo
 * skiemenų prasideda, kai raides žino“). Atviri skiemenys priebalsis + balsis (MA, LO, KU), kaip skiemenuoja
 * darželyje. Klaidinantys — tikėtinos klaidos: tas pats priebalsis su kitu balsiu (MO), kitas priebalsis su
 * tuo pačiu balsiu (LA), apverstas (AM), panaši raidė (ŠA / SA).
 *  L1 M S T L × A O U I, 3 variantai
 *  L2 + R K P N, + E, 4 variantai
 *  L3 + apversti (AM) klaidinantys
 *  L4 mažosiomis, + D V J G, + Ė
 *  L5 mažosiomis, + B Ž Š Z Č, + Y Ū, panašios raidės, 5 variantai
 */
const SYL_LEVELS: Record<
  number,
  { cons: number; vowels: string[]; lower: boolean; options: number; reversed: boolean }
> = {
  1: { cons: 4, vowels: ['a', 'o', 'u', 'i'], lower: false, options: 3, reversed: false },
  2: { cons: 8, vowels: ['a', 'o', 'u', 'i', 'e'], lower: false, options: 4, reversed: false },
  3: { cons: 8, vowels: ['a', 'o', 'u', 'i', 'e'], lower: false, options: 4, reversed: true },
  4: { cons: 12, vowels: ['a', 'o', 'u', 'i', 'e', 'ė'], lower: true, options: 4, reversed: true },
  5: {
    cons: 17,
    vowels: ['a', 'o', 'u', 'i', 'e', 'ė', 'y', 'ū'],
    lower: true,
    options: 5,
    reversed: true,
  },
};
const VOWELS = new Set(['a', 'ą', 'e', 'ę', 'ė', 'i', 'į', 'y', 'o', 'u', 'ų', 'ū']);
/** Priebalsiai mokymo tvarka (M S T L R K P N D V J G B Ž Š Z Č). */
export const CONSONANTS = LETTERS.map((l) => l.lower)
  .filter((c) => !VOWELS.has(c) && !['c', 'h', 'f'].includes(c))
  .slice(0, 17);

export const findSyllablePrompt = (syl: string) => `Rask skiemenį ${syl}.`;
export const SYLLABLE_DISPLAY = 'Rask skiemenį.';

export const findSyllable: Generator = {
  id: 'find-syllable',
  skillId: 'syllables',
  title: 'Skiemenys',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SYL_LEVELS, level, this.id);
    const cons = CONSONANTS.slice(0, p.cons);
    const c = rng.pick(cons);
    const v = rng.pick(p.vowels);
    const target = c + v;

    const cand: string[] = [];
    // tas pats priebalsis + kitas balsis; tas pats balsis + kitas priebalsis
    cand.push(c + rng.pick(p.vowels.filter((x) => x !== v)));
    cand.push(rng.pick(cons.filter((x) => x !== c)) + v);
    if (p.reversed) {
      cand.push(v + c);
    }
    if (level === 5) {
      const look = LOOKALIKES.find((g) => g.includes(c))?.filter((x) => x !== c && !VOWELS.has(x));
      if (look?.length) {
        cand.push(rng.pick(look) + v);
      }
    }
    while (cand.length < p.options + 2) {
      cand.push(rng.pick(cons) + rng.pick(p.vowels));
    }
    const others = [...new Set(cand.filter((x) => x !== target))].slice(0, p.options - 1);
    while (others.length < p.options - 1) {
      const x = rng.pick(cons) + rng.pick(p.vowels);
      if (x !== target && !others.includes(x)) {
        others.push(x);
      }
    }
    const show = (s: string) => (p.lower ? s : upper(s));
    const options = toOptions(rng.shuffle([target, ...others]).map((s) => letterItem(show(s))));
    const correct = options.find((o) => o.item.kind === 'letter' && o.item.value === show(target))!;
    return {
      id: `${this.id}:${seed}`,
      generatorId: this.id,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(findSyllablePrompt(target)),
      display: SYLLABLE_DISPLAY,
      variety: target,
      visual: { kind: 'none' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: correct.id },
    };
  },
  phrases() {
    const vowels = SYL_LEVELS[5]!.vowels;
    return CONSONANTS.flatMap((c) => vowels.map((v) => findSyllablePrompt(c + v)));
  },
};

// ─── Trūkstama raidė ──────────────────────────────────────────────────────────

/**
 * Pratybų „Įrašyk L raidę į tuščią vietą: _AŠAS, PI_IS“ (founderio pavyzdys `examples/06`, išsirinko 2026-12-14).
 * Paveikslėlis + žodis su □ (KA□Ė); balsas pasako žodį — vaikas klauso garsų ir randa trūkstamą raidę
 * (įtempia į □ arba paspaudžia). Kad nebūtų triuko „visada pirma raidė“: nuo L2 — bet kuri vieta.
 *  L1 trumpi žodžiai (≤ 5 raidės), trūksta PIRMOS raidės, 3 variantai, DIDŽIOSIOS
 *  L2 trumpi žodžiai, bet kuri vieta, 3 variantai
 *  L3 žodžiai iki 7 raidžių, bet kuri vieta, 4 variantai su panašiomis (E/Ė, S/Š)
 *  L4 tas pats mažosiomis
 *  L5 ilgi žodžiai mažosiomis, raidė žodžio viduryje, 4 variantai su panašiomis (b/d, i/į/y)
 */
const GAP_LEVELS: Record<
  number,
  {
    maxLen: number;
    minLen: number;
    first: boolean;
    options: number;
    lookalike: boolean;
    lower: boolean;
  }
> = {
  1: { minLen: 3, maxLen: 5, first: true, options: 3, lookalike: false, lower: false },
  2: { minLen: 3, maxLen: 5, first: false, options: 3, lookalike: false, lower: false },
  3: { minLen: 3, maxLen: 7, first: false, options: 4, lookalike: true, lower: false },
  4: { minLen: 3, maxLen: 7, first: false, options: 4, lookalike: true, lower: true },
  5: { minLen: 6, maxLen: 99, first: false, options: 4, lookalike: true, lower: true },
};

export const gapPrompt = (word: string) => `Kokios raidės trūksta? ${capitalize(word)}.`;
export const GAP_DISPLAY = 'Kokios raidės trūksta?';

export const missingLetter: Generator = {
  id: 'missing-letter',
  skillId: 'letters',
  title: 'Trūkstama raidė',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(GAP_LEVELS, level, this.id);
    const words = READ_WORDS.filter((w) => w.word.length >= p.minLen && w.word.length <= p.maxLen);
    const w = rng.pick(words);
    const show = p.lower ? (s: string) => s : upper;
    // slepiama raidė — aiškiai girdima: ne balsė šalia kitos balsės (ŽI□MA, MOČI□TĖ — „ie“, „iu“ dvibalsiai,
    // „i“ po č negirdima); L5 — ne pirma raidė (tai jau „Kokia raide prasideda?“)
    const vowel = (c: string | undefined) => !!c && 'aąeęėiįyouųū'.includes(c);
    const clear = (i: number) =>
      !!letterOf(w.word[i]!) &&
      !(vowel(w.word[i]) && (vowel(w.word[i - 1]) || vowel(w.word[i + 1])));
    const positions = p.first
      ? [0]
      : Array.from({ length: w.word.length }, (_, i) => i).filter(
          (i) => clear(i) && (level < 5 || i > 0),
        );
    const at = rng.pick(positions);
    const target = show(w.word[at]!);
    const pool = LETTERS.slice(0, 20).map((l) => show(l.lower));
    // klaidinanti raidė neturi sudaryti kito tikro žodžio (vienintelis teisingas atsakymas)
    const makes = (c: string) =>
      READ_WORDS.some(
        (x) => x.word === w.word.slice(0, at) + c.toLowerCase() + w.word.slice(at + 1),
      );
    // nosinės (ą, ę, į, ų) skamba kaip ilgosios — iš klausos neatskiriama (VASARA / VĄSARA), tad ne variantai
    const nasal = (c: string) => 'ąęįų'.includes(c.toLowerCase());
    const others = letterDistractors(
      rng,
      target,
      pool.filter((c) => !makes(c) && !nasal(c)),
      p.options + 2,
      p.lookalike,
    )
      .filter((c) => !makes(c) && !nasal(c))
      .slice(0, p.options - 1);
    const options = toOptions(rng.shuffle([target, ...others]).map(letterItem));
    const correct = options.find((o) => o.item.kind === 'letter' && o.item.value === target)!;
    const text = show(w.word);
    return {
      id: `${this.id}:${seed}`,
      generatorId: this.id,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(gapPrompt(w.word)),
      display: GAP_DISPLAY,
      variety: w.word,
      visual: {
        kind: 'gapWord',
        picture: { kind: 'sprite', sprite: w.sprite },
        before: text.slice(0, at),
        after: text.slice(at + 1),
      },
      interaction: { kind: 'dragToSlot', options },
      solution: { kind: 'dragToSlot', optionId: correct.id },
      explain: speak(readExplain(w.word)),
    };
  },
  phrases() {
    return READ_WORDS.flatMap((w) => [gapPrompt(w.word), readExplain(w.word)]);
  },
};
