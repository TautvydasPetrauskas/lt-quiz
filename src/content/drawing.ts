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

export const paintHex = (id: PaintId) => PALETTE.find((p) => p.id === id)?.hex ?? '#FFFFFF';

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
  ...PALETTE.map((p) => p.label),
];
