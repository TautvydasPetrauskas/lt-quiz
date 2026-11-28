Garsų generavimas / tikrinimas.

1. `pnpm audio:list` — parodyk, kiek frazių trūksta, ir pirmas 30.
2. Jei `.env` nėra TTS rakto — sustok ir pasakyk, ką reikia įrašyti (`.env.example`).
3. Pirmas kartas su nauju balsu/tiekėju: sugeneruok tik 10 įvairių frazių (skaičiai, „Kiek …?“, pagyrimai) ir paprašyk founderio perklausyti PRIEŠ generuojant visas.
4. Po patvirtinimo: `pnpm audio:gen`. Parodyk santrauką (kiek failų, simbolių).
5. Blogai skambanti frazė → `pnpm audio:gen -- --force "<tekstas>"` arba pataisyk tekstą generatoriuje.
