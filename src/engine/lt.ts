/**
 * Lietuvių kalbos pagalbinės funkcijos užduočių tekstams.
 *
 * Daiktavardžio forma po skaitvardžio:
 *  - 1, 21, 31 … (bet ne 11)          → vienaskaitos vardininkas: 1 obuolys
 *  - 2–9, 22–29 … (bet ne 12–19)      → daugiskaitos vardininkas: 3 obuoliai
 *  - 0, 10–20, 30, 40 …               → daugiskaitos kilmininkas: 10 obuolių
 */
export type NounForms = {
  /** Giminė — nuo jos priklauso skaitvardis: du obuoliai, bet dvi kriaušės. */
  gender: 'm' | 'f';
  /** vns. vardininkas: obuolys */
  nomSg: string;
  /** dgs. vardininkas: obuoliai */
  nomPl: string;
  /** dgs. kilmininkas: obuolių (naudojama „Kiek …?“) */
  genPl: string;
  /** vns. galininkas: obuolį („Paspausk vieną obuolį.“). Reikia tik ten, kur daiktavardis galininku. */
  accSg?: string;
  /** dgs. galininkas: obuolius („Paspausk tris obuolius.“) */
  accPl?: string;
};

export function nounForCount(n: number, f: NounForms): string {
  const abs = Math.abs(n);
  const lastTwo = abs % 100;
  const last = abs % 10;
  if (lastTwo >= 10 && lastTwo <= 20) {
    return f.genPl;
  }
  if (last === 1) {
    return f.nomSg;
  }
  if (last === 0) {
    return f.genPl;
  }
  return f.nomPl;
}

const UNITS = [
  'nulis',
  'vienas',
  'du',
  'trys',
  'keturi',
  'penki',
  'šeši',
  'septyni',
  'aštuoni',
  'devyni',
];
const UNITS_F = [
  'nulis',
  'viena',
  'dvi',
  'trys',
  'keturios',
  'penkios',
  'šešios',
  'septynios',
  'aštuonios',
  'devynios',
];
const TEENS = [
  'dešimt',
  'vienuolika',
  'dvylika',
  'trylika',
  'keturiolika',
  'penkiolika',
  'šešiolika',
  'septyniolika',
  'aštuoniolika',
  'devyniolika',
];
const TENS = [
  '',
  '',
  'dvidešimt',
  'trisdešimt',
  'keturiasdešimt',
  'penkiasdešimt',
  'šešiasdešimt',
  'septyniasdešimt',
  'aštuoniasdešimt',
  'devyniasdešimt',
];

/**
 * Skaičius žodžiais (vardininkas), 0–100. Reikalinga TTS ir „Rask skaičių septyni“.
 * gender "f" — derinimui su mot. g. daiktavardžiu: „septynios braškės“, „dvidešimt viena antis“.
 * Abstraktūs skaičiai (aritmetika, „Rask skaičių …“) — vyr. g. (default).
 */
export function numberToWords(n: number, gender: 'm' | 'f' = 'm'): string {
  const U = gender === 'f' ? UNITS_F : UNITS;
  if (!Number.isInteger(n) || n < 0 || n > 100) {
    throw new Error(`numberToWords: nepalaikoma ${n}`);
  }
  if (n === 100) {
    return 'šimtas';
  }
  if (n < 10) {
    return U[n] as string;
  }
  if (n < 20) {
    return TEENS[n - 10] as string;
  }
  const t = Math.floor(n / 10);
  const u = n % 10;
  return u === 0 ? (TENS[t] as string) : `${TENS[t]} ${U[u]}`;
}

/** Kilmininkas, vyr. g.: po „iki“, „be“, „nuo“ … — „Kiek trūksta iki dviejų?“ */
const UNITS_GEN = [
  'nulio',
  'vieno',
  'dviejų',
  'trijų',
  'keturių',
  'penkių',
  'šešių',
  'septynių',
  'aštuonių',
  'devynių',
];
const TEENS_GEN = [
  'dešimties',
  'vienuolikos',
  'dvylikos',
  'trylikos',
  'keturiolikos',
  'penkiolikos',
  'šešiolikos',
  'septyniolikos',
  'aštuoniolikos',
  'devyniolikos',
];

/**
 * Skaičius žodžiais **kilmininku** (vyr. g.), 0–20: „iki dviejų“, „iki dešimties“, „iki dvidešimties“.
 * Sudurtinių (21+) kilmininko nėra sąmoningai — abejotina norma, prieš naudojant klausti founderio.
 */
export function numberToWordsGen(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 20) {
    throw new Error(`numberToWordsGen: nepalaikoma ${n} (tik 0–20)`);
  }
  if (n === 20) {
    return 'dvidešimties';
  }

  return (n < 10 ? UNITS_GEN[n] : TEENS_GEN[n - 10]) as string;
}

/** Galininkas, vyr. g.: po „prieš“ — „Koks skaičius eina prieš penkis?“ Dešimt–dvidešimt nekaitomi. */
const UNITS_ACC = [
  'nulį',
  'vieną',
  'du',
  'tris',
  'keturis',
  'penkis',
  'šešis',
  'septynis',
  'aštuonis',
  'devynis',
];

/** Skaičius žodžiais **galininku** (vyr. g.), 0–20. Sudurtinių nėra — kaip ir `numberToWordsGen`. */
export function numberToWordsAcc(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 20) {
    throw new Error(`numberToWordsAcc: nepalaikoma ${n} (tik 0–20)`);
  }

  return n < 10 ? (UNITS_ACC[n] as string) : numberToWords(n);
}

const UNITS_ACC_F = [
  'nulį',
  'vieną',
  'dvi',
  'tris',
  'keturias',
  'penkias',
  'šešias',
  'septynias',
  'aštuonias',
  'devynias',
];

/**
 * Skaičius be daiktavardžio **galininku** pagal giminę, 1–20: „Gavai dar du / dvi“, „Atidavei vieną“.
 * 10–20 nekaitomi („dešimt“, „dvylika“).
 */
export function numberToWordsAccG(n: number, gender: 'm' | 'f'): string {
  if (gender === 'm' || n >= 10) {
    return numberToWordsAcc(n);
  }
  if (!Number.isInteger(n) || n < 0) {
    throw new Error(`numberToWordsAccG: nepalaikoma ${n}`);
  }

  return UNITS_ACC_F[n] as string;
}

/**
 * „N daiktų“ **galininku** su derinimu pagal giminę, 1–20: „vieną obuolį“, „dvi kriaušes“,
 * „keturis obuolius“, „keturias braškes“, „dešimt obuolių“ (10–20 — dgs. kilmininkas, kaip vardininke).
 */
export function countAcc(n: number, f: NounForms): string {
  if (!Number.isInteger(n) || n < 1 || n > 20) {
    throw new Error(`countAcc: nepalaikoma ${n} (tik 1–20)`);
  }
  if (!f.accSg || !f.accPl) {
    throw new Error(`countAcc: „${f.nomSg}“ neturi galininko formų`);
  }
  if (n >= 10) {
    return `${numberToWords(n)} ${f.genPl}`;
  }
  const num = (f.gender === 'f' ? UNITS_ACC_F : UNITS_ACC)[n] as string;

  return `${num} ${n === 1 ? f.accSg : f.accPl}`;
}

/** Kelintiniai skaitvardžiai (vardininkas), 1–10: pirmas/pirma, antras/antra … */
const ORDINALS = [
  'pirm',
  'antr',
  'treči',
  'ketvirt',
  'penkt',
  'šešt',
  'septint',
  'aštunt',
  'devint',
  'dešimt',
  'vienuolikt',
  'dvylikt',
];

export function ordinal(n: number, gender: 'm' | 'f' = 'm'): string {
  const stem = ORDINALS[n - 1];
  if (!stem) {
    throw new Error(`ordinal: nepalaikoma ${n} (tik 1–12)`);
  }

  return stem + (gender === 'f' ? 'a' : 'as');
}

/**
 * Valandos (mot. g. kelintinis): „trečia valanda“ (vard.), „rodo trečią valandą“ (gal.),
 * „pusė ketvirtos“ (kilm.). 1–12.
 */
export function hourWord(n: number, c: 'nom' | 'acc' | 'gen'): string {
  const nom = ordinal(n, 'f');
  return c === 'nom' ? nom : nom.slice(0, -1) + (c === 'acc' ? 'ą' : 'os');
}

/** Kelintinis vietininku, vyr. g.: 1 → „pirmame“, 3 → „trečiame“ (… vagonėlyje). */
export function ordinalLocative(n: number): string {
  return ordinal(n, 'm').replace(/as$/, 'ame');
}

/** Aukščiausiasis laipsnis / lyginamasis pagal giminę: didžiausias/didžiausia, didesnis/didesnė. */
export const SIZE_WORDS = {
  bigger: { m: 'didesnis', f: 'didesnė' },
  smaller: { m: 'mažesnis', f: 'mažesnė' },
  biggest: { m: 'didžiausias', f: 'didžiausia' },
  smallest: { m: 'mažiausias', f: 'mažiausia' },
} as const;

export function capitalize(s: string): string {
  return s.charAt(0).toLocaleUpperCase('lt') + s.slice(1);
}

// ─── Skaičiaus sandara (1 klasė) ─────────────────────────────────────────────

/** „dešimtis“ — **moteriškoji** giminė: viena dešimtis, dvi dešimtys, penkios dešimtys, dešimt dešimčių. */
export const DESIMTIS: NounForms = {
  gender: 'f',
  nomSg: 'dešimtis',
  nomPl: 'dešimtys',
  genPl: 'dešimčių',
};
/** „vienetas“ — vyriškoji giminė: vienas vienetas, du vienetai, keturiolika vienetų. */
export const VIENETAS: NounForms = {
  gender: 'm',
  nomSg: 'vienetas',
  nomPl: 'vienetai',
  genPl: 'vienetų',
};

/** „N daiktų“ vardininku su derinimu: „dvi dešimtys“, „keturi vienetai“, „keturiolika vienetų“. 1–99. */
export function countNom(n: number, f: NounForms): string {
  if (!Number.isInteger(n) || n < 1 || n > 99) {
    throw new Error(`countNom: nepalaikoma ${n} (tik 1–99)`);
  }
  return `${numberToWords(n, f.gender)} ${nounForCount(n, f)}`;
}

/**
 * Skaičiaus sandara žodžiais: „Trys dešimtys ir keturi vienetai“, „Dvi dešimtys“ (be vienetų),
 * „Trys vienetai“ (be dešimčių). Vienetų gali būti ir ≥ 10 (atrišus dešimtį: „dvi dešimtys ir keturiolika vienetų“).
 */
export function tensOnesWords(tens: number, ones: number): string {
  const parts = [
    tens > 0 ? countNom(tens, DESIMTIS) : '',
    ones > 0 ? countNom(ones, VIENETAS) : '',
  ].filter(Boolean);
  if (parts.length === 0) {
    throw new Error('tensOnesWords: 0 dešimčių ir 0 vienetų');
  }
  return capitalize(parts.join(' ir '));
}
