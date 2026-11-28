# Balsas ir paveikslėliai

## Balsas (TTS)

- Visi garsai **sugeneruojami iš anksto** (`pnpm audio:gen`) → `public/audio/<audioKey>.mp3`. Runtime TTS nėra.
- `audioKey` = hash nuo teksto (`speak()` iš `engine/speech.ts`). Tekstas pasikeitė → naujas failas.
- Tiekėjas: Azure `lt-LT-LeonasNeural`, tempas −15 % (founderio pasirinkimas 2026-11-28, palyginus 7 variantus), alternatyva ElevenLabs. Raktai tik `.env`, niekada kliente.
- `public/audio/manifest.json` commitinamas — matosi, kuo ir kada sugeneruota.
- Prieš masinį generavimą: sugeneruoti 10 frazių, perklausyti (kirčiai, tempas). Blogai skambanti frazė → perrašyti tekstą arba `--force` su SSML pataisymu.
- Garso efektai (teisinga/klaida/šventimas) — atskiri failai `public/sfx/`, ne TTS.

## Paveikslėliai

- **Vienas stilius**: `assets/prompts/style.json`. Visi sprite'ai: `stylePrompt` + objekto aprašymas.
- Generuoja **founderis per Codex** (ne skriptas, jokių API raktų `.env`). Prompt'ai saugomi `assets/prompts/sprites.json` (generuoja `pnpm images:prompts`). Kiekvienam faile įrašyti `generation: { model, seed, date }`.
- Failai: `public/sprites/<id>.webp`, 512×512, permatomas fonas, objektas centre ~80 %.
- Naujas sprite'as → `/new-sprite`. Stiliaus keitimas → naujas `style.id` ir pergeneruoti VISUS.
- Formos (trikampis, kvadratas…) ir skaičiai **piešiami SVG/šriftu**, ne generuojami — kad būtų tikslūs.
- Spalvinimo paveikslėliai (`src/content/coloring.ts`) — irgi **SVG kodu**: kiekvienas plotas atskiras elementas (tikslus užpildymas). Stilius: storas `--color-line` kontūras, apvalūs kampai, viewBox 200×200, paprasti stambūs plotai.
- Kol paveikslėlio nėra — UI rodo emoji/SVG placeholder (`src/components/Sprite.tsx` fallback), kad darbas nestovėtų.
