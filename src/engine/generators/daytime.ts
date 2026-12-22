import { createRng } from '../rng';
import { speak } from '../speech';
import type { DayPart, Generator, Level, Option } from '../types';
import { levelParams } from './helpers';
import { head } from './world';

/**
 * „Diena ir naktis“ (20 dok. #8) — priešmokyklinio programa, Gamtamokslinis A1 (dangaus kūnai: saulė, mėnulis,
 * žvaigždės) ir Visuomeninis C2 (laikas: paros dalys). Variantai — SVG dangus (`SkyView`): saulė teka kairėje,
 * aukštai, leidžiasi dešinėje, naktį — mėnulis ir žvaigždės.
 *
 *  L1 diena ar naktis (2 variantai): „Kada miegame?“, „Kada žaidžiame lauke?“
 *  L2 visos 4 paros dalys, 3 variantai: „Kur rytas?“, „Kada pusryčiaujame?“, „Kada saulė leidžiasi?“
 *  L3 tas pats, 4 variantai
 *  L4 eilė: „Kas būna po vakaro?“, „Kas būna prieš dieną?“ (+ kartais L3 klausimas)
 *  L5 viskas kartu, 4 variantai
 */
const ID = 'daytime';
const PARTS: DayPart[] = ['morning', 'day', 'evening', 'night'];
const NAME: Record<DayPart, { nom: string; gen: string; acc: string; loc: string }> = {
  morning: { nom: 'rytas', gen: 'ryto', acc: 'rytą', loc: 'ryte' },
  day: { nom: 'diena', gen: 'dienos', acc: 'dieną', loc: 'dieną' },
  evening: { nom: 'vakaras', gen: 'vakaro', acc: 'vakarą', loc: 'vakare' },
  night: { nom: 'naktis', gen: 'nakties', acc: 'naktį', loc: 'naktį' },
};

type Q = { ask: string; answer: DayPart; explain: string };
const where = (p: DayPart): Q => ({
  ask: `Kur ${NAME[p].nom}?`,
  answer: p,
  explain: `Čia ${NAME[p].nom}.`,
});
const when = (ask: string, answer: DayPart, doing: string): Q => ({
  ask,
  answer,
  explain: `${doing} ${NAME[answer].loc}.`,
});

/** tik „diena ar naktis“ — tarp 4 paros dalių būtų ginčytina (šviesu ir ryte) */
const DAY_NIGHT: Q[] = [
  where('day'),
  where('night'),
  when('Kada miegame?', 'night', 'Miegame'),
  when('Kada šviečia žvaigždės?', 'night', 'Žvaigždės šviečia'),
  when('Kada tamsu?', 'night', 'Tamsu'),
  when('Kada šviesu?', 'day', 'Šviesu'),
  when('Kada žaidžiame lauke?', 'day', 'Lauke žaidžiame'),
  when('Kada saulė šviečia aukštai?', 'day', 'Saulė aukštai'),
];
/** vienareikšmiški tarp visų 4 */
const ALL: Q[] = [
  ...PARTS.map(where),
  when('Kada saulė teka?', 'morning', 'Saulė teka'),
  when('Kada keliamės?', 'morning', 'Keliamės'),
  when('Kada pusryčiaujame?', 'morning', 'Pusryčiaujame'),
  when('Kada saulė šviečia aukštai?', 'day', 'Saulė aukštai'),
  when('Kada pietaujame?', 'day', 'Pietaujame'),
  when('Kada saulė leidžiasi?', 'evening', 'Saulė leidžiasi'),
  when('Kada vakarieniaujame?', 'evening', 'Vakarieniaujame'),
  when('Kada miegame?', 'night', 'Miegame'),
  when('Kada šviečia žvaigždės?', 'night', 'Žvaigždės šviečia'),
];
const next = (p: DayPart) => PARTS[(PARTS.indexOf(p) + 1) % 4]!;
const prev = (p: DayPart) => PARTS[(PARTS.indexOf(p) + 3) % 4]!;
const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);
const ORDER: Q[] = PARTS.flatMap((p) => [
  {
    ask: `Kas būna po ${NAME[p].gen}?`,
    answer: next(p),
    explain: `Po ${NAME[p].gen} — ${NAME[next(p)].nom}.`,
  },
  {
    ask: `Kas būna prieš ${NAME[p].acc}?`,
    answer: prev(p),
    explain: `${cap(NAME[prev(p)].nom)}, o tada ${NAME[p].nom}.`,
  },
]);

const LEVELS: Record<Level, { n: number; pool: Q[]; order: number }> = {
  1: { n: 2, pool: DAY_NIGHT, order: 0 },
  2: { n: 3, pool: ALL, order: 0 },
  3: { n: 4, pool: ALL, order: 0 },
  4: { n: 4, pool: ALL, order: 0.7 },
  5: { n: 4, pool: ALL, order: 0.5 },
};

const sky = (p: DayPart): Option => ({ id: p, item: { kind: 'sky', part: p } });

export const daytime: Generator = {
  id: ID,
  skillId: 'daytime',
  title: 'Diena ir naktis',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const q = rng.pick(rng.next() < p.order ? ORDER : p.pool);
    const others =
      p.n === 2
        ? [q.answer === 'day' ? 'night' : 'day']
        : rng.sample(
            PARTS.filter((x) => x !== q.answer),
            p.n - 1,
          );
    return {
      ...head(ID, this.skillId, seed, level),
      prompt: speak(q.ask),
      visual: { kind: 'none' },
      interaction: {
        kind: 'choice',
        options: rng.shuffle([q.answer, ...others] as DayPart[]).map(sky),
      },
      solution: { kind: 'choice', optionId: q.answer },
      explain: speak(q.explain),
      variety: `${q.ask}|${others.toSorted().join(',')}`,
    };
  },
  phrases() {
    return [...new Set([...DAY_NIGHT, ...ALL, ...ORDER].flatMap((q) => [q.ask, q.explain]))];
  },
};
