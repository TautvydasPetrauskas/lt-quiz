import { type Paint, paintHex } from '@/content/drawing';

/**
 * Pelės žymekliai spalvinimui (founderis: „kempinė galėtų būti kursorius — aiškiau“).
 * SVG data URL: kempinė trinant, pasirinktos spalvos lašas dažant. Liečiant ekraną žymeklio nėra — ten
 * aiškumą duoda paryškintas pasirinktas burbulas.
 */
const url = (svg: string, x: number, y: number) =>
  `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}") ${x} ${y}, pointer`;

export const SPONGE_CURSOR = url(
  "<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><text x='2' y='32' font-size='30'>🧽</text></svg>",
  8,
  8,
);

export const paintCursor = (p: Paint) =>
  url(
    `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='40'><path d='M16 3 C 16 3, 4 18, 4 26 A 12 12 0 0 0 28 26 C 28 18, 16 3, 16 3 Z' fill='${paintHex(p)}' stroke='#2B2540' stroke-width='3' stroke-linejoin='round'/></svg>`,
    16,
    36,
  );
