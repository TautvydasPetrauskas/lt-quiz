# Užduočių plėtra: sunkumas, įvairovė, nauji tipai

**Data:** 2026-11-28 · **Šaltinis:** founderio stebėjimas, dukra (4–5 m.) žaidė v1 localhost.
**Būsena:** aprašyta, laukia founderio pavyzdžių (paveikslėliai su užduotimis → `docs/product/examples/`) ir eilės patvirtinimo.

## Kas pastebėta

- Užduotys **per lengvos**, ypač formos ir „kurio trūksta“.
- **Per mažai įvairovės**: tie patys tipai kartojasi.
- Kryptis gera, bet reikia daugiau tipų ir skirtingų lygių.

### Kodėl per lengva (techninė priežastis)

Lygis kyla kiekvienam įgūdžiui atskirai po **3 teisingų iš eilės iš pirmo karto**, visi pradeda nuo L1.
Sesija = 8 užduotys, padalintos 3–4 įgūdžiams → vienam įgūdžiui tenka ~2–3 užduotys per sesiją.
Iki L5 reikia ~12 teisingų vieno įgūdžio užduočių ≈ **4–5 sesijos**. Todėl vaikas beveik visada mato L1
(„1 + 1“, 3 figūros), nors L4–5 jau iššūkis (sudėtis iki 20, kvadratas prieš stačiakampį).

---

## A. Lygių kilimas (sprendimas: abu variantai) — ✅ padaryta 2026-11-28

### A1. Greitesnis automatinis kilimas — `src/engine/difficulty.ts`

| Taisyklė          | Dabar               | Bus                                                                                     |
| ----------------- | ------------------- | --------------------------------------------------------------------------------------- |
| Aukštyn           | 3 teisingi iš eilės | **2** teisingi iš eilės (iš pirmo karto)                                                |
| „Greitas startas“ | —                   | pirmos įgūdžio užduotys: kol `totalAttempts < 6` ir nėra klaidų — kyla **per 2 lygius** |
| Žemyn             | 2 klaidos iš eilės  | be pakeitimų                                                                            |

Tikslas lieka tas pats: ~75–85 % teisingai. Testai `tests/difficulty*.test.ts` atnaujinami kartu.

### A2. Tėvų zona — pradinis lygis

- Jau yra: lygis kiekvienam įgūdžiui atskirai (1–5 mygtukai).
- **Naujas:** „Visiems įgūdžiams: 1 · 2 · 3 · 4 · 5“ — vienu paspaudimu nustatyti visų lygį.
- Lygio nustatymas nuliuoja `streakCorrect/streakWrong`, istorija (bandymai, %) lieka.

---

## B. Nauji užduočių tipai

Kiekvienam — atskiras generatorius (`/new-generator`), 5 lygiai, `phrases()`, testai.
„Naujas UI“ = reikia naujo `Visual`/`Interaction` tipo `src/engine/types.ts` ir renderio.

### Skaičiai

| id (siūlomas)      | Užduotis                                                              | L1 → L5                                                                                              | Vaizdas / sąveika                                                              | Reikia                                                                                                                                        |
| ------------------ | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `tap-n-objects`    | „Paspausk keturis obuolius.“ Iš daugiau objektų paspausti lygiai N.   | N 1–3 iš 5 → N 8–12 iš 15, L4–5 tarp kitų objektų (rinkti tik obuolius)                              | `scatter` + **naujas** `selectCount` (bet kurie N; tikrinama kiekis ir rūšis)  | **Galininkas:** daiktavardžiams `accSg`, `accPl`; skaitvardžiai galininku pagal giminę („vieną obuolį“, „dvi kriaušes“, „keturis“/„keturias“) |
| `compare-numbers`  | „Kuris skaičius didesnis?“ / „mažesnis?“                              | 2 skaičiai iki 5, didelis skirtumas → 3 skaičiai iki 20, skirtumas 1                                 | `none` + `choice` (skaičiai)                                                   | —                                                                                                                                             |
| `ordinal-position` | Eilėje stovi gyvūnai (yra „startas“ 🚩 kairėje). „Kuris trečias?“     | 3 objektai, „pirmas/antras“ → 7 objektai, „penktas–septintas“, L5 „kuris paskutinis/priešpaskutinis“ | `sequence` (objektai yra mygtukai, kaip `compare`) + `choice`                  | **Kelintiniai skaitvardžiai** pagal giminę („Kuris trečias?“, „Kuri trečia?“ — antis, boružė, kriaušė); `lt.ts` + testai                      |
| `subitize`         | Taškai kauliuke / dešimtuko rėmelyje parodomi ~2 s, tada „Kiek buvo?“ | 1–3 kauliuko taškai → 6–10 rėmelyje                                                                  | `group` su **nauju** laukeliu `flashMs` + `choice`; mygtukas „rodyk dar kartą“ | ⚠ `kids-ux.md` 9 („nėra laikmačių“): be baudos, galima žiūrėti dar kartą neribotai; tik L3+? — **klausti founderio**                          |

### Formos ir logika

| id (siūlomas)  | Užduotis                                                | L1 → L5                                                                                                                 | Vaizdas / sąveika                                                            | Reikia                                                                           |
| -------------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `match-same`   | Viršuje viena figūra/objektas. „Rask tokį patį.“        | 3 variantai, skiriasi forma → 5 variantai, skiriasi tik spalva ARBA tik forma (artimi distraktoriai)                    | `group` (count 1) + `choice`                                                 | —                                                                                |
| `odd-one-out`  | 4 objektai, vienas skiriasi. „Kuris nereikalingas?“     | spalva → forma → du požymiai → kategorija (vaisiai + gyvūnas) → subtilu (3 trikampiai + 1 kvadratas tos pačios spalvos) | objektai yra mygtukai (`choice`, vaizdas `none`)                             | **Sprite kategorijos** `content/sprites.ts` (`fruit`, `animal`, `toy`, `nature`) |
| `size-order`   | „Kuris didžiausias?“ / „mažiausias?“; vėliau surikiuoti | 2 dydžiai, aiškus skirtumas → 4 dydžiai; L4–5 surikiuoti nuo mažiausio į □□□                                            | **naujas** `Item.scale`; L1–3 `choice`, L4–5 **nauja** `orderSlots` (keli □) | „didžiausias/didžiausia“ pagal giminę                                            |
| `shadow-match` | Juodas siluetas. „Kieno šešėlis?“                       | 3 skirtingi objektai → 4 panašios formos objektai (obuolys/kriaušė/braškė)                                              | **naujas** `Item` požymis `silhouette` (CSS, tas pats sprite) + `choice`     | Gerai atrodo tik su tikrais sprite'ais (emoji siluetai — tik laikinai)           |

### Raidės ir skaitymas — nauja tema „Raidės“

**Scope pakeitimas:** iki šiol `LATER`; founderis 2026-11-28 patvirtino, kad reikia. Didesnis darbas nei kiti tipai,
todėl daromas **po** A ir dalies B, atskiru etapu.

| Žingsnis | Užduotis                                                                         | Pastabos                                                    |
| -------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 1        | „Rask raidę A.“ — kaip `find-number`, tik raidės                                 | lengviausia pradžia, tas pats UI                            |
| 2        | „Kokia raidė pirmoji?“ — paveikslėlis (🍎 obuolys) + 3 raidės                    | reikia žodžių su sprite'ais; pirmas garsas turi būti aiškus |
| 3        | Skiemenys: balsas sako „ma“, vaikas randa skiemenį MA                            | TTS izoliuotiems skiemenims — tikrinti, gal SSML `phoneme`  |
| 4        | Žodžio skaitymas skiemenimis: MA-MA, LA-PAS — paspaudus skiemenį jis įgarsinamas | tik po 1–3 žingsnių playtest'o                              |
| 1b       | **Raidžių labirintas** (pavyzdys `examples/01`) — žr. žemiau                     | dukra pratybose sprendžia pati                              |

#### Raidžių labirintas (`letter-path`) — iš founderio pavyzdžio

Pratybos: „Padėk skruzdėlytei surinkti A raides ir pasiekti pintinę.“ Tinklelis 8×8 didžiųjų raidžių;
iš A raidžių sudarytas kelias nuo skruzdėlytės iki pintinės, aplink — kitos raidės (ir Š, Ž, Č).

Skaitmeninė versija:

- Tinklelis N×N, kairėje viršuje 🐜 (startas), dešinėje apačioje 🧺 (tikslas). Balsas: „Padėk skruzdėlytei — spausk raides A iki pintinės.“
- Vaikas spaudžia langelius **iš eilės** (gretimus: aukštyn / žemyn / kairėn / dešinėn). Teisinga raidė → nusidažo, skruzdėlytė peršoka; ne ta raidė ar ne gretima → sudreba.
- Po 2 klaidų — pulsuoja kitas teisingas langelis (pagalba, kaip visur).
- Užduotis baigta, kai kelias pasiekia pintinę.
- Lygiai: L1 5×5, tiesus kelias su 1 posūkiu, aplink labai skirtingos raidės → L5 8×8, daug posūkių, aklavietės iš tų pačių raidžių, panašios raidės aplink (A/Ą, E/Ė).
- Tas pats generatorius tinka ir **skaičiams** („surink visus 3“) — galima pradėti nuo jo, kol laukiam raidžių sprendimų.
- Reikia: **nauja sąveika** `gridPath` (`types.ts` + renderis), kelio generatorius (atsitiktinis kelias tinklelyje be kirtimųsi).

**Iš to paties pavyzdžio — kontūrų vedžiojimas** (kopūstas, morka, kiaušinis punktyru): pirštu apvesti
punktyrą. Smulkioji motorika, ne matematika; nauja piešimo sąveika — didesnis darbas, **siūlau vėliau**.

**Atsakymai iš pavyzdžio (dar patvirtinti):** pratybose — **didžiosios** raidės, **Š, Ž, Č** yra nuo pradžių.

**Atviri klausimai (klausti founderio, nespėlioti):**

1. Raidės **pavadinimas** („bė“) ar **garsas** („b“)? Kaip moko darželis/priešmokyklinė?
2. Didžiosios, mažosios ar abi? Nuo kurių raidžių pradėti (pvz. A, M, O, T, L, S — trumpi skiemenys)?
3. Ar įtraukti ą, č, ę, ė, į, š, ų, ū, ž nuo pradžių, ar vėliau?
4. Šriftas: Nunito gerai skiria `I`/`l`? Gal reikia „mokyklinio“ šrifto raidėms.

---

## Founderio pavyzdžiai (pratybos, `docs/product/examples/`)

Dukra šias pratybas sprendžia pati — geras ženklas, kokio sunkumo ir kokių tipų reikia.

| #   | Pratybose                                                                                                                  | Skaitmeninė versija                                                                                         | Kur plane                                   | Darbo     |
| --- | -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------- | --------- |
| 01  | Raidžių labirintas: surink A iki pintinės                                                                                  | `letter-path` — spausk gretimas raides (ir skaičių versija)                                                 | Raidės 1b                                   | vidutinis |
| 02  | Nupiešk didelį moliūgą (kopijuoti piešinį per tinklelį)                                                                    | piešimas pirštu tinklelyje                                                                                  | **vėliau** (piešimas)                       | didelis   |
| 03  | „Vienas eilutėje kitoks“ — ridikai, moliūgai, pelės, agurkai; skirtumas **subtilus** (pelė apversta, ridiko lapai kitokie) | `odd-one-out` L4–5: **veidrodinis / apverstas** objektas tarp vienodų (CSS apvertimas, tie patys sprite'ai) | B `odd-one-out`                             | mažas     |
| 04a | Mini sudoku 2×2: įrašyk trūkstamą iš 1, 2, 3, 4                                                                            | `missing-in-set` — 4 langeliai, vienas tuščias, □ + skaičių variantai (esamas `dragToSlot`)                 | **naujas B tipas**                          | mažas     |
| 04b | Namelis su skaičiumi ant stogo: nupiešk eilutėje tiek figūrų                                                               | `make-n` — spaudžiant pridedi taškus/figūras, kol jų tiek, kiek ant stogo (atvirkščias skaičiavimas)        | **naujas B tipas**                          | vidutinis |
| 05  | Surask ir apvesk raides, priklausančias žodžiui (MEDIS, KRŪMAS) raidžių tinklelyje                                         | raidžių tinklelis + `multiSelect`: paspausk visas žodžio raides                                             | Raidės                                      | mažas     |
| 06a | Kvadrate nuspalvink: L — raudonai, M — mėlynai, A — žaliai (išryškėja piešinys)                                            | „spalvink pagal raidę/skaičių“: pasirink spalvą → spaudinėk langelius; pabaigoje — paslėptas piešinys 🎉    | Raidės + skaičiams (spalvink pagal skaičių) | vidutinis |
| 06b | Įrašyk L į tuščią vietą: \_AŠAS, PI\_IS, VA\_TIS (su paveikslėliais)                                                       | žodis su □ + raidžių variantai — esamas `dragToSlot`, tik raidės                                            | Raidės 2                                    | mažas     |
| 06c | Raidės L rašymas punktyru                                                                                                  | vedžiojimas pirštu                                                                                          | **vėliau** (piešimas)                       | didelis   |
| 07a | „Mano diena“: sunumeruok paveikslėlius eilės tvarka                                                                        | `order-story` — 3–6 paveikslėliai į □□□ eilę                                                                | B (reikia iliustracijų + `orderSlots`)      | didelis   |
| 07b | Sujunk skaičius (taškai 1→6) ir nuspalvink                                                                                 | `connect-dots` — spausk taškus 1, 2, 3… — linija piešiasi, pabaigoje atsiranda piešinys                     | **naujas B tipas** (skaičių eilė)           | vidutinis |

**Išvados:**

- Lengviausi ir greičiausiai naudingi: **04a mini sudoku**, **03 subtilus „kitoks“**, **07b sujunk taškus** — tinka skaičiams, kol raidės laukia sprendimų.
- Piešimas / vedžiojimas (02, 06c) — atskira didelė sąveika; atidedama.
- Pratybose raidės — **didžiosios**, su Š, Ž, Č, Ė, Ū — patvirtina prielaidą raidžių skyriuje.

## C. Esamų generatorių įvairinimas — ✅ kodas padarytas 2026-11-28 (naujų frazių garsai — po `06-phrases.md` patvirtinimo)

| Generatorius       | Kas pridedama                                                                                                | Būsena                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| `patterns`         | L1 3 variantai; AABC, ABCD; sekos ir su paveikslėliais (🍎🍐); „Ko trūksta?“ nuo L4                          | ✅; **L5 „trūksta 2 vietų“ — ne**: reikia dviejų □ UI |
| `find-shapes`      | daugiau objektų; L4–5 dvi savybės „Rask visus raudonus trikampius“ + artimi distraktoriai                    | ✅                                                    |
| `sort-by-color`    | nauji generatoriai tam pačiam įgūdžiui: `sort-by-shape` (L3+ spalva klaidina, L5 □ vs ▭), `sort-by-category` | ✅                                                    |
| `count-objects`    | L3+: tarp objektų įmaišyti kitokie, skaičiuoti tik klausiamus; L5 — iš tos pačios kategorijos                | ✅ (UI: `VisualView` rodo nespaudžiamą `scatter`)     |
| `number-neighbors` | „Koks skaičius eina po …?“, „… prieš …?“, seka atgal (5, 4, □, 2) — nuo L2–3                                 | ✅                                                    |
| `subtraction`      | skaičiai be objektų nuo L3                                                                                   | ✅                                                    |
| `compare-groups`   | skirtumas ribojamas ir iš viršaus: L1 2–3 (ne „5 prieš 1“), L3–4 1–2                                         | ✅                                                    |

Kiekvienam — lygių lentelės pakeitimas viršuje su komentaru „kodėl“, `pnpm preview:tasks <id>` peržiūra.

---

## E. Pritaikymas pagal amžių — idėja (founderis 2026-11-28)

**✅ Sprendimas (2026-11-28):** variantas **1 — vaikas pats renkasi „pasaulį“**; pirmieji pasauliai — **🐱 Gyvūnai** ir **🦕 Dinozaurai**.
Sunkumas — per lygius („kai padaro kažkiek, sunkinam“ — tai jau daro adaptyvus lygis, A1).

> „Gal nuo amžiaus vaikų UI gali skirtis? Mažiukams kačiukai ir šuniukai, didesniems kažkas kito?“

### Kas galėtų skirtis

| Kas                  | Mažiukams (~4–5)                               | Didesniems (~6–7)                                                       |
| -------------------- | ---------------------------------------------- | ----------------------------------------------------------------------- |
| Objektai (sprite'ai) | kačiukai, šuniukai, antytės, vaisiai, balionai | kosmosas (raketos, planetos), dinozaurai, transportas, robotai, sportas |
| Pradinis lygis       | L1                                             | L3                                                                      |
| Tekstas ekrane       | beveik nėra — tik balsas                       | didesnis, ryškesnis (pradeda skaityti — tekstas padeda)                 |
| Balso tempas         | lėčiau (−15 %)                                 | natūralus (0 %)                                                         |
| Pagyrimai            | daugiau šventimo                               | trumpesni („Teisingai!“)                                                |
| Taikiniai            | didesni                                        | standartiniai                                                           |
| Temos                | Skaičiai, Formos                               | + Raidės, skaičiai iki 20, sudėtis be objektų                           |

**Stilius lieka vienas** (`assets/prompts/style.json`) — keičiasi tik **kas** piešiama, ne **kaip**.

### Du būdai įjungti

1. **Vaikas pats renkasi „pasaulį“** pradžioje: 🐱 Gyvūnai · 🚀 Kosmosas · 🦕 Dinozaurai. Keičia tik objektus, ne sunkumą (sunkumą valdo lygiai).
   - ✅ vaikai mėgsta rinktis; ✅ nereikia saugoti amžiaus (`privacy.md`: profilyje jokio amžiaus); ✅ 5-metė gali norėti dinozaurų.
2. **Tėvų zonoje „Mažiukams / Didesniems“** — keičia objektus + pradinį lygį + tekstą + tempą vienu jungikliu.
   - ⚠ tai faktiškai amžiaus grupė — `privacy.md` sako „jokio amžiaus“; reikėtų founderio sprendimo (duomenys lieka tik įrenginyje).

**Mano siūlymas:** 1 (vaiko pasirinktas „pasaulis“) objektams + jau esamas „Visiems įgūdžiams: lygis“ tėvų zonoje sunkumui. Taip gaunama beveik viskas be amžiaus saugojimo.

### Kaina

- Kiekvienas „pasaulis“ = ~16 naujų sprite'ų (founderis generuoja per Codex) + LT daiktavardžių formos (`nomSg/nomPl/genPl/gender`, galininkas — kai bus `tap-n-objects`).
- Garsai: kiekvienam daiktavardžiui ~25 frazės („Kiek raketų?“, „Penkios raketos!“…) → +400 frazių pasauliui. Pigu (Azure).
- Kodas: `content/sprites.ts` — sprite'ai su `world` žyma; generatoriai renkasi objektus iš pasirinkto pasaulio.

### Atviri klausimai founderiui

1. ~~Variantas~~ → 1. ~~Pasauliai~~ → Gyvūnai + Dinozaurai.
2. Ar pasaulyje **tik** jo objektai, ar bendri (vaisiai, žaislai) + pasaulio gyvūnai/dinozaurai?
3. Ar rodyti lygį prie užduoties (žr. `06-phrases.md` / klausimas pokalbyje)?

## D. Siūloma eiga

1. **A1 + A2** — lygių kilimas ir tėvų zona (mažas darbas, didžiausias efektas iškart).
2. **C** — esamų įvairinimas (be naujo UI).
3. **B be naujo UI:** `compare-numbers`, `match-same`, `odd-one-out`, `missing-in-set` (mini sudoku) — ✅ kodas 2026-11-28; naujas įgūdis `logic` (Formos); apverstas sprite'as (`Item.upsideDown`). Garsai — po `06-phrases.md`.
4. **B su nauju UI:** `tap-n-objects` (+ galininkas), `ordinal-position` (+ kelintiniai), `size-order`, `shadow-match`, `subitize`.
5. **Raidės** — po founderio atsakymų į klausimus aukščiau; atskiras dokumentas `06-letters.md`.

Po kiekvieno žingsnio: `pnpm audio:list` (naujos frazės → garsas) ir playtest su dukra (`/playtest`).

## Laukiama iš founderio

- Pavyzdžių paveikslėliai → `docs/product/examples/` (pagal juos tikslinami B tipai). Gauta 7 (2026-11-28) — aprašyta skyriuje „Founderio pavyzdžiai“.
- `subitize`: ar „parodyti trumpam“ tinka (kertasi su „nėra laikmačių“)?
- Raidžių klausimai (1–4).
- Ar eiga D tinka.
- Amžiaus pritaikymas (skyrius E): ✅ variantas 1, Gyvūnai + Dinozaurai; liko — ar pasaulyje tik jo objektai.
- Frazių šlifavimas: `06-phrases.md` (plius/minus ar ir/atimti; garsų negeneruoti, kol nepatvirtinta).
