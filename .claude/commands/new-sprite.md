Naujas sprite'as (objektas skaičiavimui): $ARGUMENTS

1. Pridėk į `src/content/sprites.ts`: `id`, visos LT formos (`gender`, `nomSg`, `nomPl`, `genPl`), `imageSubject` (EN, konkretus: spalva, poza), `category`.
2. Patikrink gramatiką: `numberToWords(n, gender)` + `nounForCount` su 1, 2, 5, 10, 21 — parodyk sakinius („Dvidešimt viena …!“). Netaisyklinga forma → testas `tests/lt.test.ts`.
3. `pnpm images:prompts` → parodyk naują prompt'ą.
4. Paveikslėlio generavimas — founderis daro rankomis (arba API, jei sukonfigūruota). Kai failas įdėtas `public/sprites/<id>.webp` → pažymėk `status: "generated"` ir `generation` laukus `assets/prompts/sprites.json`.
5. `pnpm test`, `pnpm audio:list` (naujos frazės).
