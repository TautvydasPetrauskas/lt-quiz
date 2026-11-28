import { describe, expect, it } from 'vitest';

import { COLORS } from '@/content/sprites';
import { addition, subtraction } from '@/engine/generators/arithmetic';
import { numberBonds } from '@/engine/generators/number-bonds';
import { nounForCount, numberToWords, numberToWordsAcc, numberToWordsGen } from '@/engine/lt';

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

describe('aritmetikos frazės (founderio formuluotė: pridėti / atimti, iš viso)', () => {
  it('klausimai su skaičiais, taisyklingi linksniai', () => {
    const add = addition.phrases();
    const sub = subtraction.phrases();
    expect(add).toContain('Trys pridėti penki. Kiek bus iš viso?');
    expect(add).toContain('Kiek reikia pridėti prie trijų, kad būtų aštuoni?');
    expect(add).toContain('Trys pridėti penki – aštuoni.');
    expect(sub).toContain('Aštuoni atimti trys. Kiek liks?');
    expect(sub).toContain('Kiek reikia atimti iš aštuonių, kad liktų penki?');
    expect([...add, ...sub].some((p) => /kartu\?|Kiek liko\?| ir .* – /.test(p))).toBe(false);
  });
});
