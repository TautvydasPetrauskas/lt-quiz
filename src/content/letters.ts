import type { SpriteId } from './sprites';

/**
 * Raidės ir skaitymas (founderis 2026-12-13, atsakymai į `07-kas-toliau.md` 3 skyriaus klausimus):
 *  - balsas sako **garsą** ir pavyzdinį žodį („raidę mmm, kaip žodyje mama“; founderis 2026-12-18 — ne „em“),
 *    ekrane — pati raidė („Rask raidę M“);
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
  /**
   * Kaip balsas taria raidę užduotyje — **garsas**, ne pavadinimas (founderis 2026-12-18: „tegul sako M garsą“).
   * Ekrane rašoma pati raidė („Rask raidę M“), o `scripts/tts/letters.ts` prieš TTS pakeičia ją šiuo užrašu.
   * Tęsiami priebalsiai — „mmm“, sprogstamieji — su trumpu ė („tė“); Ą Į Y Ū — pavadinimu (garsu nesiskiria nuo A I).
   */
  sound: string;
};

/** Mokymo tvarka: dažniausios ir lengviausios pirmiausia. `LETTERS.slice(0, n)` — lygio raidės. */
export const LETTERS: Letter[] = [
  ['A', 'a', 'a', 'antis', 'a'],
  ['M', 'm', 'em', 'mama', 'mmm'],
  ['O', 'o', 'o', 'obuolys', 'o'],
  ['S', 's', 'es', 'saulė', 'sss'],
  ['T', 't', 'tė', 'tėtis', 'tė'],
  ['L', 'l', 'el', 'lapas', 'lll'],
  ['I', 'i', 'i', 'indas', 'i'],
  ['U', 'u', 'u', 'uodas', 'u'],
  ['E', 'e', 'e', 'eglė', 'e'],
  ['R', 'r', 'er', 'ranka', 'rrr'],
  ['K', 'k', 'ka', 'katė', 'kė'],
  ['P', 'p', 'pė', 'pelė', 'pė'],
  ['N', 'n', 'en', 'namas', 'nnn'],
  ['D', 'd', 'dė', 'debesis', 'dė'],
  ['V', 'v', 'vė', 'vilkas', 'vvv'],
  ['J', 'j', 'jot', 'jūra', 'jė'],
  ['G', 'g', 'gė', 'grybas', 'gė'],
  ['B', 'b', 'bė', 'bitė', 'bė'],
  ['Ž', 'ž', 'žė', 'žuvis', 'žžž'],
  ['Š', 'š', 'eš', 'šuo', 'ššš'],
  ['Z', 'z', 'zė', 'zuikis', 'zzz'],
  ['Č', 'č', 'čė', 'česnakas', 'čė'],
  ['C', 'c', 'cė', 'citrina', 'cė'],
  ['Ė', 'ė', 'ė', 'ėriukas', 'ė'],
  ['Ū', 'ū', 'ilgoji u', 'ūsai', 'ilgoji u'],
  ['Y', 'y', 'ilgoji i', 'yla', 'ilgoji i'],
  ['Į', 'į', 'nosinė i', 'įrankis', 'nosinė i'],
  ['Ą', 'ą', 'nosinė a', 'ąsotis', 'nosinė a'],
  ['H', 'h', 'ha', 'hipopotamas', 'hhh'],
  ['F', 'f', 'ef', 'flamingas', 'fff'],
].map(([upper, lower, name, word, sound]) => ({
  upper: upper!,
  lower: lower!,
  name: name!,
  word: word!,
  sound: sound!,
}));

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
