import { COLORS, type ColorId } from './sprites';

/**
 * Piešimo lenta ir spalvinimo knygelė (founderio sprendimas 2026-11-28: „mažoji nori piešti“).
 * Ne matematika — laisvas piešimas ir spalvinimas. Viskas lieka įrenginyje (localStorage).
 *
 * Paletė — turinio duomenys (kaip `COLORS` figūroms), ne UI tokenai: tos pačios 6 figūrų spalvos
 * (vaikas jas jau girdėjo užduotyse) + rožinė, ruda, juoda, balta.
 */
export type PaintId = ColorId | 'pink' | 'brown' | 'black' | 'white';

export const PALETTE: { id: PaintId; hex: string; label: string }[] = [
  ...(Object.keys(COLORS) as ColorId[]).map((id) => ({
    id,
    hex: COLORS[id].hex,
    label: `${COLORS[id].label.charAt(0).toLocaleUpperCase('lt')}${COLORS[id].label.slice(1)}.`,
  })),
  { id: 'pink', hex: '#FF7AB6', label: 'Rožinė.' },
  { id: 'brown', hex: '#9A5B34', label: 'Ruda.' },
  { id: 'black', hex: '#2B2540', label: 'Juoda.' },
  { id: 'white', hex: '#FFFFFF', label: 'Balta.' },
];

/** Dažai: pagrindinė spalva (su pavadinimu ir balsu) arba bet kuri iš „daugiau spalvų“ (#hex). */
export type Paint = PaintId | `#${string}`;

export const paintHex = (p: Paint) =>
  p.startsWith('#') ? p : (PALETTE.find((x) => x.id === p)?.hex ?? '#FFFFFF');

/**
 * „Daugiau spalvų“ — eilutė = viena spalva nuo šviesios iki tamsios (vaikas randa „tokią, bet šviesesnę“).
 * Paskutinės eilutės — odos atspalviai ir pilkos (žmonėms, gyvūnams, debesims piešti).
 */
export const MORE_COLORS: string[][] = [
  ['#FFC9C9', '#FF8A8A', '#E5484D', '#B8282E', '#7A1418'],
  ['#FFD9B8', '#FFAD6B', '#F76B15', '#C24F0A', '#7F3305'],
  ['#FFF3B0', '#FFE066', '#F5C518', '#C99A00', '#8A6900'],
  ['#D6F5C9', '#9BE08A', '#30A46C', '#1F7A4D', '#124D30'],
  ['#C9F2F5', '#7DDDE8', '#1FB5C9', '#13808F', '#0B4F59'],
  ['#CFE0FF', '#8DB1FF', '#3E63DD', '#2A44A8', '#182A6B'],
  ['#E6D6FF', '#BF9DFF', '#8E4EC6', '#66309A', '#3F1C61'],
  ['#FFD6EC', '#FF9ECF', '#FF7AB6', '#D9408A', '#8F1F57'],
  ['#FFE3CC', '#F5C59F', '#D9A066', '#9A5B34', '#5C3317'],
  ['#FFFFFF', '#D9D6E0', '#A39DB0', '#6B6480', '#2B2540'],
];
export const MORE_COLORS_PHRASE = 'Daugiau spalvų.';

/** Linijų storiai piešimo lentoje (CSS px). */
export const BRUSH_SIZES = [6, 14, 28] as const;

export const DRAW_HUB_PHRASE = 'Ką piešim?';
export const DRAW_BOARD_PHRASE = 'Piešk pirštu!';
export const COLORING_PHRASE = 'Pasirink spalvą ir spausk, ką nuspalvinti.';
export const ERASER_PHRASE = 'Trintukas.';
export const RAINBOW_PHRASE = 'Vaivorykštė.';
export const STICKERS_PHRASE = 'Lipdukai.';

/** Vaivorykštės pieštuko spalva pagal tašką linijoje (atspalvis keičiasi einant). */
export const rainbowColor = (i: number) => `hsl(${(i * 3) % 360} 85% 55%)`;
/** Vaivorykštės mygtuko fonas. */
export const RAINBOW_SWATCH =
  'conic-gradient(hsl(0 85% 55%), hsl(60 85% 55%), hsl(120 85% 45%), hsl(200 85% 55%), hsl(280 85% 60%), hsl(360 85% 55%))';

/**
 * Lipdukai (emoji — kol kas; vėliau galima pakeisti savo sprite'ais). Kategorijos — skirtukai,
 * kiekvienas skirtukas pažymėtas pirmuoju lipduku (vaikas neskaito).
 */
export const STICKERS: { id: string; items: string[] }[] = [
  {
    id: 'faces',
    items: [
      '😀',
      '😄',
      '😂',
      '😊',
      '😍',
      '😎',
      '🤩',
      '😜',
      '🥳',
      '😴',
      '😮',
      '😢',
      '🤗',
      '🙈',
      '👍',
      '👏',
      '❤️',
      '💜',
    ],
  },
  {
    id: 'animals',
    items: [
      '🐶',
      '🐱',
      '🐭',
      '🐰',
      '🦊',
      '🐻',
      '🐼',
      '🐨',
      '🐯',
      '🦁',
      '🐸',
      '🐷',
      '🐮',
      '🐔',
      '🐤',
      '🦄',
      '🐢',
      '🦋',
    ],
  },
  {
    id: 'food',
    items: [
      '🍎',
      '🍐',
      '🍌',
      '🍓',
      '🍒',
      '🍇',
      '🍉',
      '🍊',
      '🥕',
      '🌽',
      '🍕',
      '🍔',
      '🍦',
      '🍩',
      '🍪',
      '🎂',
      '🧁',
      '🍭',
    ],
  },
  {
    id: 'nature',
    items: [
      '🌸',
      '🌻',
      '🌷',
      '🌹',
      '🍀',
      '🍁',
      '🌳',
      '🌲',
      '🍄',
      '☀️',
      '🌙',
      '⭐',
      '🌈',
      '☁️',
      '❄️',
      '⛄',
      '🌊',
      '🔥',
    ],
  },
  {
    id: 'vehicles',
    items: [
      '🚗',
      '🚕',
      '🚌',
      '🚒',
      '🚓',
      '🚑',
      '🚜',
      '🚲',
      '🛴',
      '🚂',
      '✈️',
      '🚀',
      '🚁',
      '⛵',
      '🚢',
      '🛸',
      '🏠',
      '🏰',
    ],
  },
  {
    id: 'toys',
    items: [
      '🧸',
      '⚽',
      '🏀',
      '🎈',
      '🎁',
      '🪁',
      '🎨',
      '🖍️',
      '🎵',
      '👑',
      '💎',
      '🦖',
      '🦕',
      '🐉',
      '🧚',
      '🤖',
      '👻',
      '🎃',
    ],
  },
];

/** Į `audio:gen` (kaip TOPIC_PHRASES). Spalvų pavadinimai — vaikas mokosi spalvų spausdamas. */
export const DRAWING_PHRASES = [
  DRAW_HUB_PHRASE,
  DRAW_BOARD_PHRASE,
  COLORING_PHRASE,
  ERASER_PHRASE,
  RAINBOW_PHRASE,
  STICKERS_PHRASE,
  MORE_COLORS_PHRASE,
  ...PALETTE.map((p) => p.label),
];
