import { type Goal, MAX_DAYS } from '@/engine/goals';
import { type NounForms, nounForCount, numberToWords } from '@/engine/lt';

/**
 * Tikslų lenta: šablonai, lipdukai, prizai ir visos frazės (į `audio:gen`).
 * Tyrimas ir sprendimai — docs/product/14-tikslai.md.
 *
 * Šablonai — tik tai, ką vaikas pats gali padaryti, pasakyta teigiamai („eiti miegoti laiku“, ne „nesišlapinti“).
 * Šlapinimasis naktį: vaikas jo nevaldo — NICE CG111 pataria apdovanoti ne sausą naktį, o „prieš miegą į tualetą“,
 * „gerti vandens dieną“. Todėl „Sausa naktis“ šablono nėra (tėvai gali susikurti savo — tėvų zonoje paaiškinta).
 */

export type GoalTemplate = {
  id: string;
  icon: string;
  /** tėvams (ir mažai ekrane) */
  title: string;
  /** balsas vaikui, atidarius tikslą */
  say: string;
  /** konkretus pagyrimas priklijavus (tyrimas: „pasakyk, ką būtent padarė“) */
  praise: string;
  days: number;
};

export const GOAL_TEMPLATES: readonly GoalTemplate[] = [
  {
    id: 'teeth',
    icon: '🪥',
    title: 'Išsivalyti dantukus',
    say: 'Tikslas – išsivalyti dantukus.',
    praise: 'Išsivalei dantukus! Šaunu!',
    days: 7,
  },
  {
    id: 'bedtime',
    icon: '🛏️',
    title: 'Eiti miegoti laiku',
    say: 'Tikslas – eiti miegoti laiku.',
    praise: 'Ėjai miegoti laiku! Puiku!',
    days: 7,
  },
  {
    id: 'toilet-bed',
    icon: '🚽',
    title: 'Prieš miegą – į tualetą',
    say: 'Tikslas – prieš miegą nueiti į tualetą.',
    praise: 'Prieš miegą nuėjai į tualetą! Šaunu!',
    days: 7,
  },
  {
    id: 'water',
    icon: '💧',
    title: 'Gerti vandenį dieną',
    say: 'Tikslas – dieną gerti vandenį.',
    praise: 'Gėrei vandenį! Puiku!',
    days: 5,
  },
  {
    id: 'own-bed',
    icon: '🧸',
    title: 'Miegoti savo lovytėje',
    say: 'Tikslas – miegoti savo lovytėje.',
    praise: 'Miegojai savo lovytėje! Šaunu!',
    days: 5,
  },
  {
    id: 'dress',
    icon: '👕',
    title: 'Apsirengti be pagalbos',
    say: 'Tikslas – apsirengti be pagalbos.',
    praise: 'Apsirengei be pagalbos! Puiku!',
    days: 5,
  },
  {
    id: 'tidy',
    icon: '🧺',
    title: 'Sutvarkyti žaislus',
    say: 'Tikslas – sutvarkyti žaislus.',
    praise: 'Sutvarkei žaislus! Šaunu!',
    days: 5,
  },
  {
    id: 'hands',
    icon: '🧼',
    title: 'Nusiplauti rankas prieš valgį',
    say: 'Tikslas – prieš valgį nusiplauti rankas.',
    praise: 'Nusiplovei rankas! Puiku!',
    days: 5,
  },
  {
    id: 'new-food',
    icon: '🥦',
    title: 'Paragauti naujo maisto',
    say: 'Tikslas – paragauti naujo maisto.',
    praise: 'Paragavai naujo maisto! Drąsu!',
    days: 5,
  },
  {
    id: 'table',
    icon: '🍽️',
    title: 'Padėti padengti stalą',
    say: 'Tikslas – padėti padengti stalą.',
    praise: 'Padėjai padengti stalą! Ačiū!',
    days: 5,
  },
  {
    id: 'morning',
    icon: '🎒',
    title: 'Ryte susiruošti į darželį',
    say: 'Tikslas – ryte susiruošti į darželį.',
    praise: 'Susiruošei į darželį! Šaunu!',
    days: 7,
  },
  {
    id: 'calm',
    icon: '🫧',
    title: 'Supykus – giliai įkvėpti',
    say: 'Tikslas – supykus giliai įkvėpti.',
    praise: 'Giliai įkvėpei ir nusiraminai! Puiku!',
    days: 5,
  },
];

/** Savo tikslui (tėvų tekstas neįgarsinamas — vaikas mato ikoną, girdi bendrą frazę). */
// founderis 2026-12-18: „duok pasirinkti emoji, daugiau“ — platus sąrašas + tėvai gali įvesti bet kurį savo
export const CUSTOM_ICONS: readonly [string, ...string[]] = [
  '⭐',
  '🌙',
  '🛏️',
  '🦷',
  '🪥',
  '🚽',
  '🛁',
  '🧼',
  '👕',
  '🧦',
  '👟',
  '🧥',
  '🥦',
  '🥕',
  '🍎',
  '🥛',
  '💧',
  '🍽️',
  '📚',
  '✏️',
  '🎨',
  '🎹',
  '🎻',
  '🧩',
  '⚽',
  '🚲',
  '🏊',
  '🤸',
  '🩰',
  '⛸️',
  '🐾',
  '🐶',
  '🐱',
  '🌱',
  '🌻',
  '🧹',
  '🧸',
  '🎒',
  '🙂',
  '🤝',
  '🙏',
  '❤️',
  '🤫',
  '⏰',
  '📵',
  '🚗',
  '🏡',
  '👶',
];
export const CUSTOM_SAY = 'Tavo tikslas.';
export const CUSTOM_PRAISE: readonly [string, ...string[]] = [
  'Šaunu! Lipdukas tavo!',
  'Valio! Dar vienas lipdukas!',
];

/** Lipdukai: vaikas pats renkasi (tyrimas: pasirinkimas = „mano“ lenta). Pavadinimas — balsu. */
export const STICKERS = [
  { id: 'heart', emoji: '❤️', say: 'Širdelė!' },
  { id: 'smile', emoji: '😊', say: 'Šypsenėlė!' },
  { id: 'star', emoji: '⭐', say: 'Žvaigždutė!' },
  { id: 'rainbow', emoji: '🌈', say: 'Vaivorykštė!' },
  { id: 'unicorn', emoji: '🦄', say: 'Vienaragis!' },
  { id: 'cat', emoji: '🐱', say: 'Katytė!' },
  { id: 'flower', emoji: '🌸', say: 'Gėlytė!' },
  { id: 'butterfly', emoji: '🦋', say: 'Drugelis!' },
  { id: 'strawberry', emoji: '🍓', say: 'Braškė!' },
  { id: 'rocket', emoji: '🚀', say: 'Raketa!' },
  { id: 'crown', emoji: '👑', say: 'Karūna!' },
  { id: 'dino', emoji: '🦖', say: 'Dinozauras!' },
] as const;
/**
 * Atsirakinantys lipdukai — po vieną už kiekvieną pasiektą tikslą (founderis 2026-12-20: „kad nebūtų taip sausa“).
 * Kolekcija auga — yra ko laukti ir po prizo. Tvarka fiksuota.
 */
export const BONUS_STICKERS = [
  { id: 'dragon', emoji: '🐉', say: 'Drakonas!' },
  { id: 'lion', emoji: '🦁', say: 'Liūtas!' },
  { id: 'dolphin', emoji: '🐬', say: 'Delfinas!' },
  { id: 'panda', emoji: '🐼', say: 'Panda!' },
  { id: 'fox', emoji: '🦊', say: 'Lapė!' },
  { id: 'balloon', emoji: '🎈', say: 'Balionas!' },
  { id: 'lollipop', emoji: '🍭', say: 'Ledinukas!' },
  { id: 'gold-star', emoji: '🌟', say: 'Auksinė žvaigždė!' },
] as const;
export type StickerId = (typeof STICKERS)[number]['id'] | (typeof BONUS_STICKERS)[number]['id'];
const ALL_STICKERS = [...STICKERS, ...BONUS_STICKERS];
export const stickerById = (id: string) => ALL_STICKERS.find((s) => s.id === id) ?? STICKERS[0];
/** Kuriuos lipdukus vaikas gali rinktis: visi pagrindiniai + po vieną už kiekvieną pasiektą tikslą. */
export const availableStickers = (completed: number) => [
  ...STICKERS,
  ...BONUS_STICKERS.slice(0, Math.max(0, completed)),
];
/** Kurį lipduką atrakina `completed`-asis pasiektas tikslas (1 — pirmas). */
export const unlockedBy = (completed: number) => BONUS_STICKERS[completed - 1] ?? null;

/** Prizai — geriau veikla nei daiktas (tyrimas), bet renkasi tėvai. */
export const PRIZES = [
  { id: 'icecream', icon: '🍦', title: 'Ledai', say: 'Prizas – ledai!', gen: 'ledų' },
  {
    id: 'park',
    icon: '🎡',
    title: 'Išvyka į parką',
    say: 'Prizas – išvyka į parką!',
    gen: 'išvykos į parką',
  },
  { id: 'cinema', icon: '🎬', title: 'Kinas', say: 'Prizas – kinas!', gen: 'kino' },
  {
    id: 'book',
    icon: '📚',
    title: 'Nauja knyga',
    say: 'Prizas – nauja knyga!',
    gen: 'naujos knygos',
  },
  { id: 'toy', icon: '🧸', title: 'Žaislas', say: 'Prizas – žaislas!', gen: 'žaislo' },
  {
    id: 'bake',
    icon: '🧁',
    title: 'Kepam kartu',
    say: 'Prizas – kepsim kartu!',
    gen: 'bendro kepimo',
  },
  { id: 'pool', icon: '🏊', title: 'Baseinas', say: 'Prizas – baseinas!', gen: 'baseino' },
  {
    id: 'pizza',
    icon: '🍕',
    title: 'Picos vakaras',
    say: 'Prizas – picos vakaras!',
    gen: 'picos vakaro',
  },
] as const;
export const CUSTOM_PRIZE_ICONS: readonly [string, ...string[]] = [
  '🎁',
  '🎈',
  '🎨',
  '🧩',
  '🚲',
  '🐶',
  '🎠',
  '🍰',
  '🍦',
  '🍕',
  '🍫',
  '🍓',
  '🎡',
  '🎢',
  '🎪',
  '🎬',
  '🎮',
  '📺',
  '🧸',
  '🪀',
  '🛝',
  '🏖️',
  '⛺',
  '🦁',
  '🐴',
  '🚂',
  '✈️',
  '🛍️',
  '💅',
  '👑',
  '🦄',
  '🎂',
  '🍿',
  '🏊',
  '⛸️',
  '👵',
];
export const CUSTOM_PRIZE_SAY = 'Laukia prizas!';

export const GOALS_PHRASES_UI = {
  pick: 'Kurį tikslą žiūrim?',
  tapSlot: 'Pavyko šiandien? Paspausk ir uždėk lipduką!',
  /** šiandien jau yra, vakar tuščia (auditas 2026-12-18: buvo sakoma „Pavyko šiandien?“) */
  tapYesterday: 'Pavyko vakar? Paspausk ir uždėk lipduką už vakar!',
  pickSticker: 'Kokį lipduką nori?',
  pickYesterday: 'Lipdukas už vakar. Kokį nori?',
  already: 'Šiandien lipdukas jau yra. Rytoj – kitas!',
  halfway: 'Jau pusė kelio!',
  done: 'Valio! Tikslas pasiektas!',
  doneNoPrize: 'Valio! Tikslas pasiektas! Gali didžiuotis!',
  /** tikslo dar nėra — 🎯 pradžios ekrane rodomas visada (founderis 2026-12-18: „kur tikslų lenta?“) */
  empty: 'Tikslų dar nėra. Paprašyk mamos ar tėčio!',
  /** tėvai paspaudė „Nepavyko – iš naujo“ (founderis 2026-12-20) — be gėdos, su rekordu */
  restart: 'Nieko tokio! Pradedam iš naujo.',
  newRecord: 'Naujas rekordas!',
  unlocked: 'Atsirakino naujas lipdukas!',
} as const;

const STICKER_NOUN: NounForms = {
  gender: 'm',
  nomSg: 'lipdukas',
  nomPl: 'lipdukai',
  genPl: 'lipdukų',
};

const stickersWord = (n: number) =>
  n === 1 ? 'vienas lipdukas' : `${numberToWords(n, 'm')} ${nounForCount(n, STICKER_NOUN)}`;

/**
 * „Iki ledų liko trys lipdukai.“ — kartu ir skaičiavimas. Šablono prizas — vardu (gyviau nei „prizo“),
 * savas prizas — „Iki prizo …“, be prizo — „Iki tikslo …“.
 */
export function remainingSay(n: number, prize: Goal['prize'] | boolean): string {
  const target =
    typeof prize === 'boolean'
      ? prize
        ? 'prizo'
        : 'tikslo'
      : prize
        ? (PRIZES.find((p) => p.id === prize.id)?.gen ?? 'prizo')
        : 'tikslo';
  return `Iki ${target} liko ${stickersWord(n)}.`;
}

/** „Tavo rekordas – trys lipdukai. Pabandyk daugiau!“ */
export const recordSay = (n: number) => `Tavo rekordas – ${stickersWord(n)}. Pabandyk daugiau!`;

export const templateById = (id: string | null) => GOAL_TEMPLATES.find((t) => t.id === id);

export const goalSay = (goal: Goal) => templateById(goal.templateId)?.say ?? CUSTOM_SAY;

export function goalPraise(goal: Goal, pick: number): string {
  return (
    templateById(goal.templateId)?.praise ??
    CUSTOM_PRAISE[pick % CUSTOM_PRAISE.length] ??
    CUSTOM_PRAISE[0]
  );
}

export function prizeSay(goal: Goal): string | null {
  if (!goal.prize) {
    return null;
  }
  return PRIZES.find((p) => p.id === goal.prize?.id)?.say ?? CUSTOM_PRIZE_SAY;
}

/** = engine `MAX_DAYS` */
const MAX_REMAINING = MAX_DAYS;

export const GOALS_PHRASES = [
  ...Object.values(GOALS_PHRASES_UI),
  ...GOAL_TEMPLATES.flatMap((t) => [t.say, t.praise]),
  CUSTOM_SAY,
  ...CUSTOM_PRAISE,
  ...ALL_STICKERS.map((s) => s.say),
  ...PRIZES.map((p) => p.say),
  CUSTOM_PRIZE_SAY,
  ...Array.from({ length: MAX_REMAINING }, (_, i) => [
    remainingSay(i + 1, true),
    remainingSay(i + 1, false),
    ...PRIZES.map((p) => `Iki ${p.gen} liko ${stickersWord(i + 1)}.`),
    recordSay(i + 1),
  ]).flat(),
];
