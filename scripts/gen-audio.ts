/**
 * Sugeneruoja visų frazių MP3 failus iš anksto.
 *
 *   npm run audio:list   — parodo, kiek frazių ir kurių trūksta (be API kvietimų)
 *   npm run audio:gen    — sugeneruoja TRŪKSTAMAS (esamų neliečia)
 *   npm run audio:gen -- --force "Kiek obuolių?"   — pergeneruoja vieną frazę
 *
 * Rezultatas: public/audio/<audioKey>.mp3 + public/audio/manifest.json (key → tekstas, tiekėjas, data).
 * Manifest commitinamas — matosi, kuo sugeneruota kiekviena frazė.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { GENERATORS } from '../src/engine/generators';
import { audioKeyFor, normalizeSpeechText, UI_PHRASES } from '../src/engine/speech';

try {
  process.loadEnvFile?.('.env');
} catch {
  /* .env nebūtinas dry-run'ui */
}

const OUT = join(process.cwd(), 'public', 'audio');
const MANIFEST = join(OUT, 'manifest.json');
type Manifest = Record<string, { text: string; provider: string; generatedAt: string }>;

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const forceIdx = args.indexOf('--force');
const forceText = forceIdx >= 0 ? args[forceIdx + 1] : undefined;

const phrases = [
  ...new Set([...UI_PHRASES, ...GENERATORS.flatMap((g) => g.phrases())].map(normalizeSpeechText)),
].toSorted();
mkdirSync(OUT, { recursive: true });
const manifest: Manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};

const todo = phrases.filter((t) => {
  const key = audioKeyFor(t);
  if (forceText) {
    return t === normalizeSpeechText(forceText);
  }
  return !existsSync(join(OUT, `${key}.mp3`));
});

console.log(
  `Frazių iš viso: ${phrases.length}. Trūksta: ${todo.length}. Simbolių generuoti: ${todo.join('').length}.`,
);
if (dryRun) {
  for (const t of todo.slice(0, 30)) {
    console.log(`  · ${t}`);
  }
  if (todo.length > 30) {
    console.log(`  … ir dar ${todo.length - 30}`);
  }
  process.exit(0);
}

const { getProvider } = await import('./tts/providers');
const provider = getProvider();
let done = 0;
for (const text of todo) {
  const key = audioKeyFor(text);
  const bytes = await provider.synthesize(text);
  writeFileSync(join(OUT, `${key}.mp3`), bytes);
  manifest[key] = { text, provider: provider.name, generatedAt: new Date().toISOString() };
  done++;
  if (done % 25 === 0) {
    writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
    console.log(`  ${done}/${todo.length}`);
  }
  await new Promise((r) => setTimeout(r, 120)); // švelnus rate limit
}
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`Sugeneruota ${done} failų (${provider.name}).`);
