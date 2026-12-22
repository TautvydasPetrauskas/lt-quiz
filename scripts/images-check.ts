/**
 * Patikrina public/sprites/*.webp techniškai (ne stilių — tą žiūri žmogus / Claude akimis):
 *  - 512×512, yra alfa kanalas, kampai permatomi (nėra fono);
 *  - nėra pusiau permatomo „rūko“ aplink objektą (goat 2026-12-22: baltas stačiakampis, alfa ~35);
 *  - objektas užima 60–90 % ilgesnės kraštinės ir yra centre (±8 %);
 *  - failas < 150 KB;
 *  - nėra failų su nežinomu id.
 * Taip pat sudaro kontaktinį lapą `.cache/sprites-sheet.png` — visi greta, kad matytųsi, ar iš vieno rinkinio.
 *
 *   pnpm images:check
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';

const root = process.cwd();
const dir = join(root, 'public/sprites');
type Entry = { id: string; kind: string; title: string };
const entries: Entry[] = JSON.parse(
  readFileSync(join(root, 'assets/prompts/sprites.json'), 'utf8'),
);
const byId = new Map(entries.map((e) => [e.id, e]));
const magick = (...args: string[]) => execFileSync('magick', args, { encoding: 'utf8' }).trim();

const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.webp')) : [];
const bad: string[] = [];

for (const f of files) {
  const id = parse(f).name;
  const p = join(dir, f);
  const issues: string[] = [];
  if (!byId.has(id)) {
    issues.push('nežinomas id');
  }
  const [w, h, ch] = magick('identify', '-format', '%w %h %[channels]', p).split(' ');
  if (w !== '512' || h !== '512') {
    issues.push(`dydis ${w}×${h}, reikia 512×512`);
  }
  if (!ch?.includes('a')) {
    issues.push('nėra permatomumo (alfa)');
  } else {
    const a = Number(
      magick(
        p,
        '-format',
        '%[fx:max(max(p{0,0}.a,p{511,0}.a),max(p{0,511}.a,p{511,511}.a))]',
        'info:',
      ),
    );
    if (a > 0.1) {
      issues.push('kampai nepermatomi — liko fonas');
    }
    // pusiau permatomas fonas (0 < alfa < 25 %): įprastai tik kraštų glotninimas ≤ 3 %
    const haze = Number(
      magick(p, '-alpha', 'extract', '-fx', 'u>0 && u<0.25', '-format', '%[fx:mean]', 'info:'),
    );
    if (haze > 0.1) {
      issues.push(`pusiau permatomas fonas ${Math.round(haze * 100)} % — liko „rūkas“`);
    }
    // objekto rėmas (nepermatomi pikseliai)
    const bbox = magick(p, '-alpha', 'extract', '-threshold', '10%', '-format', '%@', 'info:');
    const m = /(\d+)x(\d+)\+(\d+)\+(\d+)/.exec(bbox);
    if (m) {
      const [bw, bh, bx, by] = m.slice(1).map(Number) as [number, number, number, number];
      const cover = Math.max(bw, bh) / 512;
      if (cover < 0.6 || cover > 0.9) {
        issues.push(`objektas užima ${Math.round(cover * 100)} % (reikia 60–90 %)`);
      }
      const dx = Math.abs(bx + bw / 2 - 256) / 512;
      const dy = Math.abs(by + bh / 2 - 256) / 512;
      if (dx > 0.08 || dy > 0.08) {
        issues.push('ne centre');
      }
    } else {
      issues.push('tuščias paveikslėlis');
    }
  }
  const kb = statSync(p).size / 1024;
  if (kb > 150) {
    issues.push(`per didelis failas ${Math.round(kb)} KB`);
  }
  if (issues.length) {
    bad.push(`✗ ${id}: ${issues.join('; ')}`);
  }
}

const missing = entries.filter((e) => !files.includes(`${e.id}.webp`));
console.log(
  `Yra: ${files.length}/${entries.length}. Trūksta: ${missing.length}. Su klaidomis: ${bad.length}.`,
);
if (bad.length) {
  console.log(bad.join('\n'));
}
if (missing.length) {
  console.log(`Trūksta: ${missing.map((e) => e.id).join(', ')}`);
}

if (files.length) {
  mkdirSync(join(root, '.cache'), { recursive: true });
  const sheet = join(root, '.cache/sprites-sheet.png');
  // šriftas užrašams (id po paveikslėliu) — sisteminis; nėra — be užrašų
  const font = [
    '/System/Library/Fonts/Supplemental/Arial.ttf',
    '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
  ].find((x) => existsSync(x));
  execFileSync('magick', [
    'montage',
    ...(font ? ['-font', font, '-pointsize', '14'] : []),
    '-label',
    '%t',
    ...files.map((f) => join(dir, f)),
    '-background',
    '#FFF8EC',
    '-geometry',
    '160x160+8+8',
    '-tile',
    '8x',
    sheet,
  ]);
  console.log(`Visi greta: ${sheet}`);
}
process.exit(bad.length ? 1 : 0);
