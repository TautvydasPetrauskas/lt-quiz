/**
 * Tikslų lipdukų lenta — gryna logika (be React, be IndexedDB).
 *
 * Kaip veikia (tyrimas — docs/product/14-tikslai.md):
 * - Tikslas = surinkti N lipdukų (ne „N dienų iš eilės“). Praleista diena nieko neatima — jokių serijų,
 *   jokių raudonų ✕ (CDC, NICE: lipdukų niekada neatimam).
 * - Vienas lipdukas per dieną kiekvienam tikslui. Lipdukas priklijuojamas prie tos dienos (data po juo).
 * - Vaikas klijuoja šiandien ir už vakar (`openDays`); senesnes pamirštas dienas pataiso tėvai.
 * - Tėvai gali pasirinkti pradžios dieną praeityje ir priklijuoti lipdukus už praėjusias dienas
 *   (founderis 2026-12-21: „pasirenku kada pradėta, o ne pradedu nuo šiandien į priekį“).
 * - Tėvai gali pažymėti dieną „neįvykdyta“ (`missed`) — lipdukas nepridedamas, bet tikslas tęsiasi, nieko
 *   nenunulina (founderis 2026-12-21: „pažymėti, kad vieną dieną neįvykdžiau, ir toliau vykdyti“).
 * - Daugiausia MAX_ACTIVE aktyvių tikslų (4–7 m. vaikui geriausia 1, daugiausia 3).
 */

/** Vietinė data „YYYY-MM-DD“ (ne UTC — kad vidurnaktis būtų vaiko vidurnaktis). */
export type DayKey = string;

export type Goal = {
  v: 1;
  id: string;
  /** šablonas (`content/goals.ts`) — iš jo balsas ir pagyrimas; null — savas tikslas */
  templateId: string | null;
  /** tėvams (ekrane mažai); vaikui — ikona + balsas */
  title: string;
  icon: string;
  /** kiek lipdukų iki tikslo */
  days: number;
  /** prizas (nebūtinas): šablonas iš `content/goals.ts` arba savas tekstas */
  prize: { id: string | null; icon: string; title: string } | null;
  startDay: DayKey;
  /** diena → lipduko id */
  marks: Record<DayKey, string>;
  /** tėvų pažymėtos „neįvykdyta“ dienos (be lipduko; tikslas tęsiasi) */
  missed: DayKey[];
  createdAt: number;
  /** kada surinktas paskutinis lipdukas */
  completedAt: number | null;
  /** tėvai paslėpė (prizas įteiktas / nebeaktualu) — vaikas nebemato */
  archived: boolean;
  /**
   * Ankstesni bandymai — tėvai paspaudė „Nepavyko – iš naujo“ (founderis 2026-12-20: „reikia nunulinti, nes
   * nebuvo sausa“). Lipdukai nedingsta be pėdsakų: geriausias bandymas — vaiko **rekordas**.
   */
  tries: { end: DayKey; count: number }[];
};

export const MAX_ACTIVE = 3;
/** Tyrimas: 4–5 m. ~5 lipdukai iki prizo; ilgesni — tik po pirmos sėkmės. */
export const DAY_OPTIONS = [3, 5, 7, 10, 14, 21] as const;
export const DEFAULT_DAYS = 5;
export const MAX_DAYS = 30;

const pad = (n: number) => String(n).padStart(2, '0');

export function dayKey(d: Date): DayKey {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function parseDay(key: DayKey): Date {
  const [y = 1970, m = 1, d = 1] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key: DayKey, n: number): DayKey {
  const d = parseDay(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

/** Dienų skirtumas b − a (vasaros laiko perėjimas neiškreipia — apvalinama). */
export function daysBetween(a: DayKey, b: DayKey): number {
  return Math.round((parseDay(b).getTime() - parseDay(a).getTime()) / 86_400_000);
}

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

export type NewGoalInput = {
  id: string;
  templateId: string | null;
  title: string;
  icon: string;
  days: number;
  prize: Goal['prize'];
  /** pradžios diena (ne vėlesnė nei šiandien); nenurodyta — šiandien */
  startDay?: DayKey;
};

export function createGoal(input: NewGoalInput, today: DayKey, now: number): Goal {
  const { startDay, ...rest } = input;
  return {
    v: 1,
    ...rest,
    title: input.title.trim(),
    days: clampDays(input.days),
    startDay: startDay && DAY_RE.test(startDay) && startDay < today ? startDay : today,
    marks: {},
    missed: [],
    createdAt: now,
    completedAt: null,
    archived: false,
    tries: [],
  };
}

export function clampDays(n: number): number {
  return Math.min(MAX_DAYS, Math.max(1, Math.round(Number.isFinite(n) ? n : DEFAULT_DAYS)));
}

/** Lipdukai chronologine tvarka (lentoje — iš eilės, kaip klijuota). */
export function stickers(goal: Goal): { day: DayKey; sticker: string }[] {
  return Object.entries(goal.marks)
    .toSorted(([a], [b]) => a.localeCompare(b))
    .map(([day, sticker]) => ({ day, sticker }));
}

export type BoardDay = { day: DayKey; sticker: string | null; missed: boolean };
/** Tiek paskutinių dienų rodoma (vaiko lentoje ir tėvų zonoje vienodai). */
export const MAX_DAYS_SHOWN = 42;

/**
 * Dienos nuo pradžios iki šiandien — tos pačios kaip tėvų zonoje (founderis 2026-12-21: „kad vienodai būtų…
 * kur sekmadienis?“): lipdukas, „neįvykdyta“ arba tuščia (praleista) diena, su data.
 * Lipdukai ateities dienomis neklijuojami, bet jei tokių būtų — irgi rodomi (nedingsta).
 */
export function boardDays(goal: Goal, today: DayKey): BoardDay[] {
  const span = Math.min(MAX_DAYS_SHOWN, Math.max(0, daysBetween(goal.startDay, today)) + 1);
  const days = new Set(Array.from({ length: span }, (_, i) => addDays(today, i - span + 1)));
  for (const d of [...Object.keys(goal.marks), ...goal.missed]) {
    if (d >= goal.startDay) {
      days.add(d);
    }
  }
  return [...days].toSorted().map((day) => ({
    day,
    sticker: goal.marks[day] ?? null,
    missed: goal.missed.includes(day),
  }));
}

/**
 * Vaiko lentai: be tuščių dienų prieš pirmą lipduką ar ✕ (seniai pradėtas tikslas kitaip — dešimtys tuščių
 * apskritimų, netelpa telefone). Vakar ir šiandien lieka visada — jas vaikas dar gali užpildyti.
 */
export function childBoardDays(goal: Goal, today: DayKey): BoardDay[] {
  const all = boardDays(goal, today);
  const yesterday = addDays(today, -1);
  const first = all.findIndex((b) => b.sticker || b.missed || b.day >= yesterday);
  return first < 0 ? [] : all.slice(first);
}

const WEEKDAYS = ['Sk', 'Pr', 'An', 'Tr', 'Kt', 'Pn', 'Št'];

/** „Kt 17“ — trumpa dienos žymė (vaiko lentoje ir tėvų zonoje vienoda). */
export function dayLabel(day: DayKey): string {
  const d = parseDay(day);
  return `${WEEKDAYS[d.getDay()]} ${d.getDate()}`;
}

export const stickerCount = (goal: Goal) => Math.min(Object.keys(goal.marks).length, goal.days);
export const remaining = (goal: Goal) => Math.max(0, goal.days - stickerCount(goal));
export const isComplete = (goal: Goal) => stickerCount(goal) >= goal.days;

/** Pusiaukelė — mažas šventimas ilgesnėse lentose (≥ 6 lipdukai). */
export const halfway = (goal: Goal): number | null =>
  goal.days >= 6 ? Math.ceil(goal.days / 2) : null;

export type TodayState = 'can-mark' | 'marked-today' | 'complete';

/**
 * Kurioms dienoms vaikas gali klijuoti: šiandien ir **vakar** (founderis 2026-12-18 — pvz. „miegoti laiku“
 * pažymima ryte). Tik tuščios dienos ir ne daugiau, nei liko iki tikslo. Senesnes — pataiso tėvai.
 */
export function openDays(goal: Goal, today: DayKey): DayKey[] {
  const left = remaining(goal);
  // liko vienas — siūlom šiandieną (vakar tada — tėvų zonoje). Vakar — tik jei tikslas jau tada buvo
  // (founderis 2026-12-18: „sukuriu tikslą, ir iškart vakar diena yra“)
  return left === 0
    ? []
    : [addDays(today, -1), today]
        .filter((d) => d >= goal.startDay && !goal.marks[d] && !goal.missed.includes(d))
        .slice(-left);
}

export function todayState(goal: Goal, today: DayKey): TodayState {
  if (isComplete(goal)) {
    return 'complete';
  }
  return openDays(goal, today).length > 0 ? 'can-mark' : 'marked-today';
}

/**
 * Priklijuoti lipduką dienai. Tos dienos lipdukas pakeičiamas (vaikas persigalvojo);
 * pilnoje lentoje naujos dienos nebepridedamos. Grąžina naują objektą (senas nekeičiamas).
 */
export function markDay(goal: Goal, day: DayKey, sticker: string, now: number): Goal {
  if (!DAY_RE.test(day) || (isComplete(goal) && !goal.marks[day])) {
    return goal;
  }
  const next: Goal = {
    ...goal,
    marks: { ...goal.marks, [day]: sticker },
    missed: goal.missed.filter((d) => d !== day),
  };
  if (isComplete(next) && next.completedAt === null) {
    next.completedAt = now;
  }
  return next;
}

export type GoalEdit = Pick<Goal, 'templateId' | 'title' | 'icon' | 'days' | 'prize'> & {
  startDay?: DayKey;
};

/**
 * Tėvai keičia esamą tikslą (founderis 2026-12-19: „noriu pakeisti iš žvaigždės į lovą ir neina“).
 * Lipdukai lieka; lentos ilgis ne trumpesnis nei jau priklijuota; įvykdymas perskaičiuojamas.
 */
export function editGoal(goal: Goal, edit: GoalEdit, now: number): Goal {
  const days = clampDays(Math.max(edit.days, Object.keys(goal.marks).length, 1));
  const { startDay, ...fields } = edit;
  const next: Goal = {
    ...goal,
    ...fields,
    title: edit.title.trim() || goal.title,
    days,
    startDay: validStart(goal, startDay),
  };
  // pradžia perkelta prieš „iš naujo“ — tas bandymas nebe atskiras (jo dienos dabar šio bandymo dalis),
  // kitaip tos pačios dienos skaičiuotųsi du kartus ir rekordas būtų neteisingas (founderis 2026-12-21)
  next.tries = goal.tries.filter((t) => t.end <= next.startDay);
  next.completedAt = isComplete(next) ? (goal.completedAt ?? now) : null;
  return next;
}

/**
 * Pradžia keičiama tėvų zonoje: ne vėliau nei pirmas lipdukas ar „neįvykdyta“ diena (kad jie neliktų už lentos)
 * ir ne vėliau nei sena pradžia, jei ji jau praėjusi — šiandienos negalim žinoti, todėl tikrina UI (`max`).
 */
function validStart(goal: Goal, startDay: DayKey | undefined): DayKey {
  if (!startDay || !DAY_RE.test(startDay)) {
    return goal.startDay;
  }
  const first = [...Object.keys(goal.marks), ...goal.missed].toSorted()[0];
  return first && first < startDay ? first : startDay;
}

/** Tik tėvų zonoje: diena „neįvykdyta“ — lipdukas (jei buvo) nuimamas, tikslas tęsiasi. */
export function markMissed(goal: Goal, day: DayKey): Goal {
  if (!DAY_RE.test(day) || goal.missed.includes(day)) {
    return goal;
  }
  return { ...unmarkDay(goal, day), missed: [...goal.missed, day].toSorted() };
}

/** Tik tėvų zonoje: nuimti „neįvykdyta“ žymę (diena vėl tuščia). */
export function clearMissed(goal: Goal, day: DayKey): Goal {
  return goal.missed.includes(day)
    ? { ...goal, missed: goal.missed.filter((d) => d !== day) }
    : goal;
}

/** Tik tėvų zonoje (pataisyti klaidą). Vaiko kelyje lipdukų niekas neatima. */
export function unmarkDay(goal: Goal, day: DayKey): Goal {
  if (!(day in goal.marks)) {
    return goal;
  }
  const marks = { ...goal.marks };
  delete marks[day];
  const next: Goal = { ...goal, marks };
  if (!isComplete(next)) {
    next.completedAt = null;
  }
  return next;
}

/**
 * Tik tėvų zonoje: „Nepavyko – pradėti iš naujo“. Lipdukai nuimami, bet bandymas įrašomas (`tries`) —
 * vaikas mato rekordą ir gali jį pagerinti. Nuo šiandien vėl galima klijuoti; vakarykštė (nepavykusi) diena — ne.
 */
export function restartGoal(goal: Goal, today: DayKey): Goal {
  const count = stickerCount(goal);
  if (count === 0) {
    return goal;
  }
  return {
    ...goal,
    marks: {},
    missed: [],
    startDay: today,
    completedAt: null,
    tries: [...goal.tries, { end: today, count }],
  };
}

/** Geriausias ankstesnis bandymas (0 — dar nebuvo pradėta iš naujo). */
export const record = (goal: Goal) => Math.max(0, ...goal.tries.map((t) => t.count));

/** Rekordas, kaip jį mato vaikas ir tėvai: geriausias iš ankstesnių ir dabartinio bandymo. */
export const bestCount = (goal: Goal) => Math.max(record(goal), stickerCount(goal));

/** Ką tik pradėta iš naujo (šiandien) ir dar nė vieno lipduko — balsas padrąsina. */
export const justRestarted = (goal: Goal, today: DayKey) =>
  stickerCount(goal) === 0 && goal.tries.at(-1)?.end === today;

/**
 * Kiek tikslų vaikas jau pasiekė (ir paslėptų) — nuo to atsirakina nauji lipdukai (`content/goals.ts`).
 */
export const completedCount = (goals: readonly Goal[]) =>
  goals.filter((g) => g.completedAt !== null).length;

/** Ką mato vaikas: neišarchyvuoti, naujausi pirmi. */
export const visibleGoals = (goals: readonly Goal[]) =>
  goals.filter((g) => !g.archived).toSorted((a, b) => b.createdAt - a.createdAt);

export const canAddGoal = (goals: readonly Goal[]) => visibleGoals(goals).length < MAX_ACTIVE;

/** Duomenys iš IndexedDB — nepasitikim: sugadintas įrašas praleidžiamas, ne klaida vaikui. */
export function sanitizeGoal(raw: unknown): Goal | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const g = raw as Partial<Goal>;
  if (
    g.v !== 1 ||
    typeof g.id !== 'string' ||
    typeof g.title !== 'string' ||
    typeof g.icon !== 'string' ||
    typeof g.startDay !== 'string' ||
    !DAY_RE.test(g.startDay)
  ) {
    return null;
  }
  const marks: Record<DayKey, string> = {};
  if (g.marks && typeof g.marks === 'object') {
    for (const [day, s] of Object.entries(g.marks)) {
      if (DAY_RE.test(day) && typeof s === 'string') {
        marks[day] = s;
      }
    }
  }
  const prize =
    g.prize && typeof g.prize === 'object' && typeof g.prize.icon === 'string'
      ? {
          id: typeof g.prize.id === 'string' ? g.prize.id : null,
          icon: g.prize.icon,
          title: typeof g.prize.title === 'string' ? g.prize.title : '',
        }
      : null;

  return {
    v: 1,
    id: g.id,
    templateId: typeof g.templateId === 'string' ? g.templateId : null,
    title: g.title,
    icon: g.icon,
    days: clampDays(Number(g.days)),
    prize,
    startDay: g.startDay,
    marks,
    missed: Array.isArray(g.missed)
      ? [...new Set(g.missed.filter((d): d is DayKey => typeof d === 'string' && DAY_RE.test(d)))]
          .filter((d) => !(d in marks))
          .toSorted()
      : [],
    createdAt: typeof g.createdAt === 'number' ? g.createdAt : 0,
    completedAt: typeof g.completedAt === 'number' ? g.completedAt : null,
    archived: g.archived === true,
    tries: Array.isArray(g.tries)
      ? g.tries
          .flatMap((t: unknown) => {
            const x = t as { end?: unknown; count?: unknown };
            return typeof x?.end === 'string' && DAY_RE.test(x.end) && typeof x.count === 'number'
              ? [{ end: x.end, count: Math.max(0, Math.round(x.count)) }]
              : [];
          })
          // bandymas, pasibaigęs po dabartinės pradžios — jau šio bandymo dalis (žr. `editGoal`)
          .filter((t) => t.end <= g.startDay!)
      : [],
  };
}
