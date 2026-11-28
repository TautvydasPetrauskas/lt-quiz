/**
 * Sudaro pilnus paveikslėlių prompt'us iš content/sprites.ts + assets/prompts/style.json
 * ir įrašo į assets/prompts/sprites.json (commitinama — kad bet kada būtų galima pergeneruoti VIENODAI).
 *
 *   npm run images:prompts
 *
 * Generavimas — founderis per Codex: prompt'as iš sprites.json → failas public/sprites/<id>.webp.
 * Šis skriptas API nekviečia ir raktų nereikia. Kiekvienam sugeneruotam failui į sprites.json įrašyk model/date (seed, jei yra).
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { SPRITES } from '../src/content/sprites';

type Style = { id: string; stylePrompt: string; negativePrompt: string };
type Entry = {
  id: string;
  subject: string;
  prompt: string;
  negativePrompt: string;
  styleId: string;
  file: string;
  status: 'todo' | 'generated' | 'approved';
  generation?: { model: string; seed?: string | number; date: string; notes?: string };
};

const root = process.cwd();
const style: Style = JSON.parse(readFileSync(join(root, 'assets/prompts/style.json'), 'utf8'));
const outPath = join(root, 'assets/prompts/sprites.json');
const existing: Record<string, Entry> = existsSync(outPath)
  ? Object.fromEntries((JSON.parse(readFileSync(outPath, 'utf8')) as Entry[]).map((e) => [e.id, e]))
  : {};

const entries: Entry[] = Object.values(SPRITES).map((s) => {
  const prompt = `${s.imageSubject}. ${style.stylePrompt}`;
  const prev = existing[s.id];
  const file = `public/sprites/${s.id}.webp`;
  // Jei pasikeitė prompt'as ar stilius — statusas grįžta į todo (reikia pergeneruoti)
  const changed = prev && (prev.prompt !== prompt || prev.styleId !== style.id);
  return {
    id: s.id,
    subject: s.imageSubject,
    prompt,
    negativePrompt: style.negativePrompt,
    styleId: style.id,
    file,
    status:
      prev && !changed
        ? prev.status
        : existsSync(join(root, file)) && !changed
          ? 'generated'
          : 'todo',
    ...(prev?.generation && !changed ? { generation: prev.generation } : {}),
  };
});

writeFileSync(outPath, JSON.stringify(entries, null, 2) + '\n');
const todo = entries.filter((e) => e.status === 'todo');
console.log(
  `Sprite'ų: ${entries.length}. Reikia sugeneruoti: ${todo.length}. Stilius: ${style.id}`,
);
for (const e of todo) {
  console.log(`\n# ${e.id} → ${e.file}\n${e.prompt}\nNEGATIVE: ${e.negativePrompt}`);
}
