import type { ColorId } from './sprites';

/**
 * Simetrijos paveikslėliai („Simetrija“, `engine/generators/mirror.ts`) — VISAS paveikslėlis eilutėmis:
 * `#` — pirma spalva, `+` — antra, `.` — tuščia. Vertikalios ašies paveikslėliai simetriški kairė ↔ dešinė,
 * horizontalios — viršus ↔ apačia (testas tikrina). `name` — vardininkas: „Išėjo namelis!“ (balsas po užduoties).
 * `colors` — prasmingos spalvos (eglutė žalia, kamienas oranžinis); be jų — atsitiktinės.
 */
export type MirrorPicture = { name: string; rows: string[]; colors?: [ColorId, ColorId?] };

/** ★ — 4 langelių pločio (pusė 2), vienspalviai. Maži, bet atpažįstami. */
export const PICTURES_SMALL: MirrorPicture[] = [
  { name: 'širdelė', rows: ['#..#', '####', '####', '.##.'], colors: ['red'] },
  { name: 'namelis', rows: ['.##.', '####', '####', '#..#'] },
  { name: 'medis', rows: ['.##.', '####', '.##.', '.##.'], colors: ['green'] },
  { name: 'žmogeliukas', rows: ['.##.', '####', '.##.', '#..#'] },
  { name: 'raketa', rows: ['.##.', '.##.', '####', '#..#'] },
  { name: 'taurė', rows: ['####', '.##.', '.##.', '####'], colors: ['yellow'] },
  { name: 'karūna', rows: ['#..#', '####', '####'], colors: ['yellow'] },
  { name: 'grybas', rows: ['####', '####', '.##.'], colors: ['red'] },
  { name: 'katytė', rows: ['#..#', '####', '.##.'] },
];

/** ★★ — 6 langelių pločio (pusė 3), vienspalviai. */
export const PICTURES_MONO: MirrorPicture[] = [
  { name: 'širdelė', rows: ['##..##', '######', '.####.', '..##..'], colors: ['red'] },
  { name: 'namelis', rows: ['..##..', '.####.', '######', '##..##'] },
  { name: 'eglutė', rows: ['..##..', '.####.', '######', '..##..'], colors: ['green'] },
  { name: 'katinas', rows: ['#....#', '######', '#.##.#', '######'] },
  { name: 'drugelis', rows: ['##..##', '.####.', '.####.', '##..##'] },
  { name: 'taurė', rows: ['######', '.####.', '..##..', '.####.'], colors: ['yellow'] },
  { name: 'raketa', rows: ['..##..', '.####.', '.####.', '##..##'] },
  { name: 'karūna', rows: ['#.##.#', '######', '######'], colors: ['yellow'] },
  { name: 'robotas', rows: ['.####.', '#.##.#', '######', '.#..#.'] },
  { name: 'ledai', rows: ['.####.', '######', '.####.', '..##..'] },
  { name: 'grybas', rows: ['.####.', '######', '..##..', '..##..'], colors: ['red'] },
];

/** ★★★ — 6 langelių pločio, dvi spalvos (stogas ir sienos, laja ir kamienas…). */
export const PICTURES_TWO: MirrorPicture[] = [
  { name: 'namelis', rows: ['..##..', '.####.', '++++++', '++..++'], colors: ['red', 'yellow'] },
  { name: 'eglutė', rows: ['..##..', '.####.', '######', '..++..'], colors: ['green', 'orange'] },
  { name: 'ledai', rows: ['.####.', '######', '.++++.', '..++..'], colors: ['purple', 'orange'] },
  { name: 'grybas', rows: ['######', '#+##+#', '..++..', '..++..'], colors: ['red', 'yellow'] },
  { name: 'katinas', rows: ['#....#', '######', '#+##+#', '######'], colors: ['orange', 'green'] },
  { name: 'raketa', rows: ['..##..', '.#++#.', '.####.', '++..++'], colors: ['blue', 'orange'] },
  {
    name: 'drugelis',
    rows: ['##..##', '#+##+#', '.####.', '#+..+#'],
    colors: ['purple', 'yellow'],
  },
  { name: 'robotas', rows: ['.####.', '#+##+#', '######', '.+..+.'], colors: ['blue', 'yellow'] },
  { name: 'pelėda', rows: ['#....#', '#+##+#', '######', '.#..#.'], colors: ['orange', 'yellow'] },
];

/** ★★★★★ — horizontali ašis (viršus ↔ apačia), 4 pločio, dvi spalvos. */
export const PICTURES_TOP_BOTTOM: MirrorPicture[] = [
  { name: 'smėlio laikrodis', rows: ['####', '.++.', '.++.', '####'], colors: ['blue', 'yellow'] },
  {
    name: 'saldainis',
    rows: ['#..#', '.##.', '.++.', '.++.', '.##.', '#..#'],
    colors: ['red', 'yellow'],
  },
  { name: 'deimantas', rows: ['.##.', '#++#', '#++#', '.##.'], colors: ['blue', 'purple'] },
];
