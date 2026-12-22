/**
 * Sudaro pilnus paveikslėlių prompt'us iš content/sprites.ts (objektai) + content/card-images.ts (temų kortelės)
 * + assets/prompts/style.json ir įrašo į assets/prompts/sprites.json (commitinama — kad bet kada būtų galima
 * pergeneruoti VIENODAI) bei docs/product/10-paveiksleliai.md (sąrašas founderiui: ką generuoti, kas jau yra).
 *
 *   npm run images:prompts
 *
 * Generavimas — founderis per Codex: prompt'as iš sprites.json → failas public/sprites/<id>.webp.
 * Šis skriptas API nekviečia ir raktų nereikia. Kiekvienam sugeneruotam failui į sprites.json įrašyk model/date (seed, jei yra).
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { CARD_IMAGES, ILLUSTRATIONS } from '../src/content/card-images';
import { ADVENTURES, NEW_TOPICS, TOPICS } from '../src/content/catalog';
import { READ_WORDS } from '../src/content/letters';
import { SPRITES } from '../src/content/sprites';

type Style = { id: string; stylePrompt: string; negativePrompt: string };
type Entry = {
  id: string;
  /** `card` — temų kortelė (galima maža scena), `sprite` — vienas objektas užduotyse */
  kind: 'card' | 'sprite';
  /** kas tai lietuviškai (founderiui) */
  title: string;
  subject: string;
  prompt: string;
  negativePrompt: string;
  styleId: string;
  file: string;
  status: 'todo' | 'generated' | 'approved';
  generation?: { model: string; seed?: string | number; date: string; notes?: string };
};

const root = process.cwd();
/**
 * Dabartinė partija Codex'ui — visi `todo` (failo dar nėra). Paruošus naują partiją, pakeisti datą:
 * ji matosi CODEX.md viršuje, kad founderis Codex'ui galėtų duoti vieną eilutę.
 */
const BATCH = '2026-12-22';
const style: Style = JSON.parse(readFileSync(join(root, 'assets/prompts/style.json'), 'utf8'));
const outPath = join(root, 'assets/prompts/sprites.json');
const existing: Record<string, Entry> = existsSync(outPath)
  ? Object.fromEntries((JSON.parse(readFileSync(outPath, 'utf8')) as Entry[]).map((e) => [e.id, e]))
  : {};

// Kortelei galima keli daiktai scenoje — be „single object“ ir be „multiple objects“ negative
const cardStyle = style.stylePrompt.replace(
  'centered single object',
  'small simple scene, centered',
);
const cardNegative = style.negativePrompt.replace('multiple objects, ', '');
const cardTitle = (id: string) =>
  id === 'piesti'
    ? 'Piešti'
    : (ADVENTURES[id]?.title ?? [...TOPICS, ...NEW_TOPICS].find((t) => t.id === id)?.title ?? id);

const sources = [
  ...Object.entries(CARD_IMAGES).map(([id, subject]) => ({
    id: `card-${id}`,
    kind: 'card' as const,
    title: cardTitle(id),
    subject,
    prompt: `${subject}. ${cardStyle}`,
    negativePrompt: cardNegative,
  })),
  ...Object.entries(ILLUSTRATIONS).map(([id, subject]) => ({
    id: `ill-${id}`,
    kind: 'card' as const,
    title: `Iliustracija: ${cardTitle(id)}`,
    subject,
    prompt: `${subject}. ${cardStyle}`,
    negativePrompt: cardNegative,
  })),
  ...Object.values(SPRITES).map((s) => ({
    id: s.id,
    kind: 'sprite' as const,
    title: s.noun.nomSg,
    subject: s.imageSubject,
    prompt: `${s.imageSubject}. ${style.stylePrompt}`,
    negativePrompt: style.negativePrompt,
  })),
];

const entries: Entry[] = sources.map((src) => {
  const prev = existing[src.id];
  const file = `public/sprites/${src.id}.webp`;
  const exists = existsSync(join(root, file));
  // Jei pasikeitė prompt'as ar stilius — statusas grįžta į todo (reikia pergeneruoti)
  const changed = prev && (prev.prompt !== src.prompt || prev.styleId !== style.id);
  return {
    ...src,
    styleId: style.id,
    file,
    status:
      prev && !changed && prev.status !== 'todo'
        ? prev.status
        : exists && !changed
          ? 'generated'
          : 'todo',
    ...(prev?.generation && !changed ? { generation: prev.generation } : {}),
  };
});

writeFileSync(outPath, JSON.stringify(entries, null, 2) + '\n');
const todo = entries.filter((e) => e.status === 'todo');
writeFileSync(join(root, 'docs/product/10-paveiksleliai.md'), markdown(entries));
writeFileSync(join(root, 'assets/prompts/CODEX.md'), codexBrief(entries));
console.log(
  `Paveikslėlių: ${entries.length}. Reikia sugeneruoti: ${todo.length}. Stilius: ${style.id}`,
);
console.log('Sąrašas founderiui: docs/product/10-paveiksleliai.md');
for (const e of todo) {
  console.log(`\n# ${e.id} → ${e.file}\n${e.prompt}\nNEGATIVE: ${e.negativePrompt}`);
}

/**
 * Užduotis Codex'ui (founderis 2026-12-14: „man reikia tik failo — Codex sugeneruos, tu patikrinsi“).
 * Tvarka: skaitymo žodžių objektai (vaikas mato dabar) → temų kortelės → likę objektai.
 */
function codexBrief(all: Entry[]): string {
  const reading = new Set<string>(READ_WORDS.map((w) => w.sprite));
  const rank = (e: Entry) =>
    e.kind === 'sprite' && reading.has(e.id) ? 0 : e.kind === 'card' ? 1 : 2;
  const todo = all.filter((e) => e.status === 'todo').toSorted((a, b) => rank(a) - rank(b));
  if (!todo.length) {
    const done = all.filter((e) => e.generation?.date === BATCH);
    return [
      '# Paveikslėliai · ' + BATCH,
      '',
      'Šiuo metu generuoti nieko nereikia. Visi aprašymai yra [kataloge](sprites.json).',
      '',
      '## Sugeneruota (' + done.length + ')',
      '',
      ...done.map((e) => `- [x] \`${e.id}\` (${e.title}) → \`${e.file}\``),
      '',
    ].join('\n');
  }
  const groups = [
    'Skaitymo užduočių objektai (vaikas mato dabar)',
    'Temų kortelės',
    'Kiti objektai',
  ];
  const list = todo
    .map(
      (e, i) =>
        `${i === 0 || rank(todo[i - 1]!) !== rank(e) ? `\n## ${groups[rank(e)]}\n\n` : ''}- [ ] \`${e.id}\` (${e.title}) → \`assets/raw/${e.id}.png\`\n  - prompt: ${e.prompt}\n  - negative: ${e.negativePrompt}`,
    )
    .join('\n');
  const ids = todo.map((e) => `\`${e.id}\` (${e.title})`).join(', ');
  return `# Codex: sugeneruok programėlės paveikslėlius

> Sugeneruota \`pnpm images:prompts\` — netaisyti rankomis. Stilius: \`${style.id}\` (\`assets/prompts/style.json\`).

## Partija ${BATCH} (${todo.length})

${todo.length ? `Šioje partijoje: ${ids}. Prompt'ai — skyriuje „Sąrašas“ žemiau.` : 'Šiuo metu generuoti nieko nereikia.'}

Programėlė 5–7 m. vaikams. Dabar vietoj paveikslėlių rodomi emoji. Reikia **${todo.length}** paveikslėlių **vieno stiliaus**:
vaikiškos knygelės iliustracija, plokščia, stori tamsūs kontūrai, ryškios spalvos.

## Kaip daryti

1. Kiekvienam sąrašo punktui sugeneruok paveikslėlį: **1024×1024, permatomas fonas (PNG su alfa)**, promptas — tiksliai
   kaip parašyta (stilius jau įrašytas), negative — irgi. Jei įrankis turi \`background: transparent\` — naudok.
2. Išsaugok **\`assets/raw/<id>.png\`** (vardas = id iš sąrašo, mažosiomis, be tarpų).
3. Po kiekvienų ~10 paleisk:
   \`\`\`
   pnpm images:import     # apkerpa, centruoja ~80 %, pašalina vientisą foną, → public/sprites/<id>.webp
   pnpm images:check      # dydis, permatomumas, centras; visi greta → .cache/sprites-sheet.png
   \`\`\`
   \`images:check\` klaidą rodo → pergeneruok tą paveikslėlį. Pažiūrėk \`.cache/sprites-sheet.png\`: ar visi atrodo iš vieno
   rinkinio (vienodas kontūras, spalvos, šviesa iš viršaus kairės). Kitoks — pergeneruok.
4. Pažymėk \`[x]\` šiame faile. **Necommitink** — patikrins Claude ir founderis.

## Taisyklės (svarbu vaikui)

- **Vienas objektas** (kortelėse — maža scena), centre, visas matomas, nenukirptas.
- **Jokio teksto, raidžių, skaičių** paveikslėlyje.
- Turi būti **atpažįstamas 64×64 px** — paprastas siluetas, be smulkmenų.
- Gyvūnai draugiški, akys atviros, be dantų.
- **Neturi būti panašus į kitą sąrašo objektą** (vaikas painioja): antis ≠ viščiukas (antis — suaugusi, balta,
  oranžinis plokščias snapas), višta ≠ viščiukas, mama ≠ mergaitė, sausainis ≠ saldainis.
- Daiktas, ne veidas: katė, šuo — visas kūnas, ne tik galva.

## Sąrašas (${todo.length})
${list}
`;
}

function markdown(all: Entry[]): string {
  const cards = all.filter((e) => e.kind === 'card');
  const sprites = all.filter((e) => e.kind === 'sprite');
  const left = (list: Entry[]) => list.filter((e) => e.status === 'todo').length;
  const mark = (e: Entry) => (e.status === 'todo' ? '⬜' : e.status === 'approved' ? '✅' : '🟡');
  const block = (e: Entry, i: number) =>
    [
      `### ${i + 1}. ${mark(e)} \`${e.id}\` — ${e.title}`,
      '',
      `Failas: \`${e.file}\``,
      '',
      '```',
      e.prompt,
      '```',
      '',
    ].join('\n');
  const table = (list: Entry[]) =>
    [
      '| # | | Failas | Kas |',
      '| - | - | ------ | --- |',
      ...list.map((e, i) => `| ${i + 1} | ${mark(e)} | \`${e.id}.webp\` | ${e.title} |`),
    ].join('\n');

  return `# Paveikslėliai — ką sugeneruoti

> **Šis failas sugeneruotas** (\`pnpm images:prompts\`) iš \`src/content/card-images.ts\` ir \`src/content/sprites.ts\`.
> Rankomis netaisyti — taisyti tuos failus ir paleisti skriptą iš naujo.

**Kam:** kad programėlė atrodytų gražiai ir vienodai — vietoj emoji visur vieno stiliaus paveikslėliai.
**Kas generuoja:** founderis per Codex (API raktų nereikia). **Stilius:** \`${style.id}\` (\`assets/prompts/style.json\`).
**Būsena:** ⬜ reikia sugeneruoti · 🟡 failas yra, dar nepatvirtintas · ✅ patvirtintas.

| Grupė | Iš viso | Liko sugeneruoti | Kur matosi |
| ----- | ------- | ---------------- | ---------- |
| 1. Temų kortelės | ${cards.length} | ${left(cards)} | temų ekranas — pirmas, ką vaikas mato |
| 2. Užduočių objektai | ${sprites.length} | ${left(sprites)} | užduotyse (skaičiavimas, parduotuvė, varlytė…) |
| **Iš viso** | **${all.length}** | **${left(all)}** | |

## Kaip generuoti

**Paprasčiausia:** duok Codex'ui failą \`assets/prompts/CODEX.md\` — ten visa užduotis su sąrašu. Codex išsaugo
\`assets/raw/<id>.png\`, paleidžia \`pnpm images:import\` (apkerpa, centruoja, permatomas fonas → \`public/sprites/\`) ir
\`pnpm images:check\`. Tada Claude patikrina akimis, founderis — QA programėlėje.

Rankomis:

1. Kopijuok **prompt'ą** (jau su stiliumi) ir **Negative** (žemiau) į Codex. Dydis **1024×1024**, **permatomas fonas**.
2. Eksportuok **512×512 .webp** tiksliai tokiu vardu, kaip „Failas“ → \`public/sprites/\`.
3. Atidaryk programėlę — paveikslėlis **atsiranda pats** (kol failo nėra, rodomas emoji). Kodo keisti nereikia.
4. Palygink greta su 2–3 jau sugeneruotais: ar atrodo iš to paties rinkinio (vienodas kontūras, spalvos, šviesa).
5. Paleisk \`pnpm images:prompts\` — būsena pasikeis į 🟡. Patvirtintam \`assets/prompts/sprites.json\` įrašyk
   \`"status": "approved"\` ir \`generation: { model, seed, date }\`.

**Pirmiausia — 1 grupė (kortelės)**, tada objektai iš eilės (vaisiai ir gyvūnai matomi dažniausiai).
Pirmus 3 sugeneravus — parodyk man: jei stilius netinka, keisim \`style.json\` dabar, ne po 40 paveikslėlių.

**Negeneruojami** (piešiami kodu, kad būtų tikslūs): skaičiai, monetos, laikrodis, skaičių tiesė, figūros,
traukinukas, namelis, spalvinimo ir „sujunk taškus“ paveikslėliai.

**Negative — objektams:**

\`\`\`
${style.negativePrompt}
\`\`\`

**Negative — kortelėms** (gali būti keli daiktai scenoje):

\`\`\`
${cardNegative}
\`\`\`

## Suvestinė

### 1. Temų kortelės (${cards.length})

${table(cards)}

### 2. Užduočių objektai (${sprites.length})

${table(sprites)}

---

## 1. Temų kortelės — prompt'ai

${cards.map(block).join('\n')}
## 2. Užduočių objektai — prompt'ai

${sprites.map(block).join('\n')}
## Vėliau (kai bus tos užduotys)

Paveikslėliai dar nepadarytoms užduotims (dienos tvarka, matavimas kaladėlėmis, serviravimas) ir pasauliams
(🐱 Gyvūnai, 🦕 Dinozaurai) — prompt'ai atsiras šiame faile, kai bus daroma užduotis. Planas: \`09-uzduociu-planas.md\`.
`;
}
