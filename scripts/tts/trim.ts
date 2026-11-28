/**
 * Nukerpa tylą frazės pradžioje ir pabaigoje (Azure prideda ~0,4 s prieš ir ~1,2 s po —
 * „Taip!“ trukdavo 2,3 s vietoj 0,6 s; pagyrimas + paaiškinimas nesutilpdavo, viskas „tempėsi“).
 * Paliekama 40 ms pradžioje ir 120 ms pabaigoje, kad žodis neskambėtų nukąstas.
 *
 * Reikia `ffmpeg` (macOS: `brew install ffmpeg`). Naudojama tik generuojant, ne naršyklėje.
 */
import { spawnSync } from 'node:child_process';

/** −50 dB — žemiau tylių priebalsių (š, s, f) pradžios, kad jų nenukirptų. */
const THRESHOLD = '-50dB';
const LEAD_S = 0.04;
const TAIL_S = 0.12;

// Pradžios tylą pridedam apvertę (apad + areverse), ne `adelay` — su `adelay` ~12 % failų
// libmp3lame lūždavo („Error encoding a frame: Invalid argument“).
const FILTER = [
  `silenceremove=start_periods=1:start_duration=0:start_threshold=${THRESHOLD}`,
  'areverse',
  `silenceremove=start_periods=1:start_duration=0:start_threshold=${THRESHOLD}`,
  `apad=pad_dur=${LEAD_S}`,
  'areverse',
  `apad=pad_dur=${TAIL_S}`,
].join(',');

export function trimSilence(mp3: Uint8Array): Uint8Array {
  const res = spawnSync(
    'ffmpeg',
    [
      '-v',
      'error',
      '-f',
      'mp3',
      '-i',
      'pipe:0',
      '-af',
      FILTER,
      // toks pat formatas kaip Azure: 24 kHz mono, 48 kbps
      '-ar',
      '24000',
      '-ac',
      '1',
      '-codec:a',
      'libmp3lame',
      '-b:a',
      '48k',
      '-f',
      'mp3',
      'pipe:1',
    ],
    { input: mp3, maxBuffer: 16 * 1024 * 1024 },
  );
  if (res.error) {
    throw new Error(
      `Nepavyko paleisti ffmpeg (įdiekite: brew install ffmpeg): ${res.error.message}`,
    );
  }
  if (res.status !== 0 || res.stdout.length === 0) {
    throw new Error(`ffmpeg klaida: ${res.stderr.toString().trim()}`);
  }

  return new Uint8Array(res.stdout);
}
