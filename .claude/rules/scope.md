# Scope

## v1 (dabar) — localhost, dukra žaidžia

- 4 temų kortelės: Skaičiai · Sudėtis ir atimtis · Formos ir dėsningumai · Visko po truputį.
- 10 generatorių (`src/engine/generators/`), 5 lygiai, adaptyvus sunkumas.
- Sesija = 8 užduotėlės → šventimas → grįžimas į temas.
- Visos užduotys įgarsintos (iš anksto sugeneruoti MP3), mygtukas „klausyk dar kartą“.
- Sugeneruoti paveikslėliai (vienas stilius).
- Progresas ir lygiai — localStorage. Žvaigždutės.
- Tėvų zona už „tėvų vartų“ (laikyk mygtuką 3 s): sesijos ilgis, garsas, progreso nustatymas iš naujo.
- Veikia: iPad Safari, Android Chrome, Mac Chrome/Safari. Touch + pelė.

## Patvirtinta po v1 playtest'o (2026-11-28)

Greitesnis lygių kilimas, nauji užduočių tipai, esamų įvairinimas, tema „Raidės“ — `docs/product/05-task-expansion.md` (eiga D).

**Piešimas** (founderis 2026-11-28: „mažoji nori piešti“): piešimo lenta + spalvinimo knygelė — padaryta. Toliau: sujunk taškus, spalvink pagal skaičių. Eiga — `docs/product/07-kas-toliau.md`.

**Tikslų lenta** (founderis 2026-12-17): tėvai nustato tikslą + prizą, vaikas klijuoja lipdukus; IndexedDB, vėliau online — `docs/product/14-tikslai.md`.

## LATER (nedaryti, kol founder nepasakė)

- Login, paskyros, serveris, DB, progreso sinchronizacija tarp įrenginių → MVP.
- Mokėjimai.
- Kiti dalykai (pasaulio pažinimas ir pan.). **Išimtis:** raidės ir skaitymo pradmenys — founderio patvirtinta 2026-11-28, eiga ir atviri klausimai `docs/product/05-task-expansion.md` (daryti tik po atsakymų į tuos klausimus).
- Mokyklos programa (pvz. 6 kl.) — architektūra paruošta (`track`, `curriculumRef`). **1 klasė pradėta** (founderis 2026-12-18: „kitus lygius“) — modulis „Iš ko sudėtas skaičius?“; toliau plėsti tik po playtest'o.
- Native app / PWA offline.
- Maskotas su Rive, gamifikacija (XP, streaks, lygiai su pavadinimais), lyderių lentelės.
- AI generuojamos užduotys runtime.
- Analitika, deploy į viešą domeną.

Jei task'as ne v1 → nedaryti, pažymėti `LATER` ir paklausti.
