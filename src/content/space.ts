import type { SpriteId } from './sprites';

/**
 * „Kur padėti?“ (erdvės žodžiai: ant, po, šalia, kairėje, dešinėje, tarp) — founderis 2026-12-14 išsirinko „Erdvę“,
 * Codex auditas 2026-12-15 pasiūlė, kad vaikas pats padėtų daiktą (ne rinktųsi iš paveikslėlių).
 *
 * Baldai — scenos pagrindas. Formos linksniams po prielinksnių: „ant kėdutės“ (kilm.), „po kėdute“ (įnag.).
 * `on` / `under` — kur daiktas atsiduria ant paveikslėlio (dalimis nuo kairio viršutinio kampo, centras):
 * pagal `public/sprites/<id>.webp` — kėdutės sėdynė ~50 % aukščio, lovytės antklodė ~45 %.
 */
export type Furniture = {
  sprite: SpriteId;
  gen: string;
  ins: string;
  /** skaitymui — trumpas žodis be mažybinės priesagos: „KATĖ ANT LOVOS“, „ŠUO PO KĖDE“ */
  read: { gen: string; ins: string };
  on: { x: number; y: number };
  /** `s` — padėto daikto dydis (dalis baldo): po lovyte vietos mažai */
  under: { x: number; y: number; s: number };
  /** „virš“ — ore virš baldo viršaus (gali būti ir šiek tiek virš paveikslėlio rėmo) */
  above: { x: number; y: number };
};

export const FURNITURE: Furniture[] = [
  {
    sprite: 'chair',
    gen: 'kėdutės',
    ins: 'kėdute',
    read: { gen: 'kėdės', ins: 'kėde' },
    on: { x: 0.64, y: 0.34 },
    under: { x: 0.52, y: 0.75, s: 0.32 },
    above: { x: 0.62, y: -0.1 },
  },
  {
    sprite: 'bed',
    gen: 'lovytės',
    ins: 'lovyte',
    read: { gen: 'lovos', ins: 'lova' },
    on: { x: 0.62, y: 0.3 },
    under: { x: 0.5, y: 0.75, s: 0.26 },
    above: { x: 0.55, y: -0.12 },
  },
];

/** Daiktai, kuriuos dedam (natūralu padėti ant kėdutės ir po ja). Formos — iš `SPRITES[id].noun`. */
export const PLACEABLE: SpriteId[] = [
  'ball',
  'teddy',
  'apple',
  'pear',
  'banana',
  'car',
  'cupcake',
  'cat',
  'dog',
  'duck',
];

/** „Virš“ klausiama tik apie tai, kas natūraliai būna ore (ne „padėk meškiuką virš kėdutės“). */
export const FLYING: SpriteId[] = ['balloon', 'butterfly', 'bee', 'owl'];
