# Generatoriai

Pilnas aprašas: `docs/tech/generators.md`.

- Generatorius = **gryna funkcija** `generate(seed, level) → Task`. Jokio `Math.random()` — tik `createRng(seed)`.
- Tas pats seed + lygis → identiška užduotis (testas tikrina).
- `phrases()` grąžina **visas** įmanomas frazes. Naujas tekstas generatoriuje be `phrases()` = testas krenta (nebus audio).
- Klaidingi variantai — tikėtinos klaidos (±1, ±2), ne atsitiktiniai.
- Visi variantai unikalūs, teisingas visada tarp jų.
- Lygių lentelė (`LEVELS`) — generatoriaus viršuje, su komentaru, kodėl toks sunkumas.
- Tekstai: trumpi, šnekamieji, 5-mečiui suprantami. Gramatika — `lt-language.md`.
- UI niekada netikrina atsakymo pats — tik `checkAnswer()`.
- Naujas generatorius: `/new-generator`. Registruoti `generators/index.ts` + įgūdis `content/catalog.ts`.
- Po pakeitimų: `pnpm test` + `pnpm preview:tasks <id>` ir peržiūrėti akimis.
