Naujas užduočių generatorius: $ARGUMENTS

1. Perskaityk `.claude/rules/generators.md`, `.claude/rules/lt-language.md`, `docs/tech/generators.md` ir 2 esamus generatorius kaip pavyzdį (`count-objects.ts`, `arithmetic.ts`).
2. Pasiūlyk (ir palauk patvirtinimo):
   - įgūdis (`skillId`) ir tema — esamas ar naujas `content/catalog.ts`;
   - 5 lygių lentelė su paaiškinimu;
   - `Visual` ir `Interaction` tipai — esami ar reikia naujo (naujas tipas = ir UI renderis);
   - visos frazės (tekstai).
3. Įgyvendink `src/engine/generators/<id>.ts`, registruok `index.ts`.
4. `pnpm test` — turi praeiti automatinė patikra. Pridėk matematinio teisingumo testą.
5. `pnpm preview:tasks <id>` — parodyk išvestį ir pats peržiūrėk: ar užduotys prasmingos 5–7 m. vaikui?
6. `pnpm audio:list` — kiek naujų frazių, tada **`pnpm audio:gen`** (Seraphina DragonHD — founderis 2026-12-13: naujoms užduotims visada iškart garsai).
