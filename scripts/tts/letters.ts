import { LETTERS } from '../../src/content/letters';

const SOUND = new Map(
  LETTERS.flatMap((l) => [[l.upper, l.sound] as const, [l.lower, l.sound] as const]),
);

/**
 * Ekrane „Rask raidę M“, balsui — garsas: „Rask raidę mmm“ (founderis 2026-12-18).
 * Keičiama tik pavienė raidė po „raidę / raide / raidė“; audioKey lieka nuo ekrano teksto.
 */
export const ttsLetters = (text: string): string =>
  text.replace(
    /(raidę|raide|raidė)(\s+)(\p{L})(?=[\s,.?!]|$)/gu,
    (all, word: string, sp: string, ch: string) => {
      const sound = SOUND.get(ch);
      return sound ? `${word}${sp}${sound}` : all;
    },
  );
