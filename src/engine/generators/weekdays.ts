import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option, Speech } from '../types';
import { levelParams } from './helpers';

const ID = 'weekdays';

/**
 * „Savaitės dienos“ (`09-uzduociu-planas.md` G9, founderis 2026-12-14). Vaikas NESKAITO — todėl dienos yra
 * **vietos** savaitės juostoje: 7 spalvoti vagonėliai iš eilės nuo pirmadienio, kiekvienas visada tos pačios
 * spalvos. Paspaudus vagonėlį balsas pasako dienos pavadinimą („Trečiadienis.“) ir jis pažymimas, ✓ — atsakymas.
 * Lietuviškai dienos pavadintos skaičiais: pirma-dienis = 1, antra-dienis = 2 … penkta-dienis = 5 — todėl
 * vagonėlyje skaičius 1–7 (L1–4). L5 skaičių nebėra: vaikas skaičiuoja vietas („trečiadienis — trečias“)
 * arba paspaudęs klausosi pavadinimų.
 *
 * Klausimai: po / prieš, rytoj / vakar, poryt / užvakar, tarp. „Po sekmadienio – vėl pirmadienis“ (savaitė
 * prasideda iš naujo) — nuo L2.
 *
 * Kad nebūtų triuko „visada dešinėje nuo rodyklės“: L1 su rodykle maišo abi kryptis; nuo L2 rodyklės nėra —
 * pirma reikia rasti dieną pagal pavadinimą.
 */
type Rel = 'after' | 'before' | 'tomorrow' | 'yesterday' | 'inTwo' | 'twoAgo' | 'between';

const LEVELS: Record<
  number,
  { rels: Rel[]; marked: boolean; numbers: boolean; wrap: boolean; why: string }
> = {
  // rodyklė virš dienos, apie kurią klausiama, + skaičiai: mokomės žodžių po / prieš / rytoj / vakar
  1: {
    rels: ['after', 'tomorrow', 'before', 'yesterday'],
    marked: true,
    numbers: true,
    wrap: false,
    why: 'rodyklė, abi kryptys',
  },
  // be rodyklės: dieną reikia rasti pačiam (pirmadienis = 1…); tik „po“ ir „rytoj“ (po sekmadienio — vėl pirmadienis)
  2: {
    rels: ['after', 'tomorrow'],
    marked: false,
    numbers: true,
    wrap: true,
    why: 'rask dieną pats, į priekį',
  },
  // abi kryptys be rodyklės (prieš pirmadienį — sekmadienis)
  3: {
    rels: ['after', 'before', 'tomorrow', 'yesterday'],
    marked: false,
    numbers: true,
    wrap: true,
    why: 'abi kryptys be rodyklės',
  },
  // dviem dienom: poryt / užvakar, „tarp“
  4: {
    rels: ['inTwo', 'twoAgo', 'between', 'after', 'before'],
    marked: false,
    numbers: true,
    wrap: true,
    why: 'poryt, užvakar, tarp',
  },
  // be skaičių: tik spalvos ir vietos — skaičiuoji pats arba klausaisi pavadinimų
  5: {
    rels: ['after', 'before', 'tomorrow', 'yesterday', 'inTwo', 'twoAgo', 'between'],
    marked: false,
    numbers: false,
    wrap: true,
    why: 'be skaičių',
  },
};

/** Dienų pavadinimai: vardininkas, kilmininkas (po, tarp), galininkas (prieš). Visi vyr. g. */
export const DAYS = [
  { nom: 'pirmadienis', gen: 'pirmadienio', acc: 'pirmadienį' },
  { nom: 'antradienis', gen: 'antradienio', acc: 'antradienį' },
  { nom: 'trečiadienis', gen: 'trečiadienio', acc: 'trečiadienį' },
  { nom: 'ketvirtadienis', gen: 'ketvirtadienio', acc: 'ketvirtadienį' },
  { nom: 'penktadienis', gen: 'penktadienio', acc: 'penktadienį' },
  { nom: 'šeštadienis', gen: 'šeštadienio', acc: 'šeštadienį' },
  { nom: 'sekmadienis', gen: 'sekmadienio', acc: 'sekmadienį' },
] as const;

const cap = (s: string) => s.charAt(0).toLocaleUpperCase('lt') + s.slice(1);
const mod7 = (n: number) => ((n % 7) + 7) % 7;

/** Ką balsas pasako paspaudus dienos vagonėlį („Trečiadienis.“). */
export const dayNameSpeech = (day: number): Speech => speak(`${cap(DAYS[mod7(day)]!.nom)}.`);

const SHIFT: Record<Rel, number> = {
  after: 1,
  tomorrow: 1,
  between: 1,
  before: -1,
  yesterday: -1,
  inTwo: 2,
  twoAgo: -2,
};

/** Klausimas apie dieną `x` (0 = pirmadienis). „Tarp“: `x` — kairioji diena, `x+2` — dešinioji, atsakymas `x+1`. */
export function weekdayQuestion(rel: Rel, x: number) {
  const answer = mod7(x + SHIFT[rel]);
  const X = DAYS[x]!;
  const Y = DAYS[answer]!.nom;
  // savaitė prasidėjo iš naujo — „vėl pirmadienis“
  const again = answer === 0 && x + SHIFT[rel] > 6 ? 'vėl ' : '';
  const today = `Šiandien ${X.nom}.`;
  const q: Record<Rel, [string, string]> = {
    after: [`Kokia diena eina po ${X.gen}?`, `Po ${X.gen} – ${again}${Y}!`],
    before: [`Kokia diena eina prieš ${X.acc}?`, `Prieš ${X.acc} – ${Y}!`],
    tomorrow: [`${today} Kokia diena bus rytoj?`, `Šiandien ${X.nom}, o rytoj – ${again}${Y}!`],
    yesterday: [`${today} Kokia diena buvo vakar?`, `Šiandien ${X.nom}, o vakar buvo ${Y}!`],
    inTwo: [`${today} Kokia diena bus poryt?`, `Šiandien ${X.nom}, o poryt – ${again}${Y}!`],
    twoAgo: [`${today} Kokia diena buvo užvakar?`, `Šiandien ${X.nom}, o užvakar buvo ${Y}!`],
    between: [
      `Kokia diena eina tarp ${X.gen} ir ${DAYS[mod7(x + 2)]!.gen}?`,
      `Tarp ${X.gen} ir ${DAYS[mod7(x + 2)]!.gen} – ${Y}!`,
    ],
  };
  const [prompt, explain] = q[rel];
  // „tarp“ — be apsisukimo, jei abi dienos toje pačioje savaitėje; kitaip — x + shift už savaitės ribų
  const wraps = rel === 'between' ? x + 2 > 6 : x + SHIFT[rel] < 0 || x + SHIFT[rel] > 6;
  return { prompt, explain, answer, wraps };
}

const ALL_RELS = Object.keys(SHIFT) as Rel[];

export const weekdays: Generator = {
  id: ID,
  skillId: 'weekdays',
  title: 'Savaitės dienos',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const rel = rng.pick(p.rels);
    const xs = [0, 1, 2, 3, 4, 5, 6].filter((x) => p.wrap || !weekdayQuestion(rel, x).wraps);
    const x = rng.pick(xs);
    const q = weekdayQuestion(rel, x);

    // visos 7 dienos iš eilės — vaikas renkasi vietą juostoje (variantai — visos dienos, tikėtina klaida —
    // kaimynas kita kryptimi arba pati diena)
    const options: Option[] = DAYS.map((_, day) => ({
      id: `d${day}`,
      item: { kind: 'day', day, number: p.numbers },
    }));

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(q.prompt),
      visual: { kind: 'none' },
      interaction: {
        kind: 'choice',
        options,
        layout: 'week',
        ...(p.marked ? { marked: `d${x}` } : {}),
      },
      solution: { kind: 'choice', optionId: `d${q.answer}` },
      explain: speak(q.explain),
    };
  },
  phrases() {
    return [
      ...ALL_RELS.flatMap((rel) =>
        DAYS.flatMap((_, x) => {
          const q = weekdayQuestion(rel, x);
          return [q.prompt, q.explain];
        }),
      ),
      ...DAYS.map((_, d) => dayNameSpeech(d).text),
    ];
  },
};

/** Testams. */
export const WEEKDAY_LEVELS = LEVELS;
