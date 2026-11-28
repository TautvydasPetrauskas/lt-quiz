# Stack

| Sritis          | Pasirinkimas                                                           | Pastaba                                                                  |
| --------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Framework       | Next.js 16 (App Router) + TypeScript 7 strict                          | vienas app, be atskiro BE; žaidimo ekranai — client components           |
| Stiliai         | Tailwind 4                                                             | tokenai TIK `src/app/globals.css` `@theme`; feature'uose jokių #hex / px |
| UI komponentai  | **Savi** (vaikams standartinės bibliotekos netinka)                    | `cn()` + `cva` kaip sportwise-fe; Radix tik tėvų zonai, jei reikės       |
| Animacijos      | Motion — tik per `@/components/motion` primityvus                      | `.claude/rules/motion.md`; oxlint draudžia `motion/react` feature'uose   |
| Drag & drop     | dnd-kit (pointer + touch sensors)                                      | + „paspausk-paspausk“ alternatyva                                        |
| Garsas          | Web Audio API per savo `AudioManager`                                  | iOS: atrakinama pirmu paspaudimu („Žaisti“)                              |
| Šventimas       | canvas-confetti                                                        | lazy import                                                              |
| Šriftas         | Nunito Variable (`@fontsource-variable/nunito`, self-hosted)           | jokių CDN                                                                |
| Testai          | Vitest 5 (engine), Playwright 1.65 (E2E + išdėstymas, `pnpm test:e2e`) | 7 įrenginiai `playwright.config.ts`; `tests/e2e/`                        |
| Lint/format     | **Oxc**: `oxlint --type-aware` + `oxfmt` (stilius kaip sportwise-fe)   | be ESLint / Prettier                                                     |
| Commit          | laisvos žinutės (be commitlint); pre-commit: lint-staged + test        |                                                                          |
| Package manager | **pnpm** (ateityje turborepo: web + native app)                        |                                                                          |

- Versijas tikrinti diegiant, ne iš atminties.
- v1 serverio logikos nėra — Next.js naudojamas kaip statinis app + dev serveris.
- iPad testavimui: `pnpm dev` (jau su `-H 0.0.0.0`), atidaryti `http://<mac-ip>:3000` tame pačiame Wi-Fi.
- Engine (`src/engine`, `src/content`) **neimportuoja** React/Next/UI — oxlint tai tikrina (ADR 0004).
