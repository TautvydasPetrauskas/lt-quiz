# Testavimas

- `pnpm test` privalo praeiti prieš commit.
- Engine: kiekvienas generatorius automatiškai tikrinamas `tests/generators.test.ts` (300 seed'ų × visi lygiai): determinizmas, frazės, teisingas atsakymas, unikalūs variantai.
- Naujai matematinei logikai — specifinis testas „ar teisinga matematiškai“.
- LT gramatika — `tests/lt.test.ts`; naujas daiktavardis su netaisyklinga forma → testo eilutė.
- UI: komponentų logika maža; svarbiausia — **realus playtest su vaiku** (`/playtest`, `docs/product/04-playtest-log.md`).
- Prieš sakant „padaryta“ UI darbui: atidaryti naršyklėje, praeiti sesiją pele IR touch emuliacija, patikrinti iPad dydį (1024×768) ir telefoną (390×844).

- **Mobile:** UI pakeitimas tikrinamas ir telefone **stačiai ir gulsčiai** (390×844, 844×390). Kai bus Playwright (`docs/product/07-kas-toliau.md` „KITA UŽDUOTIS“) — `pnpm test:e2e` privalo praeiti.
