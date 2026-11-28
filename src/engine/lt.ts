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

export function capitalize(s: string): string {
  return s.charAt(0).toLocaleUpperCase('lt') + s.slice(1);
}
