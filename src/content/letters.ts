import type { SpriteId } from './sprites';

/**
 * Raidės ir skaitymas (founderis 2026-12-13, atsakymai į `07-kas-toliau.md` 3 skyriaus klausimus):
 *  - balsas sako **ir pavadinimą, ir garsą** — garsas per pavyzdinį žodį („raidę em, kaip žodyje mama“):
 *    pavienio priebalsio TTS taisyklingai neištaria, o žodžio pradžia skamba tiksliai;
 *  - **didžiosios ir mažosios** (mažosios — aukštesniuose lygiuose);
 *  - **dažniausios pirmiausia** (iš jų greitai sudaromi žodžiai), Š Ž Č Ė Ū … — vėliau;
 *  - šriftas — Nunito (kaip visa programa).
 * Ę ir Ų nėra: lietuviškas žodis jomis neprasideda (pavyzdžio nėra), jos mokomos skaitant.
 */
export type Letter = {
  upper: string;
  lower: string;
  /** kaip vadinama (TTS): „em“, „nosinė a“ */
  name: string;
  /** pavyzdinis žodis (vardininkas) — balse „kaip žodyje …“ */
  word: string;
};

/** Mokymo tvarka: dažniausios ir lengviausios pirmiausia. `LETTERS.slice(0, n)` — lygio raidės. */
export const LETTERS: Letter[] = [
  ['A', 'a', 'a', 'antis'],
  ['M', 'm', 'em', 'mama'],
  ['O', 'o', 'o', 'obuolys'],
  ['S', 's', 'es', 'saulė'],
  ['T', 't', 'tė', 'tėtis'],
  ['L', 'l', 'el', 'lapas'],
  ['I', 'i', 'i', 'indas'],
  ['U', 'u', 'u', 'uodas'],
  ['E', 'e', 'e', 'eglė'],
  ['R', 'r', 'er', 'ranka'],
  ['K', 'k', 'ka', 'katė'],
  ['P', 'p', 'pė', 'pelė'],
  ['N', 'n', 'en', 'namas'],
  ['D', 'd', 'dė', 'debesis'],
  ['V', 'v', 'vė', 'vilkas'],
  ['J', 'j', 'jot', 'jūra'],
  ['G', 'g', 'gė', 'grybas'],
  ['B', 'b', 'bė', 'bitė'],
  ['Ž', 'ž', 'žė', 'žuvis'],
  ['Š', 'š', 'eš', 'šuo'],
  ['Z', 'z', 'zė', 'zuikis'],
  ['Č', 'č', 'čė', 'česnakas'],
  ['C', 'c', 'cė', 'citrina'],
  ['Ė', 'ė', 'ė', 'ėriukas'],
  ['Ū', 'ū', 'ilgoji u', 'ūsai'],
  ['Y', 'y', 'ilgoji i', 'yla'],
  ['Į', 'į', 'nosinė i', 'įrankis'],
  ['Ą', 'ą', 'nosinė a', 'ąsotis'],
  ['H', 'h', 'ha', 'hipopotamas'],
  ['F', 'f', 'ef', 'flamingas'],
].map(([upper, lower, name, word]) => ({ upper: upper!, lower: lower!, name: name!, word: word! }));

/**
 * Panašios raidės — klaidinantys variantai aukštesniuose lygiuose (tikėtinos klaidos, `generators.md`):
 * nosinės, ilgosios, paukščiukai, veidrodinės mažosios.
 */
export const LOOKALIKES: string[][] = [
  ['A', 'Ą'],
  ['E', 'Ė'],
  ['I', 'Į', 'Y'],
  ['U', 'Ū'],
  ['S', 'Š'],
  ['Z', 'Ž'],
  ['C', 'Č'],
  ['M', 'N'],
  ['P', 'R', 'B'],
  ['O', 'D'],
  ['a', 'ą', 'o'],
  ['e', 'ė'],
  ['i', 'į', 'y', 'j', 'l'],
  ['u', 'ū', 'n'],
  ['s', 'š'],
  ['z', 'ž'],
  ['c', 'č'],
  ['m', 'n'],
  ['b', 'd', 'p'],
];

/**
 * Žodžiai skaitymui ir „Kokia raide prasideda?“ — tik turimi paveikslėliai (`SPRITES`).
 * Žodis gali skirtis nuo sprite'o daiktavardžio (KATĖ, ne katinėlis) — skaitymui kuo trumpesnis.
 * Be dvibalsių pradžioje (ch, dz, dž), kad pirma raidė = pirmas garsas.
 */
/** `syl` — skiemenys per brūkšnelį (kaip skiemenuoja darželyje / 1 kl.): „ka-tė“, „o-buo-lys“. */
export type ReadWord = { word: string; syl: string; sprite: SpriteId };
export const READ_WORDS: ReadWord[] = [
  // ≤ 4 raidės
  { word: 'mama', syl: 'ma-ma', sprite: 'mom' },
  { word: 'šuo', syl: 'šuo', sprite: 'dog' },
  { word: 'katė', syl: 'ka-tė', sprite: 'cat' },
  { word: 'lova', syl: 'lo-va', sprite: 'bed' },
  { word: 'kėdė', syl: 'kė-dė', sprite: 'chair' },
  { word: 'gėlė', syl: 'gė-lė', sprite: 'flower' },
  // 5 raidės
  { word: 'antis', syl: 'an-tis', sprite: 'duck' },
  { word: 'lapas', syl: 'la-pas', sprite: 'leaf' },
  { word: 'žuvis', syl: 'žu-vis', sprite: 'fish' },
  { word: 'višta', syl: 'viš-ta', sprite: 'hen' },
  { word: 'varlė', syl: 'var-lė', sprite: 'frog' },
  { word: 'dubuo', syl: 'du-buo', sprite: 'bowl' },
  { word: 'žiema', syl: 'žie-ma', sprite: 'winter' },
  { word: 'ruduo', syl: 'ru-duo', sprite: 'autumn' },
  // 6–7 raidės
  { word: 'grybas', syl: 'gry-bas', sprite: 'mushroom' },
  { word: 'braškė', syl: 'braš-kė', sprite: 'strawberry' },
  { word: 'mašina', syl: 'ma-ši-na', sprite: 'car' },
  { word: 'vasara', syl: 'va-sa-ra', sprite: 'summer' },
  { word: 'boružė', syl: 'bo-ru-žė', sprite: 'ladybug' },
  { word: 'bananas', syl: 'ba-na-nas', sprite: 'banana' },
  { word: 'obuolys', syl: 'o-buo-lys', sprite: 'apple' },
  { word: 'kriaušė', syl: 'kriau-šė', sprite: 'pear' },
  { word: 'kūdikis', syl: 'kū-di-kis', sprite: 'baby' },
  { word: 'močiutė', syl: 'mo-čiu-tė', sprite: 'grandma' },
  // ilgi (L5)
  { word: 'kamuolys', syl: 'ka-muo-lys', sprite: 'ball' },
  { word: 'balionas', syl: 'ba-lio-nas', sprite: 'balloon' },
  { word: 'mergaitė', syl: 'mer-gai-tė', sprite: 'girl' },
  { word: 'sausainis', syl: 'sau-sai-nis', sprite: 'cookie' },
  { word: 'saldainis', syl: 'sal-dai-nis', sprite: 'candy' },
  { word: 'kiaušinis', syl: 'kiau-ši-nis', sprite: 'egg' },
  { word: 'meškiukas', syl: 'meš-kiu-kas', sprite: 'teddy' },
  { word: 'viščiukas', syl: 'viš-čiu-kas', sprite: 'chick' },
  { word: 'žvaigždė', syl: 'žvaigž-dė', sprite: 'star' },
];

/** Paveikslėliai, kurių vaikas gali neatskirti — niekada nerodomi kartu (👩 mama ir mergaitė). */
export const CONFUSABLE: SpriteId[][] = [['mom', 'girl']];
export const confusable = (a: SpriteId, b: SpriteId) =>
  CONFUSABLE.some((g) => g.includes(a) && g.includes(b));

/**
 * Paveikslėliai, kurių pavadinimą vaikas gali pasakyti kitaip (☀️ saulė ar vasara? močiutė ar senelė?) —
 * netinka užduotims, kur žodį reikia sugalvoti iš paveikslėlio („Sudėk žodį“).
 */
export const AMBIGUOUS_NAME: SpriteId[] = [
  'summer',
  'winter',
  'autumn',
  'grandma',
  'baby',
  'girl',
  'bowl',
];

export const letterOf = (ch: string): Letter | undefined =>
  LETTERS.find((l) => l.upper === ch || l.lower === ch);
