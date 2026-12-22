import type { SpriteId } from './sprites';

/**
 * Priešingybės (priešmokyklinio programa, Kalbinis A6 „antonimai“; 20 dok. #3).
 * Kiekviena savybė — būdvardis abiem giminėm; daiktai — esami sprite'ai su VISOMIS savybėmis, kurias vaikas galėtų
 * jiems priskirti (pelė ir maža, ir lengva, ir greita). Taip variantuose niekada nebus antro tinkamo atsakymo.
 */
export type Prop =
  | 'big'
  | 'small'
  | 'heavy'
  | 'light'
  | 'fast'
  | 'slow'
  | 'hot'
  | 'cold'
  | 'young'
  | 'old';

export const OPPOSITE: Record<Prop, Prop> = {
  big: 'small',
  small: 'big',
  heavy: 'light',
  light: 'heavy',
  fast: 'slow',
  slow: 'fast',
  hot: 'cold',
  cold: 'hot',
  young: 'old',
  old: 'young',
};

export const PROPS = Object.keys(OPPOSITE) as Prop[];

export const PROP_ADJ: Record<Prop, { m: string; f: string }> = {
  big: { m: 'didelis', f: 'didelė' },
  small: { m: 'mažas', f: 'maža' },
  heavy: { m: 'sunkus', f: 'sunki' },
  light: { m: 'lengvas', f: 'lengva' },
  fast: { m: 'greitas', f: 'greita' },
  slow: { m: 'lėtas', f: 'lėta' },
  hot: { m: 'karštas', f: 'karšta' },
  cold: { m: 'šaltas', f: 'šalta' },
  young: { m: 'jaunas', f: 'jauna' },
  old: { m: 'senas', f: 'sena' },
};

/**
 * Matmenys, kur bet kuris daiktas „turi“ savybę (bet kas yra kažkiek didelis ar mažas, sunkus ar lengvas, juda
 * greitai ar lėtai). Ten klaidingi variantai — tik daiktai su klausiama savybe (visi kiti didelis, vienas mažas).
 * Temperatūroje ir amžiuje galima rodyti ir neutralius daiktus (dramblys nei karštas, nei šaltas).
 */
export const STRICT: Prop[] = ['big', 'small', 'heavy', 'light', 'fast', 'slow'];

/** Daiktas → visos jo savybės. Pirma — „ryškiausia“ (ja daiktas pristatomas klausime). */
export const THINGS: Partial<Record<SpriteId, Prop[]>> = {
  elephant: ['big', 'heavy'],
  whale: ['big', 'heavy'],
  hippo: ['heavy', 'big'],
  mouse: ['small', 'light', 'fast'],
  ladybug: ['small', 'light'],
  hare: ['fast'],
  horse: ['fast', 'big', 'heavy'],
  snail: ['slow', 'small', 'light'],
  turtle: ['slow'],
  stone: ['heavy'],
  leaf: ['light', 'small'],
  balloon: ['light'],
  desert: ['hot'],
  summer: ['hot'],
  snowflake: ['cold', 'small', 'light'],
  iceberg: ['cold', 'big', 'heavy'],
  baby: ['young', 'small', 'light'],
  chick: ['young', 'small', 'light'],
  grandma: ['old'],
};
