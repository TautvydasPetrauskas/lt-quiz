# Kas toliau — vienas planas

**Atnaujinta:** 2026-11-28. Šis failas yra vieta, kurioje matosi, **kas padaryta, ką darom toliau ir ko laukiam iš founderio.**
Smulkmenos — susijusiuose failuose (nuorodos prie kiekvieno punkto).

---

## 1. Kas jau yra (ir kur tai rasti)

| Kas                        | Kur app'e                                                      | Pastaba                                                                         |
| -------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 4 užduočių temos           | Žaisti → kortelės                                              | 20 užduočių tipų, 11 įgūdžių, 5 lygiai                                          |
| 🎨 Piešti                  | Žaisti → oranžinė kortelė „Piešti“                             | piešimo lenta + 15 spalvinimo paveikslėlių (◀ ▶, ↶, 💾, trintukas)              |
| **Tėvų zona (nustatymai)** | pradžios ekrane, apačioje dešinėje: **🔒 Tėvams — laikyk 3 s** | sesijos ilgis, balsas, garsai, lygiai, progreso išvalymas, „kaip veikia lygiai“ |
| Dev peržiūra               | `/dev/task`                                                    | bet kuri užduotis bet kuriuo lygiu                                              |

### Lygiai — kaip veikia (trumpai)

- Lygis (1–5) yra **kiekvienam įgūdžiui atskiras** (11 įgūdžių: skaičiavimas, figūros, sudėtis…).
- Sesija maišo kelis įgūdžius, todėl **žvaigždutės viršuje keičiasi tarp užduočių** — tai ne klaida, o kito
  įgūdžio lygis. Dabar šalia žvaigždučių mažai parašyta, kurio įgūdžio tai lygis.
- Aukštyn: 2 teisingi iš eilės iš pirmo karto (naujas įgūdis be klaidų — iškart per 2 lygius). Žemyn: 2 klaidos iš eilės.
- Tėvų zonoje matosi kiekvieno įgūdžio lygis (★), kokios užduotys jam priklauso, ir galima nustatyti ranka.

Jei ir taip neaišku / nepatinka — variantai sprendimui: (a) rodyti vieną „temos lygį“ (vidurkis), (b) žvaigždučių
sesijoje nerodyti visai, palikti tik tėvų zonoje. **Founderio sprendimas.**

---

## 2. Eiga — ką darom toliau (eilės tvarka)

| #   | Darbas                                                                                      | Būsena                      | Detalės                            |
| --- | ------------------------------------------------------------------------------------------- | --------------------------- | ---------------------------------- |
| 1   | Lygių kilimas greitesnis + „visiems įgūdžiams“                                              | ✅                          | `05-task-expansion.md` A           |
| 2   | Esamų užduočių įvairinimas (7 generatoriai)                                                 | ✅                          | `05-task-expansion.md` C           |
| 3   | Nauji tipai be naujo UI: kuris skaičius didesnis, mini sudoku, rask tokį patį, kuris kitoks | ✅                          | `05-task-expansion.md` D3          |
| 4   | Piešimas: lenta + spalvinimo knygelė (51 pav.)                                              | ✅                          | šis failas, 4 skyrius              |
| 5   | **Frazių patvirtinimas → garsai** (sudėtis/atimtis ir visi nauji tipai dabar BE garso)      | ⏳ laukia founderio         | `06-phrases.md`                    |
| 6   | Playtest su dukra (ypač: piešimas, „kuris kitoks“, mini sudoku)                             | ⏳                          | `/playtest` → `04-playtest-log.md` |
| 7   | Nauji tipai su nauju UI: paspausk N obuolių, kelintas eilėje, dydžių rikiavimas, šešėliai   | toliau                      | `05-task-expansion.md` B           |
| 8   | Piešimas + matematika: **sujunk taškus 1→N**, **spalvink pagal skaičių**                    | toliau (po playtest'o)      | 4 skyrius                          |
| 9   | **Raidės ir skaitymas** (nauja tema)                                                        | laukia atsakymų (3 skyrius) | 3 skyrius                          |
| 10  | Pasauliai (🐱 Gyvūnai / 🦕 Dinozaurai) — vaikas renkasi objektus                            | po raidžių                  | `05-task-expansion.md` E           |
| 11  | v1.1: privatus URL, PWA (ikona iPad ekrane)                                                 | po v1 signalo               | `02-roadmap.md`                    |

**Principas:** po kiekvieno didesnio žingsnio — playtest. Ko vaikas nežaidžia, to neplečiam.

---

## 3. Raidės ir skaitymas — kaip planuojam

Nauja tema „Raidės“ (5-oji kortelė). Daroma žingsniais, kiekvienas — atskiri generatoriai su tais pačiais lygiais.

| Žingsnis | Užduotys                                                                                            | Naujas UI?            |
| -------- | --------------------------------------------------------------------------------------------------- | --------------------- |
| R1       | **Rask raidę A** (kaip „Rask skaičių“) · **Rask tokią pačią raidę** · raidžių labirintas „surink A“ | labirintui — taip     |
| R2       | **Kokia pirmoji raidė?** paveikslėlis (🍎) + 3 raidės · **Įrašyk trūkstamą raidę** \_AŠAS           | ne                    |
| R3       | **Skiemenys:** balsas „ma“ → rask MA · surink žodį iš skiemenų MA-MA                                | ne / tempimas         |
| R4       | **Skaityk:** trumpas žodis + 3 paveikslėliai — kuris tinka? (KATĖ → 🐱)                             | ne                    |
| R5       | Raidžių vedžiojimas pirštu punktyru                                                                 | taip (didelis darbas) |

Prieš R1 reikia founderio atsakymų (`05-task-expansion.md` „Raidės“):

1. Raidės **pavadinimas** („bė“) ar **garsas** („b“) — kaip moko darželyje?
2. Didžiosios (pratybose — didžiosios), mažosios ar abi?
3. Nuo kurių raidžių pradėti; ar Š, Ž, Č, Ė, Ū iš karto (pratybose — taip)?
4. Šriftas raidėms — Nunito ar „mokyklinis“?

---

## 4. Piešimas — kas padaryta ir kas toliau

**Padaryta (2026-11-28):**

- **Piešimo lenta** — 10 spalvų (balsas pasako spalvą), 🌈 vaivorykštės pieštukas, 3 storiai, trintukas,
  **lipdukai** (6 kategorijos × 18, dydis pagal storį), ↩️ atšaukti (ir lipdukus), 🗑️ išvalyti (irgi atšaukiamas),
  💾 išsaugoti PNG. Piešinys išlieka išėjus (localStorage).
- **Spalvinimo knygelė** — **51 paveikslėlis**, piešti SVG kodu (`src/content/coloring.ts`, `coloring-more.ts`):
  gyvūnai (katinas, zuikis, pelytė, šuniukas, paukštelis, pelėda, vėžlys, sraigė, varlytė, bitutė, paršiukas, banginis,
  dinozauras, žuvytė, drugelis, boružė), maistas (obuolys, kriaušė, arbūzas, pica, keksiukas, saldainis, morka,
  ledinukas, ledai, tortas), transportas (mašinėlė, autobusas, traukinukas, lėktuvas, oro balionas, laivelis,
  garlaivis, raketa), šventės ir kita (eglutė, dovana, margutis, balionai, sniego senis, saulutė, saulėgrąža, gėlytė,
  grybas, skėtis, pilis, robotas, kamuolys, debesėlis, vaivorykštė, namas, medis).
  Paspaudi plotą — nusidažo; spalva neišbėga. ◀ ▶ tarp paveikslėlių, ↩️ atšaukti, 💾. Nuspalvinus viską — konfeti.
- **„← ▦“** (kairėje viršuje) — atgal į visus piešinėlius (ne 🏠 — founderis nerado, kaip grįžti).
- **🎨 Daugiau spalvų** — 50 spalvų (kiekviena nuo šviesios iki tamsios + odos, pilkos); pasirinkta lieka burbule.

**Idėjos toliau (kuo daugiau įvairovės — founderis):**

| Idėja                                                                                   | Kam                | Darbo                                         |
| --------------------------------------------------------------------------------------- | ------------------ | --------------------------------------------- |
| Daugiau spalvinimo paveikslėlių (sezonai: Kalėdos, Velykos, ruduo; gyvūnai, dinozaurai) | įvairovė           | mažas — kiekvienas ~20 min                    |
| **Sujunk taškus 1→N** → atsiranda piešinys                                              | skaičių eilė       | vidutinis                                     |
| **Spalvink pagal skaičių** (1 — raudona, 2 — mėlyna)                                    | skaičių pažinimas  | vidutinis (tie patys SVG + skaičiai plotuose) |
| Lipdukai ant lentos (⭐🐱🌸)                                                            | džiaugsmas         | mažas                                         |
| Vaivorykštės pieštukas, spalvų maišymas                                                 | džiaugsmas         | mažas                                         |
| Simetrija: piešk vienoje pusėje — atsikartoja kitoje                                    | logika             | mažas                                         |
| Kopijuok piešinį tinklelyje (pratybų pavyzdys 02)                                       | erdvinis mąstymas  | vidutinis                                     |
| Vedžiojimas punktyru (figūros, skaičiai, raidės)                                        | smulkioji motorika | didelis                                       |

---

## 5. Laukiama iš founderio

- [ ] **Frazės** `06-phrases.md` → tada `pnpm audio:gen` (dabar ~1100 frazių be garso: sudėtis/atimtis „pridėti/atimti“, nauji tipai, piešimas).
- [ ] Raidžių klausimai 1–4 (3 skyrius).
- [ ] Lygių rodymas sesijoje: palikti kaip yra (su įgūdžio pavadinimu) / temos lygis / nerodyti (1 skyrius).
- [ ] `subitize` („parodyti trumpam“) — ar tinka, nors taisyklė „nėra laikmačių“.
- [ ] Pasauliai: ar pasaulyje tik jo objektai.
- [ ] Playtest'o pastabos po šių pakeitimų.
