# Balsas ir paveikslėliai

## Balsas (TTS)

- Visi garsai **sugeneruojami iš anksto** (`pnpm audio:gen`) → `public/audio/<audioKey>.mp3`. Runtime TTS nėra.
- `audioKey` = hash nuo teksto (`speak()` iš `engine/speech.ts`). Tekstas pasikeitė → naujas failas.
- Tiekėjas: Azure **`de-DE-Seraphina:DragonHDLatestNeural`** (daugiakalbis HD, kalba lietuviškai per `<lang xml:lang="lt-LT">`), tempas −10 % — founderio pasirinkimas 2026-12-13 iš 12 variantų (geriausi kirčiai). Ankstesnis — Leonas −15 %. Raktai tik `.env`, niekada kliente.
- **Naujos užduotys / pakeisti tekstai → iškart `pnpm audio:gen`** (founderis 2026-12-13: „visada naujoms užduotims irgi šitas“). Užduotis „padaryta“ tik su garsais.
- `public/audio/manifest.json` commitinamas — matosi, kuo ir kada sugeneruota.
- Prieš masinį generavimą: sugeneruoti 10 frazių, perklausyti (kirčiai, tempas). Blogai skambanti frazė → perrašyti tekstą arba `--force` su SSML pataisymu.
- Garso efektai (teisinga/klaida/šventimas) — atskiri failai `public/sfx/`, ne TTS.

## Paveikslėliai

- **Vienas stilius**: `assets/prompts/style.json`. Visi sprite'ai: `stylePrompt` + objekto aprašymas.
- Generuoja **Codex pagal `assets/prompts/CODEX.md`** (founderis tik paleidžia ir daro QA; jokių API raktų `.env`). Žali failai `assets/raw/<id>.png` (negitinami) → `pnpm images:import` → `public/sprites/<id>.webp`; `pnpm images:check` — dydis, permatomumas, centras + `.cache/sprites-sheet.png` peržiūrai. Claude po kiekvienos partijos žiūri lapą akimis (vienas stilius? nepainiojami?). Prompt'ai saugomi `assets/prompts/sprites.json` (generuoja `pnpm images:prompts`). Kiekvienam faile įrašyti `generation: { model, seed, date }`.
- Failai: `public/sprites/<id>.webp`, 512×512, permatomas fonas, objektas centre ~80 %.
- Naujas sprite'as → `/new-sprite`. Stiliaus keitimas → naujas `style.id` ir pergeneruoti VISUS.
- Formos (trikampis, kvadratas…) ir skaičiai **piešiami SVG/šriftu**, ne generuojami — kad būtų tikslūs.
- Spalvinimo paveikslėliai (`src/content/coloring.ts`) — irgi **SVG kodu**: kiekvienas plotas atskiras elementas (tikslus užpildymas). Stilius: storas `--color-line` kontūras, apvalūs kampai, viewBox 200×200, paprasti stambūs plotai.
- Kol paveikslėlio nėra — UI rodo emoji/SVG placeholder (`src/components/Sprite.tsx` fallback), kad darbas nestovėtų.
