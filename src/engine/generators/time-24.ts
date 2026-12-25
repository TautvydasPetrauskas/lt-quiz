import { capitalize, hourWord, nounForCount, numberToWords, type NounForms } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams, range } from './helpers';

const ID = 'time-24';

/**
 * „Laikas“ — 1 klasė, matematika (BP 1 kl. matavimai: „susieja trečią valandą po pietų su 15:00“, 18 dok.).
 * Rodyklinis laikrodis rodo tik 12 valandų, skaitmeninis — 24. Vaikas sieja abu ir sprendžia pagal paros dalį.
 *  L1 skaitmeninis 01:00–12:00 → kuris laikrodis (pilnos valandos, kaip skaičius ant ciferblato)
 *  L2 13:00–23:00 → kuris laikrodis (atimti 12; spąstai — paskutinis skaitmuo: 15 → „5“)
 *  L3 laikrodis + „Dabar vakaras.“ → kuris skaitmeninis (07:00 ar 19:00?)
 *  L4 pusvalandžiai 07:30–22:30 → kuris laikrodis
 *  L5 balsu „pusė ketvirtos po pietų“ → kuris skaitmeninis (15:30; spąstai 16:30, 03:30)
 * Pirmokas skaito pats: balsas skaitmeninio laiko nesako (kitaip neliktų ką skaityti); po atsakymo — pasako.
 * Klaidingi — tipiškos klaidos: ±1 val., paskutinis skaitmuo, 12 val. skirtumas, rodyklės sukeistos.
 */
type Mode = 'toClock' | 'context' | 'spoken';
const LEVELS: Record<number, { mode: Mode; hours: number[]; half: number }> = {
  1: { mode: 'toClock', hours: range(1, 12), half: 0 },
  2: { mode: 'toClock', hours: range(13, 23), half: 0 },
  3: {
    mode: 'context',
    hours: [...range(6, 10), ...range(13, 16), ...range(18, 23), 2, 3, 4],
    half: 0,
  },
  4: { mode: 'toClock', hours: range(7, 22), half: 1 },
  5: { mode: 'spoken', hours: [...range(6, 10), ...range(13, 22)], half: 0.5 },
};

type Part = 'morning' | 'afternoon' | 'evening' | 'night';
const partOf = (h: number): Part =>
  h >= 5 && h <= 11
    ? 'morning'
    : h >= 12 && h <= 17
      ? 'afternoon'
      : h >= 18 && h <= 21
        ? 'evening'
        : 'night';
/** „Dabar vakaras.“ (L3) */
const NOW: Record<Part, string> = {
  morning: 'Dabar rytas.',
  afternoon: 'Dabar diena.',
  evening: 'Dabar vakaras.',
  night: 'Dabar naktis.',
};
/** „septinta valanda vakaro“ (L5) */
const OF: Record<Part, string> = {
  morning: 'ryto',
  afternoon: 'po pietų',
  evening: 'vakaro',
  night: 'nakties',
};

/** 1–12 ratu: 15 → 3, 0 → 12. */
const twelve = (h: number) => ((((h - 1) % 12) + 12) % 12) + 1;
const clock = (h: number, minute = 0): Item => ({ kind: 'clock', hour: twelve(h), minute });
const digital = (h: number, minute = 0): Item => ({
  kind: 'digital',
  hour: ((h % 24) + 24) % 24,
  minute,
});

const HOUR: NounForms = { gender: 'f', nomSg: 'valanda', nomPl: 'valandos', genPl: 'valandų' };
/** „Penkiolika valandų trisdešimt minučių!“ — kaip skaitomas skaitmeninis laikas. */
const digitalSay = (h: number, m: number) =>
  `${capitalize(numberToWords(h, 'f'))} ${nounForCount(h, HOUR)}${m ? ' trisdešimt minučių' : ''}!`;
/** „septinta valanda vakaro“ / „pusė ketvirtos po pietų“ */
const spokenTime = (h: number, m: number) =>
  m
    ? `pusė ${hourWord(twelve(h + 1), 'gen')} ${OF[partOf(h)]}`
    : `${hourWord(twelve(h), 'nom')} valanda ${OF[partOf(h)]}`;

export const TO_CLOCK_PROMPT = 'Kuris laikrodis rodo tą patį laiką?';
const contextPrompt = (h: number) => `${NOW[partOf(h)]} Kiek valandų?`;
const spokenPrompt = (h: number, m: number) => `Kaip užrašyti: ${spokenTime(h, m)}?`;

const keyOf = (i: Item) =>
  i.kind === 'clock' || i.kind === 'digital' ? `${i.kind}${i.hour}:${i.minute}` : '';

/**
 * Teisingas + 2 klaidingi: `must` (būdinga klaida, jei yra) + vienas iš `rest`. Iš ±1 kaimynų imamas tik vienas —
 * abu kartu → teisingas visada vidurinis (auditas 2026-12-19).
 */
function pickOptions(rng: ReturnType<typeof createRng>, correct: Item, must: Item[], rest: Item[]) {
  const seen = new Set([keyOf(correct)]);
  const picked: Item[] = [];
  for (const w of [...rng.shuffle(must), ...rng.shuffle(rest)]) {
    if (picked.length < 2 && !seen.has(keyOf(w))) {
      seen.add(keyOf(w));
      picked.push(w);
    }
  }
  const all = rng.shuffle([correct, ...picked]);
  const options: Option[] = all.map((item, i) => ({ id: `o${i}`, item }));
  return { options, correctId: options[all.indexOf(correct)]!.id };
}

export const time24: Generator = {
  id: ID,
  skillId: 'time24',
  title: 'Laikas',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const h = rng.pick(p.hours);
    const m = rng.next() < p.half ? 30 : 0;
    const base = { id: `${ID}:${seed}`, generatorId: ID, skillId: this.skillId, level, seed };
    const explain = speak(digitalSay(h, m));

    if (p.mode === 'toClock') {
      const last = h % 10; // spąstai: 15 → „5“ (tik kai > 12 ir skaitmuo 1–9)
      const adj = clock(h + rng.pick([1, -1]), m);
      const special = [
        ...(h > 12 && last > 0 ? [clock(last, m)] : []),
        // pusvalandis: pamiršo :30; pilna: rodyklės sukeistos (12:00 sukeisti nėra ką)
        ...(m ? [clock(h, 0)] : twelve(h) < 12 ? [clock(12, twelve(h) * 5)] : []),
      ];
      const o = pickOptions(rng, clock(h, m), special.slice(0, 1), [
        adj,
        ...special.slice(1),
        clock(h + 2, m),
      ]);
      return {
        ...base,
        prompt: speak(TO_CLOCK_PROMPT),
        variety: `${h}:${m}`,
        visual: { kind: 'group', item: digital(h, m), count: 1, layout: 'row' },
        interaction: { kind: 'choice', options: o.options },
        solution: { kind: 'choice', optionId: o.correctId },
        explain,
      };
    }

    // context / spoken — atsakymas skaitmeninis; 12 val. skirtumas (07:00 ↔ 19:00) — visada, tai ir yra užduotis
    const last = h % 10;
    const o = pickOptions(
      rng,
      digital(h, m),
      [digital(h + 12, m)],
      [
        digital(h + rng.pick([1, -1]), m), // ±1; „pusė ketvirtos“ → 16:30 — tai +1
        ...(h > 12 && last > 0 ? [digital(10 + last, m)] : []), // 19 → 17 (skaitmuo „7“)
      ],
    );
    return {
      ...base,
      prompt: speak(p.mode === 'context' ? contextPrompt(h) : spokenPrompt(h, m)),
      variety: `${h}:${m}`,
      visual:
        p.mode === 'context'
          ? { kind: 'group', item: clock(h), count: 1, layout: 'row' }
          : { kind: 'none' },
      interaction: { kind: 'choice', options: o.options },
      solution: { kind: 'choice', optionId: o.correctId },
      explain,
    };
  },
  phrases() {
    const all = range(1, 23);
    return [
      TO_CLOCK_PROMPT,
      ...Object.values(NOW).flatMap((n) => [`${n} Kiek valandų?`]),
      ...all.flatMap((h) => [digitalSay(h, 0), digitalSay(h, 30)]),
      ...LEVELS[5]!.hours.flatMap((h) => [spokenPrompt(h, 0), spokenPrompt(h, 30)]),
    ];
  },
};
