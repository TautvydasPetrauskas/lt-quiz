/**
 * Žali sugeneruoti paveikslėliai → vienodi sprite'ai.
 *
 *   pnpm images:import                 # visi assets/raw/*.png|webp|jpg
 *   pnpm images:import apple cat       # tik šie
 *
 * Kiekvienam `assets/raw/<id>.<ext>`:
 *  1. jei fonas nepermatomas (kampai nepermatomi) — fonas pašalinamas užliejant nuo 4 kampų (tik vientisą foną,
 *     balta kiaušinio vidurys lieka);
 *  2. apkerpama iki objekto, sumažinama, kad ilgesnė kraštinė = 80 % (410 px), centruojama 512×512 permatomame;
 *  3. įrašoma `public/sprites/<id>.webp`, `assets/prompts/sprites.json` → status „generated“ + generation.
 * Taip kiekvienas paveikslėlis vienodo dydžio ir rėmo, kad ir kaip sugeneruotas (`assets.md`: ~80 %, centre).
 * Reikia ImageMagick 7 (`magick`).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, parse } from 'node:path';

const root = process.cwd();
const rawDir = join(root, 'assets/raw');
const outDir = join(root, 'public/sprites');
const jsonPath = join(root, 'assets/prompts/sprites.json');
const SIZE = 512;
const FIT = Math.round(SIZE * 0.8);

type Entry = { id: string; status: string; generation?: Record<string, unknown> };
const entries: Entry[] = JSON.parse(readFileSync(jsonPath, 'utf8'));
const known = new Set(entries.map((e) => e.id));

const magick = (...args: string[]) => execFileSync('magick', args, { encoding: 'utf8' }).trim();

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const model = process.argv.find((a) => a.startsWith('--model='))?.slice(8) ?? 'codex';
if (!existsSync(rawDir)) {
  console.error(`Nėra ${rawDir} — įdėk ten sugeneruotus <id>.png`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const files = readdirSync(rawDir).filter((f) => /\.(png|webp|jpe?g)$/i.test(f));
const todo = files.filter((f) => args.length === 0 || args.includes(parse(f).name));
let ok = 0;
const problems: string[] = [];

for (const f of todo) {
  const id = parse(f).name;
  if (!known.has(id)) {
    problems.push(`${f}: nežinomas id (žr. assets/prompts/sprites.json)`);
    continue;
  }
  const src = join(rawDir, f);
  const [w, h] = magick('identify', '-format', '%w %h', `${src}[0]`).split(' ').map(Number);
  // kampų permatomumas (0 — permatomas)
  const corners = [
    [0, 0],
    [w! - 1, 0],
    [0, h! - 1],
    [w! - 1, h! - 1],
  ];
  const alpha = corners.map(([x, y]) =>
    Number(magick(`${src}[0]`, '-format', `%[fx:p{${x},${y}}.a]`, 'info:')),
  );
  const fill = alpha.some((a) => a > 0.5)
    ? corners.flatMap(([x, y]) => ['-draw', `color ${x},${y} floodfill`])
    : [];
  magick(
    `${src}[0]`,
    '-alpha',
    'set',
    ...(fill.length ? ['-fuzz', '8%', '-fill', 'none', ...fill] : []),
    '-trim',
    '+repage',
    '-resize',
    `${FIT}x${FIT}`,
    '-background',
    'none',
    '-gravity',
    'center',
    '-extent',
    `${SIZE}x${SIZE}`,
    '-quality',
    '90',
    '-define',
    'webp:alpha-quality=100',
    join(outDir, `${id}.webp`),
  );
  const e = entries.find((x) => x.id === id)!;
  e.status = 'generated';
  e.generation = { model, date: new Date().toISOString().slice(0, 10) };
  ok++;
  console.log(`✓ ${id}${fill.length ? ' (fonas pašalintas)' : ''}`);
}

writeFileSync(jsonPath, JSON.stringify(entries, null, 2) + '\n');
console.log(`\nImportuota: ${ok}/${todo.length}.`);
if (problems.length) {
  console.log(problems.map((p) => `✗ ${p}`).join('\n'));
  process.exit(1);
}
console.log('Toliau: pnpm images:check');
