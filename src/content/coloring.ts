/**
 * Spalvinimo knygelės paveikslėliai — **piešiami SVG kodu** (kaip figūros, `assets.md`), ne generuojami:
 * kiekvienas plotas (`regions`) yra atskiras SVG elementas, todėl paspaudus nusidažo tiksliai tas plotas
 * ir spalva niekada neišbėga už linijų.
 *
 * viewBox visada 0 0 200 200. Tvarka svarbi: vėliau aprašytas plotas yra viršuje (gauna paspaudimą).
 * `bg: true` — fonas (dangus / vanduo): galima spalvinti, bet „baigta“ jo nereikalauja.
 * `details` — nespalvinamos linijos ir taškai (akys, ūsai), nepriima paspaudimų.
 */
export type SvgShape =
  | { tag: 'path'; d: string }
  | { tag: 'circle'; cx: number; cy: number; r: number }
  | { tag: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  | { tag: 'rect'; x: number; y: number; width: number; height: number; rx?: number }
  | { tag: 'polygon'; points: string };

export type Region = SvgShape & { id: string; bg?: boolean };
/** `fill: true` — užpildytas rašalo spalva (akys); kitaip tik linija. */
export type Detail = SvgShape & { fill?: boolean };

export type ColoringPicture = {
  id: string;
  /** LT pavadinimas (tėvams / ateičiai balsui). */
  title: string;
  regions: Region[];
  details?: Detail[];
};

const BG: Region = { id: 'bg', bg: true, tag: 'rect', x: 0, y: 0, width: 200, height: 200 };
const ground = (y = 178): Region => ({
  id: 'ground',
  tag: 'rect',
  x: -4,
  y,
  width: 208,
  height: 200 - y + 4,
});

/** Vaivorykštės juosta: pusžiedis tarp spindulių R ir r, centras (100, cy). */
const band = (id: string, R: number, r: number, cy = 150): Region => ({
  id,
  tag: 'path',
  d: `M${100 - R} ${cy} A ${R} ${R} 0 0 1 ${100 + R} ${cy} L ${100 + r} ${cy} A ${r} ${r} 0 0 0 ${100 - r} ${cy} Z`,
});

export const COLORING_PICTURES: ColoringPicture[] = [
  {
    id: 'house',
    title: 'Namas',
    regions: [
      BG,
      ground(),
      { id: 'sun', tag: 'circle', cx: 32, cy: 32, r: 16 },
      { id: 'chimney', tag: 'rect', x: 128, y: 46, width: 18, height: 40 },
      { id: 'walls', tag: 'rect', x: 45, y: 95, width: 110, height: 85 },
      { id: 'roof', tag: 'polygon', points: '33,98 100,40 167,98' },
      { id: 'door', tag: 'rect', x: 87, y: 128, width: 26, height: 52, rx: 4 },
      { id: 'window-l', tag: 'rect', x: 56, y: 110, width: 24, height: 24, rx: 2 },
      { id: 'window-r', tag: 'rect', x: 120, y: 110, width: 24, height: 24, rx: 2 },
    ],
    details: [
      { tag: 'path', d: 'M68 110 V134 M56 122 H80' },
      { tag: 'path', d: 'M132 110 V134 M120 122 H144' },
      { tag: 'circle', cx: 107, cy: 156, r: 2.5, fill: true },
    ],
  },
  {
    id: 'apple',
    title: 'Obuolys',
    regions: [
      BG,
      { id: 'stem', tag: 'rect', x: 96, y: 34, width: 8, height: 30, rx: 3 },
      {
        id: 'leaf',
        tag: 'path',
        d: 'M104 50 C 118 26, 148 28, 156 38 C 142 56, 116 60, 104 50 Z',
      },
      {
        id: 'body',
        tag: 'path',
        d: 'M100 62 C 70 42, 28 60, 34 110 C 40 160, 80 188, 100 172 C 120 188, 160 160, 166 110 C 172 60, 130 42, 100 62 Z',
      },
      { id: 'shine', tag: 'ellipse', cx: 64, cy: 96, rx: 8, ry: 16 },
    ],
  },
  {
    id: 'fish',
    title: 'Žuvytė',
    regions: [
      BG,
      { id: 'tail', tag: 'polygon', points: '148,100 186,68 186,132' },
      { id: 'fin-top', tag: 'path', d: 'M78 68 Q 100 34 124 68 Z' },
      { id: 'fin-bottom', tag: 'path', d: 'M88 132 Q 100 156 114 132 Z' },
      { id: 'body', tag: 'ellipse', cx: 95, cy: 100, rx: 60, ry: 38 },
      { id: 'stripe-1', tag: 'path', d: 'M92 63 Q 104 100 92 137 L 108 135 Q 120 100 108 65 Z' },
      { id: 'stripe-2', tag: 'path', d: 'M124 70 Q 134 100 124 130 L 136 124 Q 144 100 136 76 Z' },
      { id: 'bubble-1', tag: 'circle', cx: 34, cy: 58, r: 9 },
      { id: 'bubble-2', tag: 'circle', cx: 22, cy: 32, r: 6 },
      { id: 'bubble-3', tag: 'circle', cx: 40, cy: 16, r: 4 },
    ],
    details: [
      { tag: 'circle', cx: 62, cy: 92, r: 6, fill: true },
      { tag: 'path', d: 'M40 108 Q 48 114 56 108' },
    ],
  },
  {
    id: 'flower',
    title: 'Gėlytė',
    regions: [
      BG,
      ground(),
      { id: 'stem', tag: 'rect', x: 96, y: 108, width: 8, height: 72 },
      {
        id: 'leaf-l',
        tag: 'path',
        d: 'M96 150 C 80 130, 56 132, 50 140 C 62 156, 84 158, 96 150 Z',
      },
      {
        id: 'leaf-r',
        tag: 'path',
        d: 'M104 136 C 120 116, 144 118, 150 126 C 138 142, 116 144, 104 136 Z',
      },
      { id: 'petal-1', tag: 'circle', cx: 100, cy: 48, r: 22 },
      { id: 'petal-2', tag: 'circle', cx: 132, cy: 66, r: 22 },
      { id: 'petal-3', tag: 'circle', cx: 132, cy: 102, r: 22 },
      { id: 'petal-4', tag: 'circle', cx: 100, cy: 120, r: 22 },
      { id: 'petal-5', tag: 'circle', cx: 68, cy: 102, r: 22 },
      { id: 'petal-6', tag: 'circle', cx: 68, cy: 66, r: 22 },
      { id: 'center', tag: 'circle', cx: 100, cy: 84, r: 22 },
    ],
  },
  {
    id: 'car',
    title: 'Mašinėlė',
    regions: [
      BG,
      ground(162),
      { id: 'cabin', tag: 'polygon', points: '52,102 76,62 136,62 158,102' },
      { id: 'body', tag: 'rect', x: 22, y: 98, width: 156, height: 48, rx: 14 },
      { id: 'window-l', tag: 'polygon', points: '66,98 82,70 102,70 102,98' },
      { id: 'window-r', tag: 'polygon', points: '110,98 110,70 132,70 148,98' },
      { id: 'light', tag: 'circle', cx: 166, cy: 116, r: 7 },
      { id: 'wheel-l', tag: 'circle', cx: 60, cy: 148, r: 20 },
      { id: 'wheel-r', tag: 'circle', cx: 140, cy: 148, r: 20 },
      { id: 'hub-l', tag: 'circle', cx: 60, cy: 148, r: 8 },
      { id: 'hub-r', tag: 'circle', cx: 140, cy: 148, r: 8 },
    ],
  },
  {
    id: 'butterfly',
    title: 'Drugelis',
    regions: [
      BG,
      { id: 'wing-ul', tag: 'path', d: 'M96 96 C 60 28, 12 40, 24 86 C 30 106, 70 110, 96 102 Z' },
      {
        id: 'wing-ll',
        tag: 'path',
        d: 'M96 106 C 60 110, 28 140, 48 166 C 70 182, 94 152, 96 114 Z',
      },
      {
        id: 'wing-ur',
        tag: 'path',
        d: 'M104 96 C 140 28, 188 40, 176 86 C 170 106, 130 110, 104 102 Z',
      },
      {
        id: 'wing-lr',
        tag: 'path',
        d: 'M104 106 C 140 110, 172 140, 152 166 C 130 182, 106 152, 104 114 Z',
      },
      { id: 'spot-ul', tag: 'circle', cx: 54, cy: 76, r: 11 },
      { id: 'spot-ur', tag: 'circle', cx: 146, cy: 76, r: 11 },
      { id: 'spot-ll', tag: 'circle', cx: 68, cy: 142, r: 8 },
      { id: 'spot-lr', tag: 'circle', cx: 132, cy: 142, r: 8 },
      { id: 'body', tag: 'ellipse', cx: 100, cy: 108, rx: 8, ry: 40 },
      { id: 'head', tag: 'circle', cx: 100, cy: 62, r: 10 },
    ],
    details: [
      { tag: 'path', d: 'M96 54 Q 88 34 76 28' },
      { tag: 'path', d: 'M104 54 Q 112 34 124 28' },
      { tag: 'circle', cx: 76, cy: 28, r: 3.5, fill: true },
      { tag: 'circle', cx: 124, cy: 28, r: 3.5, fill: true },
    ],
  },
  {
    id: 'rocket',
    title: 'Raketa',
    regions: [
      BG,
      {
        id: 'star-1',
        tag: 'polygon',
        points: '30,30 34,40 44,40 36,46 39,56 30,50 21,56 24,46 16,40 26,40',
      },
      {
        id: 'star-2',
        tag: 'polygon',
        points: '166,140 169,147 176,147 170,151 172,158 166,154 160,158 162,151 156,147 163,147',
      },
      { id: 'flame', tag: 'path', d: 'M80 148 Q 100 196 120 148 Z' },
      { id: 'fin-l', tag: 'polygon', points: '74,112 42,160 76,150' },
      { id: 'fin-r', tag: 'polygon', points: '126,112 158,160 124,150' },
      {
        id: 'body',
        tag: 'path',
        d: 'M100 22 C 132 48, 136 100, 128 150 L 72 150 C 64 100, 68 48, 100 22 Z',
      },
      {
        id: 'nose',
        tag: 'path',
        d: 'M100 22 C 114 33, 122 46, 126 60 L 74 60 C 78 46, 86 33, 100 22 Z',
      },
      { id: 'window', tag: 'circle', cx: 100, cy: 96, r: 16 },
    ],
  },
  {
    id: 'cat',
    title: 'Katinas',
    regions: [
      BG,
      { id: 'ear-l', tag: 'polygon', points: '46,84 52,22 96,54' },
      { id: 'ear-r', tag: 'polygon', points: '154,84 148,22 104,54' },
      { id: 'ear-l-in', tag: 'polygon', points: '58,66 61,40 82,55' },
      { id: 'ear-r-in', tag: 'polygon', points: '142,66 139,40 118,55' },
      { id: 'head', tag: 'circle', cx: 100, cy: 112, r: 62 },
      { id: 'eye-l', tag: 'ellipse', cx: 78, cy: 102, rx: 10, ry: 14 },
      { id: 'eye-r', tag: 'ellipse', cx: 122, cy: 102, rx: 10, ry: 14 },
      { id: 'nose', tag: 'polygon', points: '92,124 108,124 100,134' },
    ],
    details: [
      { tag: 'circle', cx: 80, cy: 104, r: 4, fill: true },
      { tag: 'circle', cx: 124, cy: 104, r: 4, fill: true },
      { tag: 'path', d: 'M100 134 Q 92 146 82 140 M100 134 Q 108 146 118 140' },
      { tag: 'path', d: 'M70 128 L 30 120 M70 136 L 30 140 M130 128 L 170 120 M130 136 L 170 140' },
    ],
  },
  {
    id: 'tree',
    title: 'Medis',
    regions: [
      BG,
      ground(),
      { id: 'trunk', tag: 'rect', x: 86, y: 116, width: 28, height: 66 },
      { id: 'crown-l', tag: 'circle', cx: 66, cy: 96, r: 36 },
      { id: 'crown-r', tag: 'circle', cx: 134, cy: 96, r: 36 },
      { id: 'crown-top', tag: 'circle', cx: 100, cy: 62, r: 42 },
      { id: 'apple-1', tag: 'circle', cx: 74, cy: 70, r: 8 },
      { id: 'apple-2', tag: 'circle', cx: 120, cy: 50, r: 8 },
      { id: 'apple-3', tag: 'circle', cx: 140, cy: 104, r: 8 },
      { id: 'apple-4', tag: 'circle', cx: 58, cy: 112, r: 8 },
    ],
  },
  {
    id: 'ice-cream',
    title: 'Ledai',
    regions: [
      BG,
      { id: 'cone', tag: 'polygon', points: '68,104 132,104 100,188' },
      { id: 'scoop-1', tag: 'circle', cx: 100, cy: 88, r: 34 },
      { id: 'scoop-2', tag: 'circle', cx: 100, cy: 50, r: 27 },
      { id: 'cherry', tag: 'circle', cx: 104, cy: 20, r: 9 },
    ],
    details: [
      { tag: 'path', d: 'M80 122 L 116 150 M90 106 L 124 132 M120 122 L 84 150 M110 106 L 76 132' },
      { tag: 'path', d: 'M104 11 Q 108 2 116 0' },
    ],
  },
  {
    id: 'cake',
    title: 'Gimtadienio tortas',
    regions: [
      BG,
      { id: 'balloon-l', tag: 'ellipse', cx: 24, cy: 50, rx: 14, ry: 18 },
      { id: 'balloon-r', tag: 'ellipse', cx: 176, cy: 58, rx: 14, ry: 18 },
      { id: 'plate', tag: 'ellipse', cx: 100, cy: 176, rx: 80, ry: 10 },
      { id: 'tier-bottom', tag: 'rect', x: 34, y: 126, width: 132, height: 50, rx: 8 },
      {
        id: 'icing-bottom',
        tag: 'path',
        d: 'M34 134 Q 34 126 42 126 L 158 126 Q 166 126 166 134 L 166 140 Q 155 150 144 140 Q 133 150 122 140 Q 111 150 100 140 Q 89 150 78 140 Q 67 150 56 140 Q 45 150 34 140 Z',
      },
      { id: 'candle-1', tag: 'rect', x: 72, y: 58, width: 10, height: 28, rx: 2 },
      { id: 'candle-2', tag: 'rect', x: 95, y: 54, width: 10, height: 32, rx: 2 },
      { id: 'candle-3', tag: 'rect', x: 118, y: 58, width: 10, height: 28, rx: 2 },
      { id: 'tier-top', tag: 'rect', x: 54, y: 84, width: 92, height: 44, rx: 8 },
      {
        id: 'icing-top',
        tag: 'path',
        d: 'M54 92 Q 54 84 62 84 L 138 84 Q 146 84 146 92 L 146 98 Q 137 107 128 98 Q 119 107 110 98 Q 101 107 92 98 Q 83 107 74 98 Q 64 107 54 98 Z',
      },
      { id: 'flame-1', tag: 'path', d: 'M77 56 C 70 48, 74 40, 77 34 C 80 40, 84 48, 77 56 Z' },
      {
        id: 'flame-2',
        tag: 'path',
        d: 'M100 52 C 93 44, 97 36, 100 30 C 103 36, 107 44, 100 52 Z',
      },
      {
        id: 'flame-3',
        tag: 'path',
        d: 'M123 56 C 116 48, 120 40, 123 34 C 126 40, 130 48, 123 56 Z',
      },
      { id: 'dot-1', tag: 'circle', cx: 58, cy: 160, r: 6 },
      { id: 'dot-2', tag: 'circle', cx: 86, cy: 160, r: 6 },
      { id: 'dot-3', tag: 'circle', cx: 114, cy: 160, r: 6 },
      { id: 'dot-4', tag: 'circle', cx: 142, cy: 160, r: 6 },
    ],
    details: [
      { tag: 'path', d: 'M24 68 Q 18 90 26 112' },
      { tag: 'path', d: 'M176 76 Q 182 96 174 116' },
    ],
  },
  {
    id: 'snowman',
    title: 'Sniego senis',
    regions: [
      BG,
      ground(168),
      { id: 'body', tag: 'circle', cx: 100, cy: 140, r: 40 },
      { id: 'middle', tag: 'circle', cx: 100, cy: 88, r: 28 },
      { id: 'scarf-tail', tag: 'rect', x: 108, y: 66, width: 11, height: 26, rx: 4 },
      { id: 'head', tag: 'circle', cx: 100, cy: 46, r: 20 },
      { id: 'scarf', tag: 'rect', x: 78, y: 61, width: 44, height: 11, rx: 5 },
      { id: 'hat-top', tag: 'rect', x: 86, y: 4, width: 28, height: 24, rx: 2 },
      { id: 'hat-brim', tag: 'rect', x: 76, y: 24, width: 48, height: 7, rx: 3 },
      { id: 'nose', tag: 'polygon', points: '100,45 124,50 100,53' },
      { id: 'button-1', tag: 'circle', cx: 100, cy: 84, r: 4.5 },
      { id: 'button-2', tag: 'circle', cx: 100, cy: 100, r: 4.5 },
      { id: 'button-3', tag: 'circle', cx: 100, cy: 128, r: 5 },
    ],
    details: [
      { tag: 'circle', cx: 93, cy: 40, r: 2.5, fill: true },
      { tag: 'circle', cx: 107, cy: 40, r: 2.5, fill: true },
      { tag: 'path', d: 'M74 88 L 44 68 M126 88 L 156 68 M50 72 L 42 60 M150 72 L 158 60' },
    ],
  },
  {
    id: 'boat',
    title: 'Laivelis',
    regions: [
      BG,
      { id: 'sun', tag: 'circle', cx: 166, cy: 34, r: 18 },
      {
        id: 'water',
        tag: 'path',
        d: 'M-4 150 Q 21 140 46 150 T 96 150 T 146 150 T 196 150 L 204 150 L 204 204 L -4 204 Z',
      },
      { id: 'mast', tag: 'rect', x: 97, y: 38, width: 6, height: 92 },
      { id: 'flag', tag: 'polygon', points: '103,40 103,26 122,33' },
      { id: 'sail-l', tag: 'polygon', points: '93,48 93,122 46,122' },
      { id: 'sail-r', tag: 'polygon', points: '107,58 107,122 142,122' },
      { id: 'hull', tag: 'polygon', points: '34,128 166,128 148,162 52,162' },
      { id: 'window-1', tag: 'circle', cx: 78, cy: 144, r: 6 },
      { id: 'window-2', tag: 'circle', cx: 100, cy: 144, r: 6 },
      { id: 'window-3', tag: 'circle', cx: 122, cy: 144, r: 6 },
    ],
  },
  {
    id: 'ladybug',
    title: 'Boružė',
    regions: [
      BG,
      {
        id: 'leaf',
        tag: 'path',
        d: 'M14 176 C 30 70, 150 40, 188 28 C 180 120, 112 196, 14 176 Z',
      },
      { id: 'head', tag: 'circle', cx: 104, cy: 62, r: 24 },
      { id: 'body', tag: 'circle', cx: 104, cy: 112, r: 52 },
      { id: 'spot-1', tag: 'circle', cx: 80, cy: 96, r: 10 },
      { id: 'spot-2', tag: 'circle', cx: 128, cy: 96, r: 10 },
      { id: 'spot-3', tag: 'circle', cx: 78, cy: 134, r: 9 },
      { id: 'spot-4', tag: 'circle', cx: 130, cy: 134, r: 9 },
    ],
    details: [
      { tag: 'path', d: 'M104 60 L 104 164' },
      { tag: 'path', d: 'M96 42 Q 88 22 78 18 M112 42 Q 120 22 130 18' },
      { tag: 'circle', cx: 96, cy: 50, r: 3, fill: true },
      { tag: 'circle', cx: 112, cy: 50, r: 3, fill: true },
    ],
  },
  {
    id: 'rainbow',
    title: 'Vaivorykštė',
    regions: [
      BG,
      ground(166),
      { id: 'sun', tag: 'circle', cx: 170, cy: 32, r: 16 },
      band('band-1', 92, 80),
      band('band-2', 80, 68),
      band('band-3', 68, 56),
      band('band-4', 56, 44),
      band('band-5', 44, 32),
      { id: 'cloud-l1', tag: 'circle', cx: 22, cy: 152, r: 18 },
      { id: 'cloud-l2', tag: 'circle', cx: 44, cy: 144, r: 20 },
      { id: 'cloud-l3', tag: 'circle', cx: 64, cy: 154, r: 15 },
      { id: 'cloud-r1', tag: 'circle', cx: 178, cy: 152, r: 18 },
      { id: 'cloud-r2', tag: 'circle', cx: 156, cy: 144, r: 20 },
      { id: 'cloud-r3', tag: 'circle', cx: 136, cy: 154, r: 15 },
    ],
  },
];

export const getPicture = (id: string) => COLORING_PICTURES.find((p) => p.id === id);
