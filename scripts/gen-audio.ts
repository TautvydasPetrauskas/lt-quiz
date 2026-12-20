import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { TOPIC_PHRASES } from '../src/content/catalog';
import { DRAWING_PHRASES } from '../src/content/drawing';
import { GOALS_PHRASES } from '../src/content/goals';
import { CBN_PHRASES } from '../src/engine/color-by-number';
import { GENERATORS } from '../src/engine/generators';
import { PICNIC_PHRASES } from '../src/engine/picnic';
import { audioKeyFor, normalizeSpeechText, UI_PHRASES } from '../src/engine/speech';
import { HUNT_PHRASES } from '../src/engine/treasure';
/**
 * Sugeneruoja visų frazių MP3 failus iš anksto.
 *
 *   npm run audio:list   — parodo, kiek frazių ir kurių trūksta (be API kvietimų)
 *   npm run audio:gen    — sugeneruoja TRŪKSTAMAS (esamų neliečia)
 *   npm run audio:gen -- --force "Kiek obuolių?"   — pergeneruoja vieną frazę
 *   npm run audio:gen -- --trim-existing   — nukerpa tylą jau sugeneruotuose (be API kvietimų)
 *   npm run audio:gen -- --prune   — ištrina garsus frazių, kurių nebėra (išimtos užduotys)
 *   npm run audio:gen -- --limit 10   — tik N trūkstamų, įvairių (perklausyti prieš generuojant visas)
 *
 * Rezultatas: public/audio/<audioKey>.mp3 + public/audio/manifest.json (key → tekstas, tiekėjas, data).
 * Manifest commitinamas — matosi, kuo sugeneruota kiekviena frazė.
 */
import { ttsLetters } from './tts/letters';
import { trimSilence } from './tts/trim';

try {
  process.loadEnvFile?.('.env');
} catch {
  /* .env nebūtinas dry-run'ui */
}

const OUT = join(process.cwd(), 'public', 'audio');
const MANIFEST = join(OUT, 'manifest.json');
type Manifest = Record<
  string,
  {
    text: string;
    provider: string;
    generatedAt: string;
    /** tyla nukirpta (scripts/tts/trim.ts) */ trimmed?: boolean;
  }
>;

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const trimExisting = args.includes('--trim-existing');
const forceIdx = args.indexOf('--force');
const forceText = forceIdx >= 0 ? args[forceIdx + 1] : undefined;
const limitIdx = args.indexOf('--limit');
const limit = limitIdx >= 0 ? Number(args[limitIdx + 1]) : Infinity;
if (Number.isNaN(limit) || limit < 1) {
  console.error('--limit reikia teigiamo skaičiaus, pvz. --limit 10');
  process.exit(1);
}

const phrases = [
  ...new Set(
    [
      ...UI_PHRASES,
      ...TOPIC_PHRASES,
      ...DRAWING_PHRASES,
      ...GOALS_PHRASES,
      ...PICNIC_PHRASES,
      ...HUNT_PHRASES,
      ...CBN_PHRASES,
      ...GENERATORS.flatMap((g) => g.phrases()),
    ].map(normalizeSpeechText),
  ),
].toSorted();
mkdirSync(OUT, { recursive: true });
const manifest: Manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};

if (args.includes('--prune')) {
  const keep = new Set(phrases.map(audioKeyFor));
  let n = 0;
  for (const f of readdirSync(OUT)) {
    const key = f.replace(/\.mp3$/, '');
    if (f.endsWith('.mp3') && !keep.has(key)) {
      rmSync(join(OUT, f));
      delete manifest[key];
      n++;
    }
  }
  writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
  console.log(`Ištrinta nebenaudojamų garsų: ${n}.`);
  process.exit(0);
}

const missing = phrases.filter((t) => {
  const key = audioKeyFor(t);
  if (forceText) {
    return t === normalizeSpeechText(forceText);
  }
  return !existsSync(join(OUT, `${key}.mp3`));
});
// --limit: po vieną iš kiekvieno šaltinio paeiliui (UI, temos, kiekvienas generatorius) —
// kad perklausai būtų įvairių frazių, ne vien aritmetika abėcėlės tvarka.
function sampleAcrossSources(n: number): string[] {
  const missingSet = new Set(missing);
  const sources = [
    UI_PHRASES,
    TOPIC_PHRASES,
    DRAWING_PHRASES,
    GOALS_PHRASES,
    PICNIC_PHRASES,
    HUNT_PHRASES,
    CBN_PHRASES,
    ...GENERATORS.map((g) => g.phrases()),
  ].map((list) => [...new Set(list.map(normalizeSpeechText))].filter((t) => missingSet.has(t)));
  const out: string[] = [];
  for (let round = 0; out.length < n && sources.some((l) => l.length > round); round++) {
    for (const list of sources) {
      const t = list[round];
      if (t && !out.includes(t) && out.length < n) {
        out.push(t);
      }
    }
  }
  return out;
}
if (trimExisting) {
  let n = 0;
  for (const [key, entry] of Object.entries(manifest)) {
    const file = join(OUT, `${key}.mp3`);
    if (entry.trimmed || !existsSync(file)) {
      continue;
    }
    writeFileSync(file, trimSilence(readFileSync(file)));
    entry.trimmed = true;
    n++;
  }
  writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
  console.log(`Tyla nukirpta: ${n} failų.`);
  process.exit(0);
}

const todo = limit >= missing.length ? missing : sampleAcrossSources(limit);

console.log(
  `Frazių iš viso: ${phrases.length}. Trūksta: ${missing.length}. Generuojama: ${todo.length} (${todo.join('').length} simb.).`,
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
// --concurrency N (numatyta 4): kelios užklausos vienu metu; 429 kartojamas providers.ts
const concIdx = args.indexOf('--concurrency');
const concurrency = concIdx >= 0 ? Number(args[concIdx + 1]) : 4;
const queue = [...todo];
async function worker() {
  for (let text = queue.shift(); text !== undefined; text = queue.shift()) {
    const key = audioKeyFor(text);
    // raidės ekrane („raidę M“) → garsas balsui („raidę mmm“)
    const bytes = trimSilence(await provider.synthesize(ttsLetters(text)));
    writeFileSync(join(OUT, `${key}.mp3`), bytes);
    manifest[key] = {
      text,
      provider: provider.name,
      generatedAt: new Date().toISOString(),
      trimmed: true,
    };
    done++;
    if (done % 50 === 0) {
      writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
      console.log(`  ${done}/${todo.length}`);
    }
  }
}
await Promise.all(Array.from({ length: concurrency }, worker));
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`Sugeneruota ${done} failų (${provider.name}).`);
