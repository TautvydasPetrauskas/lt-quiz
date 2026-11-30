import type { Speech } from './types';

/**
 * audioKey = stabilus hash nuo normalizuoto teksto.
 * Tas pats tekstas → tas pats failas, nepriklausomai nuo generatoriaus. Pakeitus tekstą — naujas failas.
 */
export function speak(text: string): Speech {
  return { text, audioKey: audioKeyFor(text) };
}

export function normalizeSpeechText(text: string): string {
  return text.trim().replace(/\s+/g, ' ');
}

/** FNV-1a 32-bit → base36. Pakanka keliems tūkstančiams frazių; kolizijas tikrina testas. */
export function audioKeyFor(text: string): string {
  const s = normalizeSpeechText(text);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return `lt-${h.toString(36)}`;
}

// ─── Bendros frazės (UI grįžtamasis ryšys) ────────────────────────────────────

export const PRAISE = ['Šaunu!', 'Puiku!', 'Teisingai!', 'Taip!', 'Nuostabu!', 'Valio!'] as const;
export const TRY_AGAIN = [
  'Pabandyk dar kartą.',
  'Beveik! Pažiūrėk dar kartą.',
  'Hmm, ne visai. Bandyk dar.',
] as const;
/** Sesijos pabaigoje, kai bent vieno įgūdžio lygis pakilo. */
export const LEVEL_UP = 'Kitas lygis!';

export const SESSION_DONE = [
  'Valio! Visos užduotėlės įveiktos!',
  'Viskas padaryta! Puikus darbas!',
  'Super! Dar vienas rinkinys įveiktas!',
] as const;
export const UI_PHRASES = [
  ...PRAISE,
  ...TRY_AGAIN,
  ...SESSION_DONE,
  LEVEL_UP,
  'Pasirink, ką nori spręsti.',
  'Paspausk, kad išgirstum dar kartą.',
  'Laikas pailsėti. Iki kito karto!',
] as const;
