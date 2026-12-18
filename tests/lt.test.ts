import { describe, expect, it } from 'vitest';

import { COLORS, SPRITES } from '@/content/sprites';
import { addition, subtraction } from '@/engine/generators/arithmetic';
import { numberBonds } from '@/engine/generators/number-bonds';
import { placeExplain } from '@/engine/generators/place-value';
import {
  countAcc,
  countNom,
  DESIMTIS,
  tensOnesWords,
  VIENETAS,
  nounForCount,
  numberToWords,
  numberToWordsAcc,
  numberToWordsGen,
  hourWord,
  ordinal,
  ordinalLocative,
} from '@/engine/lt';

const apple = { gender: 'm' as const, nomSg: 'obuolys', nomPl: 'obuoliai', genPl: 'obuolių' };

describe('nounForCount', () => {
  it.each([
    [0, 'obuolių'],
    [1, 'obuolys'],
    [2, 'obuoliai'],
    [9, 'obuoliai'],
    [10, 'obuolių'],
    [11, 'obuolių'],
    [15, 'obuolių'],
    [19, 'obuolių'],
    [20, 'obuolių'],
    [21, 'obuolys'],
    [22, 'obuoliai'],
    [30, 'obuolių'],
    [101, 'obuolys'],
    [111, 'obuolių'],
  ])('%i → %s', (n, expected) => expect(nounForCount(n, apple)).toBe(expected));
});

describe('numberToWords', () => {
  it.each([
    [0, 'nulis'],
    [7, 'septyni'],
    [10, 'dešimt'],
    [12, 'dvylika'],
    [20, 'dvidešimt'],
    [21, 'dvidešimt vienas'],
    [100, 'šimtas'],
  ])('%i → %s', (n, w) => expect(numberToWords(n)).toBe(w));
});

describe('giminė', () => {
  it.each([
    [1, 'viena'],
    [2, 'dvi'],
    [4, 'keturios'],
    [8, 'aštuonios'],
    [11, 'vienuolika'],
    [21, 'dvidešimt viena'],
  ])('mot. g. %i → %s', (n, w) => expect(numberToWords(n, 'f')).toBe(w));
});

describe('numberToWordsGen (kilmininkas)', () => {
  it.each([
    [0, 'nulio'],
    [1, 'vieno'],
    [2, 'dviejų'],
    [3, 'trijų'],
    [4, 'keturių'],
    [7, 'septynių'],
    [10, 'dešimties'],
    [11, 'vienuolikos'],
    [12, 'dvylikos'],
    [19, 'devyniolikos'],
    [20, 'dvidešimties'],
  ])('%i → %s', (n, w) => expect(numberToWordsGen(n)).toBe(w));

  it('sudurtinių nepalaiko (abejotina norma)', () => {
    expect(() => numberToWordsGen(21)).toThrow('nepalaikoma 21');
  });
});

describe('numberToWordsAcc (galininkas)', () => {
  it.each([
    [0, 'nulį'],
    [1, 'vieną'],
    [2, 'du'],
    [3, 'tris'],
    [4, 'keturis'],
    [9, 'devynis'],
    [10, 'dešimt'],
    [12, 'dvylika'],
    [20, 'dvidešimt'],
  ])('%i → %s', (n, w) => expect(numberToWordsAcc(n)).toBe(w));

  it('sudurtinių nepalaiko', () => {
    expect(() => numberToWordsAcc(21)).toThrow('nepalaikoma 21');
  });
});

describe('spalvų galininkas dgs. derinamas su gimine', () => {
  it.each([
    ['red', 'm', 'raudonus'],
    ['red', 'f', 'raudonas'],
    ['green', 'm', 'žalius'],
    ['green', 'f', 'žalias'],
    ['orange', 'm', 'oranžinius'],
    ['orange', 'f', 'oranžines'],
    ['purple', 'f', 'violetines'],
  ] as const)('%s + %s → %s', (c, g, w) => expect(COLORS[c].accPl[g]).toBe(w));
});

describe('„Kiek trūksta iki …?“ — kilmininkas', () => {
  it('nėra vardininko po „iki“', () => {
    const prompts = numberBonds.phrases().filter((p) => p.startsWith('Kiek trūksta iki'));
    expect(prompts).toContain('Kiek trūksta iki dviejų?');
    expect(prompts).toContain('Kiek trūksta iki dešimties?');
    expect(prompts.some((p) => / iki (du|trys|keturi|penki|dešimt)\?/.test(p))).toBe(false);
  });
});

describe('aritmetikos frazės (variantas D: „iš … atimk tris“, „minus … lygu“)', () => {
  it('klausimai su skaičiais, taisyklingi linksniai', () => {
    const add = addition.phrases();
    const sub = subtraction.phrases();
    expect(add).toContain('Prie trijų pridėk penkis. Kiek bus?');
    expect(add).toContain('Prie vieno pridėk vieną. Kiek bus?');
    expect(add).toContain('Prie dviejų pridėk dešimt. Kiek bus?');
    expect(add).toContain('Kiek reikia pridėti prie trijų, kad būtų aštuoni?');
    expect(add).toContain('Trys plius penki lygu aštuoni!');
    expect(sub).toContain('Iš aštuonių atimk tris. Kiek liks?');
    expect(sub).toContain('Iš penkiolikos atimk keturis. Kiek liks?');
    expect(sub).toContain('Kiek reikia atimti iš aštuonių, kad liktų penki?');
    expect(sub).toContain('Aštuoni minus trys lygu penki!');
    // jokių „atimti trys“ (veiksmažodis kaip ženklo vardas) ir brūkšnio vietoj „lygu“
    expect([...add, ...sub].some((p) => /pridėti \S+\.|atimti \S+\.| – /.test(p))).toBe(false);
  });
});

describe('countAcc (galininkas: „Paspausk …“)', () => {
  it.each([
    [1, 'apple', 'vieną obuolį'],
    [2, 'apple', 'du obuolius'],
    [3, 'apple', 'tris obuolius'],
    [4, 'apple', 'keturis obuolius'],
    [1, 'pear', 'vieną kriaušę'],
    [2, 'pear', 'dvi kriaušes'],
    [4, 'pear', 'keturias kriaušes'],
    [9, 'duck', 'devynias antis'],
    [2, 'dog', 'du šunis'],
    [1, 'dog', 'vieną šunį'],
    [10, 'apple', 'dešimt obuolių'],
  ] as const)('%i %s → %s', (n, id, w) => expect(countAcc(n, SPRITES[id].noun)).toBe(w));

  it("visi sprite'ai turi galininko formas", () => {
    for (const s of Object.values(SPRITES)) {
      expect(() => countAcc(2, s.noun)).not.toThrow();
    }
  });
});

describe('ordinal (kelintiniai)', () => {
  it.each([
    [1, 'm', 'pirmas'],
    [1, 'f', 'pirma'],
    [3, 'm', 'trečias'],
    [3, 'f', 'trečia'],
    [4, 'm', 'ketvirtas'],
    [7, 'f', 'septinta'],
  ] as const)('%i %s → %s', (n, g, w) => expect(ordinal(n, g)).toBe(w));

  it.each([
    [1, 'pirmame'],
    [2, 'antrame'],
    [3, 'trečiame'],
    [4, 'ketvirtame'],
    [5, 'penktame'],
  ] as const)('vietininkas %i → %s (vagonėlyje)', (n, w) => expect(ordinalLocative(n)).toBe(w));

  it.each([
    [3, 'nom', 'trečia'],
    [3, 'acc', 'trečią'],
    [4, 'gen', 'ketvirtos'],
    [1, 'gen', 'pirmos'],
    [11, 'nom', 'vienuolikta'],
    [12, 'acc', 'dvyliktą'],
    [12, 'gen', 'dvyliktos'],
  ] as const)('valanda %i %s → %s', (n, c, w) => expect(hourWord(n, c)).toBe(w));
});

describe('uždaviniai balsu ir „paspausk tiek, kiek bus“', () => {
  it('galininkas pagal giminę', async () => {
    const { tapResult, wordProblems } = await import('@/engine/generators/word-problems');
    const wp = wordProblems.phrases();
    expect(wp).toContain('Turėjai tris obuolius. Gavai dar du. Kiek dabar turi?');
    expect(wp).toContain('Turėjai tris kriaušes. Gavai dar dvi. Kiek dabar turi?');
    expect(wp).toContain('Turėjai vieną kriaušę. Gavai dar vieną. Kiek dabar turi?');
    expect(wp).toContain('Turėjai penkias braškes. Atidavei draugui dvi. Kiek liko?');
    expect(wp).toContain('Turėjai dvylika obuolių. Atidavei draugui tris. Kiek liko?');
    const tr = tapResult.phrases();
    expect(tr).toContain('Prie dviejų pridėk tris. Paspausk tiek, kiek bus.');
    expect(tr).toContain('Iš septynių atimk tris. Paspausk tiek, kiek liks.');
  });
});

describe('skaičiaus sandara (1 klasė): „dešimtis“ — mot. g., „vienetas“ — vyr. g.', () => {
  it.each([
    [1, 'viena dešimtis'],
    [2, 'dvi dešimtys'],
    [3, 'trys dešimtys'],
    [4, 'keturios dešimtys'],
    [5, 'penkios dešimtys'],
    [9, 'devynios dešimtys'],
    [10, 'dešimt dešimčių'],
  ] as const)('%i → %s', (n, w) => expect(countNom(n, DESIMTIS)).toBe(w));

  it.each([
    [1, 'vienas vienetas'],
    [2, 'du vienetai'],
    [4, 'keturi vienetai'],
    [9, 'devyni vienetai'],
    [10, 'dešimt vienetų'],
    [14, 'keturiolika vienetų'],
  ] as const)('%i → %s', (n, w) => expect(countNom(n, VIENETAS)).toBe(w));

  it('sandara sakiniu: be nulio dalies, su „ir“', () => {
    expect(tensOnesWords(3, 4)).toBe('Trys dešimtys ir keturi vienetai');
    expect(tensOnesWords(1, 1)).toBe('Viena dešimtis ir vienas vienetas');
    expect(tensOnesWords(2, 0)).toBe('Dvi dešimtys');
    expect(tensOnesWords(0, 3)).toBe('Trys vienetai');
    expect(tensOnesWords(2, 14)).toBe('Dvi dešimtys ir keturiolika vienetų');
    expect(placeExplain(3, 4)).toBe('Trys dešimtys ir keturi vienetai – trisdešimt keturi.');
    expect(placeExplain(4, 0)).toBe('Keturios dešimtys – keturiasdešimt.');
    expect(placeExplain(5, 2)).toBe('Penkios dešimtys ir du vienetai – penkiasdešimt du.');
  });
});
