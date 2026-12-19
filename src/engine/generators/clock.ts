import { capitalize, hourWord } from '../lt';
import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams, num, range } from './helpers';

const ID = 'clock';

/**
 * Laikrodis (`09-uzduociu-planas.md` G5, iš gyvenimo). Rodyklinis laikrodis piešiamas SVG (tikslumui).
 * Rūšys:
 *  - `find`  — „Kuris laikrodis rodo trečią valandą?“ — 3 laikrodžiai;
 *  - `read`  — laikrodis + „Kiek valandų rodo laikrodis?“ — 3 skaičiai (tik pilnos valandos);
 *  - `later` — laikrodis + „Kokia valanda bus po dviejų valandų?“ — reikia perskaityti IR pridėti.
 * Klaidingi variantai — tipiškos klaidos: rodyklės sukeistos (trumpoji ant 12, ilgoji ant 3),
 * ±1 valanda, „pusė ketvirtos“ supainiota su 4:30 (vaikai skaito didesnį skaičių).
 *  L1 find, pilnos, atsitiktiniai kiti laikai · L2 find/read, pilnos, tipiškos klaidos
 *  L3 + pusvalandžiai (find) · L4 find/read, pilnos ir pusės · L5 later (+1…+3 val.) ir pusės.
 */
type Mode = 'find' | 'read' | 'later';
const LEVELS: Record<number, { modes: Mode[]; half: number; tricky: boolean }> = {
  1: { modes: ['find'], half: 0, tricky: false },
  2: { modes: ['find', 'read'], half: 0, tricky: true },
  3: { modes: ['find'], half: 0.6, tricky: true },
  4: { modes: ['find', 'read'], half: 0.5, tricky: true },
  5: { modes: ['later', 'later', 'find'], half: 0.5, tricky: true },
};

/** 1–12 ratu: 13 → 1, 0 → 12. */
const wrap = (n: number) => ((((n - 1) % 12) + 12) % 12) + 1;
const clock = (hour: number, minute = 0): Item => ({ kind: 'clock', hour: wrap(hour), minute });

/** „trečią valandą“ / „pusę ketvirtos“ (galininkas — po „rodo“). */
const timeAcc = (h: number, half: boolean) =>
  half ? `pusę ${hourWord(wrap(h + 1), 'gen')}` : `${hourWord(h, 'acc')} valandą`;
/** „Trečia valanda!“ / „Pusė ketvirtos!“ */
const timeNom = (h: number, half: boolean) =>
  half ? `Pusė ${hourWord(wrap(h + 1), 'gen')}!` : `${capitalize(hourWord(h, 'nom'))} valanda!`;
const AFTER = ['', 'po vienos valandos', 'po dviejų valandų', 'po trijų valandų'];

const findPrompt = (h: number, half: boolean) => `Kuris laikrodis rodo ${timeAcc(h, half)}?`;
const READ_PROMPT = 'Kiek valandų rodo laikrodis?';
const laterPrompt = (k: number) => `Kokia valanda bus ${AFTER[k]}?`;
const laterExplain = (h: number) => `Bus ${hourWord(h, 'nom')} valanda!`;

const key = (i: Item) => (i.kind === 'clock' ? `${i.hour}:${i.minute}` : '');

/** Teisingas + 2 skirtingi klaidingi, sumaišyti. */
function options(rng: Rng, correct: Item, wrong: Item[]): { options: Option[]; correctId: string } {
  const seen = new Set([key(correct)]);
  const picked: Item[] = [];
  for (const w of rng.shuffle(wrong)) {
    if (picked.length < 2 && !seen.has(key(w))) {
      seen.add(key(w));
      picked.push(w);
    }
  }
  const all = rng.shuffle([correct, ...picked]);
  const opts = all.map((item, i) => ({ id: `o${i}`, item }));
  return { options: opts, correctId: opts[all.indexOf(correct)]!.id };
}

/** Skaičių variantai valandai (1–12 ratu), teisingas + 2 tipiškos klaidos. */
function hourOptions(rng: Rng, correct: number, near: number[]) {
  // tik vienas iš ±1 kaimynų — abu kartu → teisingas visada vidurinis (auditas 2026-12-19);
  // atsarginiai ±2 — jei tipiškos klaidos sutampa (pvz. +1 val.: „dabar“ = atsakymas − 1)
  const adjacent = new Set([wrap(correct + 1), wrap(correct - 1)]);
  let adjTaken = false;
  const wrong = rng.shuffle(near.map(wrap)).filter((v) => {
    if (!adjacent.has(v)) {
      return true;
    }
    const keep = !adjTaken;
    adjTaken = true;
    return keep;
  });
  const fallback = rng.shuffle([wrap(correct + 2), wrap(correct - 2)]);
  const values = [...new Set([correct, ...wrong, ...fallback])].slice(0, 3);
  const all = rng.shuffle(values);
  const opts = all.map((v, i) => ({ id: `o${i}`, item: num(v) }));
  return { options: opts, correctId: opts[all.indexOf(correct)]!.id };
}

export const clockGen: Generator = {
  id: ID,
  skillId: 'time',
  title: 'Laikrodis',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const mode = rng.pick(p.modes);
    const h = rng.int(1, 12);
    const half = mode !== 'later' && mode !== 'read' && rng.next() < p.half;
    const base = { id: `${ID}:${seed}`, generatorId: ID, skillId: this.skillId, level, seed };

    if (mode === 'find') {
      const correct = clock(h, half ? 30 : 0);
      const wrong = half
        ? [clock(h + 1, 30), clock(h, 0), clock(h + 1, 0)]
        : p.tricky
          ? [clock(12, (h % 12) * 5), clock(h + 1), clock(h - 1)]
          : rng
              .sample(
                range(1, 12).filter((x) => Math.abs(x - h) >= 2),
                2,
              )
              .map((x) => clock(x));
      const o = options(rng, correct, wrong);
      return {
        ...base,
        prompt: speak(findPrompt(h, half)),
        visual: { kind: 'none' },
        interaction: { kind: 'choice', options: o.options },
        solution: { kind: 'choice', optionId: o.correctId },
        explain: speak(timeNom(h, half)),
      };
    }

    const shown = { kind: 'group', item: clock(h), count: 1, layout: 'row' } as const;
    if (mode === 'read') {
      const o = hourOptions(rng, h, [12, h + 1, h - 1]);
      return {
        ...base,
        prompt: speak(READ_PROMPT),
        visual: shown,
        interaction: { kind: 'choice', options: o.options },
        solution: { kind: 'choice', optionId: o.correctId },
        explain: speak(timeNom(h, false)),
      };
    }

    const k = rng.int(1, 3);
    const answer = wrap(h + k);
    // klaidos: suskaičiuota ±1, arba pasakyta, kiek rodo dabar
    const o = hourOptions(rng, answer, [answer + 1, answer - 1, h]);
    return {
      ...base,
      prompt: speak(laterPrompt(k)),
      visual: shown,
      interaction: { kind: 'choice', options: o.options },
      solution: { kind: 'choice', optionId: o.correctId },
      explain: speak(laterExplain(answer)),
    };
  },
  phrases() {
    const hours = range(1, 12);
    return [
      READ_PROMPT,
      ...[1, 2, 3].map(laterPrompt),
      ...hours.flatMap((h) => [
        findPrompt(h, false),
        findPrompt(h, true),
        timeNom(h, false),
        timeNom(h, true),
        laterExplain(h),
      ]),
    ];
  },
};
