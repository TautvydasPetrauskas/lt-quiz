import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, WrongHint } from '../types';
import { levelParams } from './helpers';
import { READ_AGAIN } from './read-sentence';

const ID = 'sentence-end';

/**
 * „Taškas ar klaustukas?“ — 1 klasė, lietuvių kalba (founderis 2026-12-25: „pirmai klasei užduotys pagal programą“;
 * `public/kalbos-planas.html` D dalis: „palyginkite „Šuo miega.“ ir „Ar šuo miega?““). Vaikas PERSKAITO sakinį be
 * pabaigos ženklo ir parenka taško arba klaustuko ženklą; po atsakymo balsas perskaito sakinį su intonacija.
 * Triukas „klausimas prasideda Ka- / Ar-“ neveikia: ★★★★ sakiniai prasideda „Kasdien“, „Arklys“, „Kurmis“, o ★★★★★
 * „Mama žino, kur raktai.“ (klausiamasis žodis viduryje, bet sakinys — pasakojimas).
 *  L1 DIDŽIOSIOMIS, poros: „ŠUO MIEGA“ / „AR ŠUO MIEGA“
 *  L2 DIDŽIOSIOMIS, + „KAS“, „KUR“
 *  L3 mažosiomis, + „Kada“, „Kiek“, „Kodėl“, ilgesni sakiniai
 *  L4 + pasakojimai, prasidedantys kaip klausimas („Kasdien…“, „Arklys…“)
 *  L5 + klausiamasis žodis sakinio viduryje („Mama žino, kur raktai.“, „O kur tavo kepurė?“)
 */
const PAIRS = [
  'Šuo miega',
  'Katė bėga',
  'Mama namie',
  'Lyja',
  'Tėtis dirba',
  'Saulė šviečia',
  'Paukštis gieda',
  'Antis plaukia',
  'Brolis miega',
  'Sesė piešia',
];
const Q_SIMPLE = ['Kas miega', 'Kur katė', 'Kas čia', 'Kur mama', 'Kas bėga', 'Kur kamuolys'];
const S_LONGER = [
  'Šiandien šalta',
  'Mes einame į parką',
  'Mano draugas linksmas',
  'Sesė piešia namą',
  'Vakare skaitome knygą',
  'Lauke sninga',
  'Senelė kepa pyragą',
  'Mūsų šuo didelis',
];
const Q_LONGER = [
  'Kada ateis vasara',
  'Kiek tau metų',
  'Kodėl tu verki',
  'Kur mano batai',
  'Kas skambina',
  'Ar eisi į lauką',
  'Kada grįš tėtis',
  'Kiek kainuoja ledai',
];
/** Prasideda kaip klausimas (Kas-, Ar-, Kur-, Kiek-, Kada-), bet tai pasakojimas. */
const S_TRICKY = [
  'Kasdien einu į mokyklą',
  'Arklys ėda šieną',
  'Kurmis kasa urvą',
  'Kiekvienas vaikas turi kuprinę',
  'Kadagys auga miške',
  'Arbata labai karšta',
];
/** Klausiamasis žodis viduryje. */
const S_INNER = [
  'Mama žino, kur raktai',
  'Aš nežinau, kas ten',
  'Tėtis klausia, kiek valandų',
  'Sesė mato, kur katinas',
  'Močiutė pasakė, kada atvažiuos',
];
const Q_INNER = ['O kur tavo kepurė', 'Tai kas čia', 'O kodėl tu juokiesi', 'O ar tu ateisi'];

type Pool = { s: string[]; q: string[]; upper: boolean };
const ar = (x: string) => `Ar ${x.charAt(0).toLocaleLowerCase('lt')}${x.slice(1)}`;
const LEVELS: Record<number, Pool> = {
  1: { s: PAIRS, q: PAIRS.map(ar), upper: true },
  2: { s: PAIRS, q: [...PAIRS.map(ar), ...Q_SIMPLE], upper: true },
  3: { s: S_LONGER, q: Q_LONGER, upper: false },
  4: { s: [...S_LONGER.slice(0, 4), ...S_TRICKY], q: Q_LONGER, upper: false },
  5: {
    s: [...S_TRICKY.slice(0, 3), ...S_INNER],
    q: [...Q_LONGER.slice(0, 4), ...Q_INNER],
    upper: false,
  },
};

export const SENTENCE_END_PROMPT = 'Perskaityk. Ko trūksta sakinio gale: taško ar klaustuko?';
/** Ekrane — vieta ženklui. */
const GAP = '▢';

export const sentenceEnd: Generator = {
  id: ID,
  skillId: 'sentence',
  title: 'Taškas ar klaustukas?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const question = rng.next() < 0.5;
    const text = rng.pick(question ? p.q : p.s);
    const mark = question ? '?' : '.';
    const shown = p.upper ? text.toLocaleUpperCase('lt') : text;
    const options = rng
      .shuffle(['.', '?'])
      .map((value, i) => ({ id: `o${i}`, item: { kind: 'letter' as const, value } }));
    const wrong = options.find((o) => o.item.value !== mark)!;
    // užuomina: paryškinamas žodis, nuo kurio priklauso atsakymas (klausiamasis arba „apgaulingas“ pirmas žodis)
    const words = shown.split(' ');
    const keyWord = question
      ? words.find((w) => /^(ar|kas|kur|kada|kiek|kodėl)$/iu.test(w))
      : S_INNER.includes(text)
        ? undefined
        : words[0];
    const wrongHints: Record<string, WrongHint> | undefined = keyWord
      ? { [wrong.id]: { say: speak(READ_AGAIN), mark: keyWord } }
      : undefined;
    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(SENTENCE_END_PROMPT),
      variety: text,
      visual: { kind: 'word', text: `${shown} ${GAP}` },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: options.find((o) => o.item.value === mark)!.id },
      explain: speak(`${text}${mark}`),
      ...(wrongHints ? { wrongHints } : {}),
    };
  },
  phrases() {
    const out = [SENTENCE_END_PROMPT, READ_AGAIN];
    for (const p of Object.values(LEVELS)) {
      out.push(...p.s.map((x) => `${x}.`), ...p.q.map((x) => `${x}?`));
    }
    return [...new Set(out)];
  },
};
