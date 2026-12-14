# Testavimas

- `pnpm test` privalo praeiti prieš commit.
- Engine: kiekvienas generatorius automatiškai tikrinamas `tests/generators.test.ts` (300 seed'ų × visi lygiai): determinizmas, frazės, teisingas atsakymas, unikalūs variantai.
- Naujai matematinei logikai — specifinis testas „ar teisinga matematiškai“.
- LT gramatika — `tests/lt.test.ts`; naujas daiktavardis su netaisyklinga forma → testo eilutė.
- UI: komponentų logika maža; svarbiausia — **realus playtest su vaiku** (`/playtest`, `docs/product/04-playtest-log.md`).
- Prieš sakant „padaryta“ UI darbui: atidaryti naršyklėje, praeiti sesiją pele IR touch emuliacija, patikrinti iPad dydį (1024×768) ir telefoną (390×844).

- **E2E / išdėstymas (Playwright):** `pnpm test:e2e` — 9 įrenginiai (**siauri: 320 px langas ir Android 360 px**, iPhone SE, iPhone stačiai ir **gulsčiai**, iPad abiem kryptimis, Mac, iPad Safari).
  Kiekviename ekrane ir **kiekviename užduoties tipe** (`/dev/task?embed=1`) tikrinama: nėra slinkimo į šoną, vaiko ekranai telpa be slinkimo,
  mygtukai neišlenda ir nepersidengia, taikiniai ≥ 56 px; plius sąveika (piešti, spalvinti, atšaukti, tėvų vartai, pagalba po 3 klaidų).
  UI pakeitimas → `pnpm test:e2e` privalo praeiti. Ekrano nuotraukų etalonai (`@visual`) — `pnpm test:e2e:update`, peržiūrėti akimis prieš commit.
- Naujas užduočių tipas automatiškai patenka į `tests/e2e/tasks.spec.ts` (visi `GENERATORS`).
- Išdėstymo variantai: `md:` = planšetė (≥ 768 pločio IR ≥ 520 aukščio), `short:` = žemas ekranas (telefonas gulsčiai), `compact:` — piešimo juosta.
