# Užduotėlės

Lietuviškos matematikos užduotėlės **5–7 m. vaikams**. Viskas įgarsinta (vaikas neskaito), užduotys generuojamos be galo, sunkumas prisitaiko prie vaiko.
Veikia naršyklėje: telefone, planšetėje, kompiuteryje. **v1 — tik localhost**, jokių duomenų iš įrenginio.

**Statusas (2026-12-08):** veikia. 4 temos, 🔁 Kartojimas ir 13 naujų užduočių kortelių, 29 užduočių tipai, 5 lygiai, piešimo lenta, 51 spalvinimo paveikslėlis, tėvų zona.
**Ką darom toliau:** [`docs/product/07-kas-toliau.md`](docs/product/07-kas-toliau.md).

---

## Paleisti

```bash
pnpm install
pnpm dev                 # http://localhost:3000 (jei užimta — Next pasirenka 3001)
                         # iPad/telefone tame pačiame Wi-Fi: http://<mac-ip>:3000
```

| Komanda                                       | Ką daro                                                                |
| --------------------------------------------- | ---------------------------------------------------------------------- |
| `pnpm dev`                                    | dev serveris (pasiekiamas ir iš iPad)                                  |
| `pnpm check`                                  | typecheck + lint + format + engine testai — **prieš „padaryta“**       |
| `pnpm test`                                   | engine testai (Vitest), privalo praeiti prieš commit (pre-commit hook) |
| `pnpm test:e2e`                               | Playwright: 7 įrenginiai, visi ekranai ir užduočių tipai (~18 min.)    |
| `E2E_URL=http://localhost:3001 pnpm test:e2e` | tas pats, kai dev serveris ne ant 3000                                 |
| `pnpm test:e2e:update`                        | atnaujinti ekrano nuotraukų etalonus (peržiūrėti akimis!)              |
| `pnpm preview:tasks [id]`                     | užduotys terminale — greita patikra be UI                              |
| `pnpm audio:list` / `pnpm audio:gen`          | trūkstami garsai / sugeneruoti (reikia `.env`)                         |
| `pnpm images:prompts`                         | atnaujina `assets/prompts/sprites.json` iš sprite katalogo             |

**Dev puslapiai:** `/dev` (visų tipų katalogas), `/dev/task?g=<id>&l=<lygis>&s=<seed>` (viena užduotis).

---

## Kas kur yra

### Kodas — `src/`

| Kelias                              | Kas ten                                                                                         | Kada keisti                               |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `src/engine/`                       | **Grynas TypeScript, be React.** Viskas, kas „protinga“, padengta testais                       | —                                         |
| `src/engine/generators/`            | Užduočių generatoriai: `generate(seed, lygis) → užduotis`. Vienas failas = vienas ar keli tipai | naujas užduoties tipas (`/new-generator`) |
| `src/engine/generators/index.ts`    | Visų generatorių registras (`GENERATORS`)                                                       | registruoti naują                         |
| `src/engine/types.ts`               | Užduoties, sąveikos, atsakymo tipai (`Task`, `Interaction`, `Answer`)                           | nauja sąveika                             |
| `src/engine/check.ts`               | `checkAnswer()` — **vienintelė** vieta, kur tikrinamas atsakymas                                | nauja sąveika                             |
| `src/engine/difficulty.ts`          | Lygiai: kada kyla (2 teisingi iš eilės), kada krenta (2 klaidos)                                | sunkumo taisyklės                         |
| `src/engine/session.ts`             | Sesijos sudarymas: kurios užduotys, kokia tvarka                                                | tipų maišymas                             |
| `src/engine/lt.ts`                  | LT gramatika: giminė, linksniai, skaičiai žodžiais                                              | —                                         |
| `src/engine/speech.ts`              | Frazės ir `speak()` → garso failo raktas                                                        | pagyrimai, „bandyk dar“                   |
| `src/engine/progress.ts`, `rng.ts`  | Progresas (localStorage), deterministinis atsitiktinumas                                        | —                                         |
| `src/content/catalog.ts`            | **Temos, įgūdžiai ir naujų užduočių kortelės** (`TOPICS`, `SKILLS`, `NEW_TOPICS`)               | nauja kortelė temų ekrane                 |
| `src/content/sprites.ts`            | Objektai skaičiavimui: paveikslėlis, emoji atsarginis, LT formos                                | naujas objektas (`/new-sprite`)           |
| `src/content/coloring*.ts`          | Spalvinimo paveikslėliai (SVG kodu)                                                             | naujas spalvinimo paveikslėlis            |
| `src/content/dots.ts`, `drawing.ts` | „Sujunk taškus“ figūros, piešimo lentos spalvos/lipdukai                                        | —                                         |
| `src/app/`                          | Next.js puslapiai (maršrutai), žr. žemiau                                                       | naujas ekranas                            |
| `src/app/globals.css`               | **Vienintelė vieta spalvoms, dydžiams, šriftams** (`@theme` tokenai)                            | dizaino keitimas                          |
| `src/features/topics/`              | Temų ekranas ir kortelių ikonos                                                                 | kortelių išdėstymas                       |
| `src/features/session/`             | Sesija: eiga, pagyrimas, pagalba po 3 klaidų, ▶ mygtukas, pabaiga                               | sesijos elgsena                           |
| `src/features/task/TaskView.tsx`    | Parenka, kaip rodyti užduotį pagal sąveikos tipą                                                | nauja sąveika                             |
| `src/features/task/interactions/`   | Sąveikos: pasirink, tempk, sujunk taškus, labirintas, rūšiuok…                                  | nauja sąveika                             |
| `src/features/task/visuals/`        | Vaizdai: lygybė (🍎 + 🍎🍎 = □), objektų grupės, seka, skaičių tiesė                            | —                                         |
| `src/features/drawing/`             | Piešimo lenta ir spalvinimo knygelė                                                             | —                                         |
| `src/features/parent/`              | Tėvų vartai (laikyk 3 s) ir nustatymai                                                          | naujas nustatymas                         |
| `src/features/progress/store.ts`    | Programos būsena: progresas + nustatymai                                                        | —                                         |
| `src/components/`                   | Bendri UI blokai: `Pressable` (mygtukas), `Sprite`, `NumberTile`, `Shape`…                      | —                                         |
| `src/components/motion/`            | **Visos animacijos** (`Pop`, `Shake`, `Merge`…) ir jų trukmės                                   | animacijų laikas                          |
| `src/lib/storage.ts`                | Nustatymai: sesijos ilgis, balsas, „po teisingo atsakymo“                                       | naujas nustatymas                         |
| `src/lib/audio/`                    | Garso grotuvas (iOS atrakinimas, eilė)                                                          | —                                         |

### Puslapiai (maršrutai)

| URL                                                  | Ekranas                                                            |
| ---------------------------------------------------- | ------------------------------------------------------------------ |
| `/`                                                  | Pradžia: „Žaisti“, 🔒 Tėvams (laikyk 3 s)                          |
| `/temos`                                             | Temos ir naujų užduočių kortelės, „Piešti“                         |
| `/sesija/<tema>`                                     | Užduočių sesija (pvz. `/sesija/skaiciai`, `/sesija/sujunk-taskus`) |
| `/piesti`, `/piesti/lenta`, `/piesti/<paveikslėlis>` | Piešimo meniu, lenta, spalvinimas                                  |
| `/tevams`                                            | Tėvų zona (per vartus)                                             |
| `/dev`, `/dev/task`                                  | Kūrėjui: visų užduočių peržiūra                                    |

### Kiti aplankai

| Kelias                         | Kas ten                                                                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/`                       | Engine testai: `generators.test.ts` (kiekvienas generatorius × 300 seed'ų × visi lygiai), `lt.test.ts`, `difficulty-session.test.ts`        |
| `tests/e2e/`                   | Playwright: `screens` (visi ekranai), `tasks` (visi tipai), `interactions`, `visual` (nuotraukų palyginimas); `__screenshots__/` — etalonai |
| `scripts/`                     | `gen-audio.ts` (TTS), `gen-image-prompts.ts`, `preview-tasks.ts`                                                                            |
| `assets/prompts/`              | `style.json` (vienas paveikslėlių stilius), `sprites.json` (prompt'ai)                                                                      |
| `public/audio/`                | Sugeneruoti garsai (`<hash>.mp3`) + `manifest.json`                                                                                         |
| `public/sprites/`              | Sugeneruoti paveikslėliai (`<id>.webp`, 512×512). Kol nėra — rodomi emoji                                                                   |
| `public/sfx/`, `public/fonts/` | Garso efektai, Nunito šriftas (be CDN)                                                                                                      |
| `.env`                         | TTS raktai (Azure / ElevenLabs), **niekada ne kliente**. Pavyzdys — `.env.example`                                                          |

### Dokumentai — `docs/`

| Failas                                                                                      | Apie ką                                                                         |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [`product/07-kas-toliau.md`](docs/product/07-kas-toliau.md)                                 | **Pagrindinis planas:** kas padaryta, kas toliau, ko laukiam iš founderio       |
| [`product/09-uzduociu-planas.md`](docs/product/09-uzduociu-planas.md)                       | **Naujos užduotys pagal amžių** (iš gyvenimo, sunkesnės, Synthesis palyginimas) |
| [`product/10-paveiksleliai.md`](docs/product/10-paveiksleliai.md)                           | **Kokių paveikslėlių reikia** + prompt'as kiekvienam                            |
| [`product/11-uzduociu-sarasas.md`](docs/product/11-uzduociu-sarasas.md)                     | **Visos esamos užduotys** su pavyzdžiais 1/3/5 lygiais — peržiūrai              |
| [`product/12-konkurentai-synthesis-dino.md`](docs/product/12-konkurentai-synthesis-dino.md) | Synthesis ir Dino Mokyklėlė: ką imam, principai užduotims                       |
| `product/00-vision.md` … `03-competitors.md`                                                | Vizija, v1 reikalavimai, roadmap, konkurentai                                   |
| `product/04-playtest-log.md`                                                                | Playtest'ų su vaiku užrašai (`/playtest`)                                       |
| `product/05-task-expansion.md`                                                              | Ankstesnis plėtros planas (lygiai, raidės, pasauliai)                           |
| `product/06-phrases.md`                                                                     | Frazės, laukiančios patvirtinimo (prieš garsų generavimą)                       |
| `product/08-ka-ismokti.md`                                                                  | Idėjų bankas ne tik matematikai (gamta, kalba, jausmai…)                        |
| `product/examples/`                                                                         | Founderio pratybų nuotraukos                                                    |
| `design/`                                                                                   | UX vaikams, ekranai, animacijos, iliustracijų stilius                           |
| `tech/`                                                                                     | Architektūra, generatoriai, garsų gamyba, ADR (sprendimai)                      |

### Taisyklės ir Claude Code — `.claude/`

| Kelias               | Kas ten                                                                                                    |
| -------------------- | ---------------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`          | Trumpas projekto aprašas Claude Code                                                                       |
| `.claude/rules/*.md` | **Privalomos taisyklės:** scope, kids-ux, motion, generators, assets, lt-language, privacy, stack, testing |
| `.claude/commands/`  | Slash komandos: `/new-generator`, `/new-sprite`, `/audio`, `/playtest`, `/review`, `/bootstrap`            |

---

## Dažni darbai

| Noriu…                       | Kaip                                                                                                                                          |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Naujo užduoties tipo**     | `/new-generator` → failas `src/engine/generators/`, registras `index.ts`, kortelė `NEW_TOPICS` (`catalog.ts`), `pnpm check` + `pnpm test:e2e` |
| **Naujo paveikslėlio**       | prompt'as iš `docs/product/10-paveiksleliai.md` → Codex → `public/sprites/<id>.webp` → `/new-sprite`                                          |
| **Įgarsinti**                | `pnpm audio:list` → (kai tekstai patvirtinti) `pnpm audio:gen`                                                                                |
| **Pakeisti spalvas/dydžius** | tik `src/app/globals.css` `@theme`                                                                                                            |
| **Pakeisti lygių taisykles** | `src/engine/difficulty.ts` (+ testas `tests/difficulty-session.test.ts`)                                                                      |
| **Nustatymų tėvams**         | `src/lib/storage.ts` (laukas) + `src/features/parent/ParentSettings.tsx` (mygtukai)                                                           |
| **Patikrinti telefone/iPad** | `pnpm dev`, atidaryti `http://<mac-ip>:3000`; automatiškai — `pnpm test:e2e`                                                                  |

## Stack

Next.js 16 · TypeScript 7 · Tailwind 4 · Motion · dnd-kit · Vitest · Playwright · Oxc (oxlint + oxfmt) · pnpm. Detaliau — `.claude/rules/stack.md`.
