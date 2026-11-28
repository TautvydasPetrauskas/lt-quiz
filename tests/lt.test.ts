import { describe, expect, it } from 'vitest';

import { nounForCount, numberToWords } from '@/engine/lt';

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
