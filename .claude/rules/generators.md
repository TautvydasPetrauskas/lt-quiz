# Generatoriai

Pilnas aprašas: `docs/tech/generators.md`.

- Generatorius = **gryna funkcija** `generate(seed, level) → Task`. Jokio `Math.random()` — tik `createRng(seed)`.
- Tas pats seed + lygis → identiška užduotis (testas tikrina).
- `phrases()` grąžina **visas** įmanomas frazes. Naujas tekstas generatoriuje be `phrases()` = testas krenta (nebus audio).
- **Užduotis turi reikalauti galvoti kiekvieną kartą.** Jei po 2–3 kartų vaikas randa triuką (visada tas pats
  atsakymas, užtenka vienos monetos, „po 2 kiekvienam“) — užduotis netinka (founderis 2026-11-30 išmetė
  „Svarstykles“ ir „Padalink“). Prieš „padaryta“: pažaisti 8 užduotis iš eilės ir paklausti — ar 8-a dar įdomi?
- Manipuliacija (dėlioti, skaidyti, sudėti) geriau nei pasirinkimas iš 3 — `docs/product/12-konkurentai-synthesis-dino.md`.
- Klaidingi variantai — tikėtinos klaidos (±1, ±2), ne atsitiktiniai.
- Visi variantai unikalūs, teisingas visada tarp jų.
- Lygių lentelė (`LEVELS`) — generatoriaus viršuje, su komentaru, kodėl toks sunkumas.
- Tekstai: trumpi, šnekamieji, 5-mečiui suprantami. Gramatika — `lt-language.md`.
- UI niekada netikrina atsakymo pats — tik `checkAnswer()`.
- Naujas generatorius: `/new-generator`. Registruoti `generators/index.ts` + įgūdis `content/catalog.ts`.
- Po pakeitimų: `pnpm test` + `pnpm preview:tasks <id>` ir peržiūrėti akimis.
