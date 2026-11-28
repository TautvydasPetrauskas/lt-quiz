# Frazės: ką sako balsas

**Būsena:** šlifuojama (founderis 2026-11-28: „kalba turi būti natūralesnė“). **Garsų negeneruoti, kol founderis nepatvirtins.**
Kaip naudoti: stulpelyje „Siūlau“ — mano pasiūlymas; „Founderis“ — įrašyk ✅, savo variantą arba ❌ (palikti „Dabar“).

Principai (iš `.claude/rules/lt-language.md` + founderio pastabos):

- Skaičiai **pačiame klausime**, ne „kartu“ / „liko“ be skaičių: vaikas girdi, ką skaičiuoja.
- Trumpai, šnekamai, kaip suaugęs šalia sėdintis žmogus. Be „užduotėlių“ ir „rinkinių“.
- `?` klausimams, `!` pagyrimams — TTS intonacija priklauso nuo ženklo.

## ⚠️ Founderio pastaba (2026-11-28): balsas praleidžia „lygu“

„Trys atimti du – vienas“: TTS brūkšnį „–“ skaito kaip pauzę, todėl girdisi „trys atimti du vienas“ — vaikui neaišku.
**Siūlau** paaiškinimuose rašyti žodį: „Trys atimti du **lygu** vienas.“ / „Trys pridėti du **lygu** penki.“
(kitur, kur brūkšnys — taip pat peržiūrėti). Daroma kartu su visų frazių perdarymu — garsų dar negeneruojam.

## ❓ Pirmas sprendimas: kaip sakom aritmetiką

**✅ Sprendimas (2026-11-28): variantas C — „pridėti / atimti“, „Kiek bus iš viso?“, „Kiek liks?“.** Kodas pakeistas (`arithmetic.ts`, testai `tests/lt.test.ts`), garsai — dar ne:

- „Trys pridėti penki. Kiek bus iš viso?“ · „Kiek reikia pridėti prie trijų, kad būtų aštuoni?“ · „Trys pridėti penki – aštuoni.“
- „Aštuoni atimti trys. Kiek liks?“ · „Kiek reikia atimti iš aštuonių, kad liktų penki?“ · „Aštuoni atimti trys – penki.“

Lentelėje žemiau „plius/minus“ eilutės — **nebegalioja** (pakeista pagal C). Liko patvirtinti kitas eilutes.

| Variantas | Sudėtis                  | Atimtis                   | Pastaba                                |
| --------- | ------------------------ | ------------------------- | -------------------------------------- |
| **A**     | „trys **plius** penki“   | „aštuoni **minus** trys“  | founderio pavyzdys; šnekamoji, trumpa  |
| B         | „trys **ir** penki“      | „aštuoni **atimti** trys“ | dabar paaiškinimuose; darželio stilius |
| C         | „trys **pridėti** penki“ | „aštuoni **atimti** trys“ | mokyklinis (1 kl. vadovėliai)          |

Žemiau surašyta pagal **A** — jei pasirinksi kitą, pakeisiu visur vienodai.

## Užduotys

| Kur                                    | Dabar                            | Siūlau                                                                                  | Founderis |
| -------------------------------------- | -------------------------------- | --------------------------------------------------------------------------------------- | --------- |
| Sudėtis, □ rezultate                   | Kiek bus kartu?                  | **Kiek bus trys plius penki?**                                                          |           |
| Sudėtis, □ antrame skaičiuje (L4–5)    | Kiek reikia pridėti?             | Kiek reikia pridėti prie trijų, kad būtų aštuoni?                                       |           |
| Sudėtis — po teisingo                  | Trys ir penki – aštuoni.         | Trys plius penki – aštuoni!                                                             |           |
| Atimtis, □ rezultate                   | Kiek liko?                       | **Kiek bus aštuoni minus trys?**                                                        |           |
| Atimtis su balionais (L1–3, nuskrenda) | Kiek liko?                       | Buvo penki obuoliai, du dingo. Kiek liko? (derinama giminė: „penkios antys, dvi dingo“) |           |
| Atimtis, □ antrame skaičiuje (L4–5)    | Kiek reikia atimti?              | Kiek reikia atimti iš aštuonių, kad liktų trys?                                         |           |
| Atimtis — po teisingo                  | Aštuoni atimti trys – penki.     | Aštuoni minus trys – penki!                                                             |           |
| Kiek trūksta                           | Kiek trūksta iki keturių?        | Yra du. Kiek dar reikia, kad būtų keturi?                                               |           |
| Skaičiavimas                           | Kiek obuolių?                    | Suskaičiuok, kiek čia obuolių.                                                          |           |
| Skaičiavimas — po teisingo             | Šeši obuoliai!                   | (palikti)                                                                               |           |
| Skaičių pažinimas                      | Rask skaičių trys.               | (palikti — founderio sprendimas anksčiau)                                               |           |
| Daugiau / mažiau                       | Kur daugiau?                     | Kurioje pusėje daugiau?                                                                 |           |
| Kurio trūksta (skaičių tiesė)          | Kurio skaičiaus trūksta?         | (palikti)                                                                               |           |
| Dėsningumai                            | Kas bus toliau?                  | Kas eis toliau?                                                                         |           |
| Dėsningumai, tuščia viduryje           | Ko trūksta?                      | Ko čia trūksta?                                                                         |           |
| Rask figūras                           | Rask visus trikampius.           | (palikti)                                                                               |           |
| Rūšiavimas                             | Sudėk į krepšelius pagal spalvą. | Sudėk kiekvieną figūrą į tos pačios spalvos krepšelį.                                   |           |
| Rūšiavimas — krepšelio spalva          | Raudona.                         | (palikti)                                                                               |           |

## 🆕 Naujos frazės (C — esamų įvairinimas, 2026-11-28) — garso dar nėra

Kodas jau naudoja, bet **garsų negeneruota** (laukia patvirtinimo). Kol nėra garso — vaikas jų negirdės.

| Kur                                  | Frazė (dabar kode)                                                          | Pastaba                                                                 | Founderis |
| ------------------------------------ | --------------------------------------------------------------------------- | ----------------------------------------------------------------------- | --------- |
| Rask figūras L4–5 (dvi savybės)      | Rask visus raudonus trikampius. / Rask visas mėlynas širdeles.              | 36 frazės (6 formos × 6 spalvos); būdvardis derinamas su gimine         |           |
| Kaimynai: „po“ (kilmininkas)         | Koks skaičius eina po penkių?                                               | 0–19; „po penkių“ gali skambėti kaip laikas — gal „Kas eina po penkių?“ |           |
| Kaimynai: „prieš“ (galininkas)       | Koks skaičius eina prieš penkis?                                            | 1–20                                                                    |           |
| Rūšiuok pagal formą                  | Sudėk į krepšelius pagal formą.                                             |                                                                         |           |
| Rūšiuok pagal formą — krepšelis      | Skritulys. / Kvadratas. / Trikampis. / Stačiakampis. / Žvaigždė. / Širdelė. |                                                                         |           |
| Rūšiuok pagal kategoriją             | Kas kur tinka? Sudėk į krepšelius.                                          |                                                                         |           |
| Rūšiuok pagal kategoriją — krepšelis | Vaisiai. / Gyvūnai. / Žaislai. / Gamta.                                     | „Gamta“ (grybas, lapas, gėlytė) 5-mečiui gal per abstraktu?             |           |

## 🆕 Naujos frazės (B be naujo UI, 2026-11-28) — garso dar nėra

| Kur                         | Frazė (dabar kode)                                           | Pastaba                                                                | Founderis |
| --------------------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------- | --------- |
| Kuris skaičius didesnis (2) | Kuris skaičius didesnis? / Kuris skaičius mažesnis?          |                                                                        |           |
| … (3–4 skaičiai)            | Kuris skaičius didžiausias? / Kuris skaičius mažiausias?     |                                                                        |           |
| Mini sudoku                 | Čia turi būti skaičiai nuo vieno iki keturių. Kurio trūksta? | N = 3–6; ilgoka — gal „Skaičiai nuo vieno iki keturių. Kurio trūksta?“ |           |
| Rask tokį patį              | Rask tokį patį paveikslėlį.                                  | „paveikslėlį“ — kad nereikėtų derinti giminės (kriaušė/obuolys)        |           |
| Kuris kitoks                | Kuris paveikslėlis kitoks?                                   | spalva / forma / apverstas                                             |           |
| Kuris netinka (kategorija)  | Kuris paveikslėlis netinka prie kitų?                        | trys vaisiai + gyvūnas                                                 |           |

## 🆕 Piešimas (2026-11-28) — garso dar nėra

| Kur                   | Frazė                                          | Pastaba                        | Founderis |
| --------------------- | ---------------------------------------------- | ------------------------------ | --------- |
| „Piešti“ pasirinkimas | Ką piešim?                                     |                                |           |
| Piešimo lenta         | Piešk pirštu!                                  |                                |           |
| Spalvinimas           | Pasirink spalvą ir spausk, ką nuspalvinti.     |                                |           |
| Paletė                | Rožinė. / Ruda. / Juoda. / Balta. / Trintukas. | kitos 6 spalvos jau įgarsintos |           |

## Pagyrimai, „bandyk dar“, pabaiga

| Kur             | Dabar                                                     | Siūlau                                                 | Founderis |
| --------------- | --------------------------------------------------------- | ------------------------------------------------------ | --------- |
| Pagyrimas       | Šaunu! / Puiku! / Teisingai! / Taip! / Nuostabu! / Valio! | + „Labai gerai!“, „Tu tai moki!“                       |           |
| Bandyk dar      | Pabandyk dar kartą.                                       | (palikti)                                              |           |
| Bandyk dar      | Beveik! Pažiūrėk dar kartą.                               | (palikti)                                              |           |
| Bandyk dar      | Hmm, ne visai. Bandyk dar.                                | Oi, ne visai. Pabandyk dar. („Hmm“ TTS skamba keistai) |           |
| Sesijos pabaiga | Valio! Visos užduotėlės įveiktos!                         | Valio! Viską padarei!                                  |           |
| Sesijos pabaiga | Viskas padaryta! Puikus darbas!                           | (palikti)                                              |           |
| Sesijos pabaiga | Super! Dar vienas rinkinys įveiktas!                      | Super! Dar vienas žaidimas baigtas!                    |           |
| Temos ekranas   | Pasirink, ką nori spręsti.                                | Ką žaisim? Pasirink!                                   |           |
| 🔊 paaiškinimas | Paspausk, kad išgirstum dar kartą.                        | (palikti)                                              |           |
| Ilga sesija     | Laikas pailsėti. Iki kito karto!                          | (palikti)                                              |           |

## Balsas (tempas)

- Užduotys — Leonas, −15 % (patinka).
- Pagyrimai / „Valio!“ buvo per lėti — **didžioji priežastis buvo tyla failų gale (~1,2 s)**, jau nukirpta (`scripts/tts/trim.ts`).
  Jei vis tiek lėta — pagyrimams tempas 0 %.

## Po patvirtinimo

1. Pakeisti tekstus generatoriuose ir `engine/speech.ts`; gramatika (kilmininkas „prie trijų“ ir pan.) + testai `tests/lt.test.ts`.
2. `pnpm audio:gen --limit 10` → perklausyti → `pnpm audio:gen` (tik pasikeitusios frazės; tyla kerpama automatiškai).
