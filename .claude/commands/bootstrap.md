Sukurk Next.js app karkasą aplink esamą engine.

## 1. Perskaityk

- `CLAUDE.md`, visus `.claude/rules/*.md`
- `docs/product/01-requirements-v1.md`, `docs/design/screens.md`, `docs/design/kids-ux.md`, `docs/design/motion-spec.md`, `docs/tech/architecture.md`
- `src/engine/types.ts` — Task / Visual / Interaction kontraktas

## 2. Jei pasiekiamas `../sportwise-fe`

Perimk: package manager, Node versiją, lint/format konfigūraciją, `tsconfig` nustatymus, commit konvencijas. **Neperimk** UI bibliotekos ir monorepo struktūros.

## 3. Pasiūlyk planą ir PALAUK patvirtinimo

- priklausomybių sąrašas su versijomis (patikrink dabartines, ne iš atminties)
- failų medis (`docs/tech/architecture.md` → „Katalogai“)

## 4. Po patvirtinimo — kurk etapais, po kiekvieno parodyk rezultatą

1. Next.js + Tailwind + esamas `src/engine` veikia (`pnpm test` vis dar praeina), `@/*` alias.
2. `AudioManager` (Web Audio, preload, iOS unlock) + `Sprite` komponentas su placeholder fallback (emoji), kai paveikslėlio nėra.
3. Ekranai: Pradžia → Temos → Užduotis → Sesijos pabaiga. Tėvų vartai + tėvų zona.
4. Renderiai kiekvienam `Visual.kind` ir `Interaction.kind` (`src/features/task/visuals/*`, `src/features/task/interactions/*`).
5. Motion primityvai (`src/components/motion/`) ir feedback (teisinga / klaida / pagalba po 2 klaidų).
6. Progresas localStorage per `engine/progress.ts` (`browserStore`).
7. Patikra: sesija pele, touch emuliacija, 1024×768 ir 390×844.

Nieko, kas `scope.md` pažymėta LATER.
