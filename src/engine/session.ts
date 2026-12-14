import { REVIEW_TOPIC, skillsForTopic, TOPIC_GENERATORS } from '@/content/catalog';

import { initialSkillState, type SkillState } from './difficulty';
import { GENERATORS, generatorsForSkill, getGenerator } from './generators';
import { createRng } from './rng';
import type { Level, Task } from './types';

/**
 * Sesija = trumpas rinkinys (default 8 užduotėlės), po kurio — šventimas ir pertrauka.
 * Užduotys generuojamos po vieną (lazy), kad kitos užduoties lygis atsižvelgtų į ką tik duotą atsakymą.
 *
 * Taisyklės (founderis 2026-11-29: „tos pačios, naujų nematau“ — įvairovė svarbiausia):
 *  - sesijoje pirmiausia **dar nerodyti šioje sesijoje** užduočių tipai (ne įgūdžiai — kitaip įgūdis su
 *    vienu tipu, pvz. „Rask skaičių“, iškrisdavo 4× dažniau nei „Sujunk taškus“);
 *  - tarp jų — **mažiausiai kartų išspręsti apskritai** (`played`), t. y. nauji tipai iškart pasirodo;
 *  - tas pats tipas ne 2 kartus iš eilės; kai tipų mažiau nei užduočių — kartojasi tolygiai;
 *  - lygis imamas iš `skillStates` (adaptyvus), naujam įgūdžiui — 1.
 */
export type SessionPlan = { topicId: string; length: number; seed: number };

export const DEFAULT_SESSION_LENGTH = 8;

export function nextTask(
  plan: SessionPlan,
  index: number,
  skillStates: Record<string, SkillState>,
  history: Task[],
  /** Kiek kartų kiekvienas tipas išspręstas apskritai (progress.played). */
  played: Record<string, number> = {},
  /** ankstesnių sesijų užduotys — tik įvairovei (mažesnis svoris nei šios sesijos) */
  recent: Task[] = [],
): Task {
  const rng = createRng(plan.seed + index * 7919);
  if (plan.topicId === REVIEW_TOPIC) {
    return reviewTask(rng, skillStates, history, played, recent);
  }
  const listed = TOPIC_GENERATORS[plan.topicId];
  const all = listed
    ? listed.map(getGenerator)
    : skillsForTopic(plan.topicId).flatMap((s) => generatorsForSkill(s.id));
  if (all.length === 0) {
    throw new Error(`Tema be užduočių: ${plan.topicId}`);
  }

  const last = history.at(-1)?.generatorId;
  const candidates = all.length > 1 ? all.filter((g) => g.id !== last) : all;
  const shown = (id: string) => history.filter((t) => t.generatorId === id).length;
  const minShown = Math.min(...candidates.map((g) => shown(g.id)));
  const fresh = candidates.filter((g) => shown(g.id) === minShown);
  const minPlayed = Math.min(...fresh.map((g) => played[g.id] ?? 0));
  const gen = rng.pick(fresh.filter((g) => (played[g.id] ?? 0) === minPlayed));

  const state = skillStates[gen.skillId] ?? initialSkillState();
  const level = clampToSupported(state.level, gen.levels);
  return pickVaried(
    history,
    recent,
    (seed) => gen.generate(seed, level),
    () => rng.int(1, 2 ** 31 - 1),
  );
}

/** Kiek variantų išbandyti, ieškant nesikartojančio klausimo (generavimas pigus). */
const VARIETY_TRIES = 80;

/**
 * Tas pats klausimas neturi kartotis (founderis 2026-11-29: „tris kartus iš eilės — kas važiuoja paskutiniame“;
 * 2026-12-14: „sujunk taškus ★★★★ — tie patys piešiniai, skiemenys — viskas kartojasi, reikia įvairovės“).
 * Lyginama ne tik balso klausimas, bet ir **kas užduotyje** (`what`): paveikslėlis, žodis, atsakymas — „Sudėk,
 * kas nupiešta.“ visada tas pats sakinys, bet žodis kitas; „Sujunk taškus nuo 5 iki 12“ ir „nuo 6 iki 13“ —
 * skirtingi sakiniai, bet ta pati katė. Iš kelių seed'ų renkamas mažiausiai kartojantis.
 */
export const taskWhat = (t: Task) =>
  t.variety ??
  t.explain?.text ??
  `${t.prompt.text}|${JSON.stringify(canon(t.visual))}|${JSON.stringify(canon(t.interaction))}`;

/** Tvarka nesvarbi (sumaišyti variantai — ta pati užduotis), `id` — irgi. */
function canon(x: unknown): unknown {
  if (Array.isArray(x)) {
    return x.map(canon).toSorted((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1));
  }
  if (x && typeof x === 'object') {
    return Object.fromEntries(
      Object.entries(x)
        .filter(([k]) => k !== 'id' && !k.endsWith('Id') && !k.endsWith('Ids'))
        .toSorted(([a], [b]) => (a < b ? -1 : 1))
        .map(([k, v]) => [k, canon(v)]),
    );
  }
  return x;
}

function pickVaried(
  history: Task[],
  recent: Task[],
  make: (seed: number) => Task,
  nextSeed: () => number,
): Task {
  const last = history.at(-1);
  // svarbiausia — turinys nesikartoja (ypač ne iš eilės); sakinys — tik antraeilis
  const score = (t: Task) =>
    (last && taskWhat(t) === taskWhat(last) ? 1000 : 0) +
    history.filter((h) => taskWhat(h) === taskWhat(t)).length * 100 +
    (last && t.prompt.text === last.prompt.text ? 10 : 0) +
    history.filter((h) => h.prompt.text === t.prompt.text).length +
    // ankstesnės sesijos: geriau kito, bet ne svarbiau nei šios sesijos įvairovė
    recent.filter((h) => taskWhat(h) === taskWhat(t)).length * 5;
  let best = make(nextSeed());
  for (let i = 1; i < VARIETY_TRIES && score(best) > 0; i++) {
    const next = make(nextSeed());
    if (score(next) < score(best)) {
      best = next;
    }
  }

  return best;
}

function clampToSupported(level: Level, supported: Level[]): Level {
  if (supported.includes(level)) {
    return level;
  }
  const lower = supported.filter((l) => l <= level);
  return (lower.length ? Math.max(...lower) : Math.min(...supported)) as Level;
}

/**
 * 🔁 Kartojimas (founderis 2026-11-30, `12-konkurentai-synthesis-dino.md`: Synthesis prie išmoktų nebegrįžta):
 * užduotys tik iš JAU ŽAISTŲ tipų (`played`); pirmiausia tie, kurių įgūdis seniausiai žaistas ir kur daugiau
 * klaidų. Sesijoje tas pats tipas — ne iš eilės ir kuo rečiau. Jei žaista < 3 tipų — visi tipai.
 */
function reviewTask(
  rng: ReturnType<typeof createRng>,
  skillStates: Record<string, SkillState>,
  history: Task[],
  played: Record<string, number>,
  recent: Task[],
): Task {
  const seen = GENERATORS.filter((g) => (played[g.id] ?? 0) > 0);
  const pool = seen.length >= 3 ? seen : GENERATORS;
  const last = history.at(-1)?.generatorId;
  const shown = (id: string) => history.filter((t) => t.generatorId === id).length;
  const candidates = pool.filter((g) => g.id !== last);
  const minShown = Math.min(...candidates.map((g) => shown(g.id)));
  const fresh = candidates.filter((g) => shown(g.id) === minShown);

  const now = Date.now();
  const priority = (skillId: string) => {
    const s = skillStates[skillId];
    if (!s || s.totalAttempts === 0) {
      return 0;
    }
    const days = s.lastPlayedAt ? (now - Date.parse(s.lastPlayedAt)) / 86_400_000 : 0;
    const errors = 1 - s.totalCorrectFirstTry / s.totalAttempts;
    return Math.min(days, 14) / 7 + errors * 2;
  };
  // trys svarbiausi — atsitiktinai vienas iš jų (kad nebūtų vis ta pati tvarka)
  // lygūs prioritetai — atsitiktine tvarka (sumaišom prieš stabilų rikiavimą)
  const top = rng
    .shuffle(fresh)
    .toSorted((a, b) => priority(b.skillId) - priority(a.skillId))
    .slice(0, 3);
  const gen = rng.pick(top);
  const level = clampToSupported(
    (skillStates[gen.skillId] ?? initialSkillState()).level,
    gen.levels,
  );
  return pickVaried(
    history,
    recent,
    (seed) => gen.generate(seed, level),
    () => rng.int(1, 2 ** 31 - 1),
  );
}
