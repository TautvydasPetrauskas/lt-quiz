# Ką dar vaikas gali išmokti — idėjų bankas pagal amžių

**Data:** 2026-11-28 · **Prašė founderis:** „į idėjas įrašyk ir užduotis išmokti vaikams — ne tik spalvas, bet ir kūno dalis
ir ką dar? Pažiūrėk visam web pagal amžių, ką gali išmokti!“
**Būsena:** idėjos. Ką daryti ir kada — founderio sprendimas (`scope.md`: kiti dalykai, išskyrus raides, kol kas LATER).

## Iš kur

- **LT Priešmokyklinio ugdymo bendroji programa (2022, nuo 2022-09-01)** — 6 lygiavertės pasiekimų sritys:
  gamtamokslinis, kalbinis, matematinis, meninis, visuomeninis, sveikatos ir fizinis ugdymas.
  [emokykla.lt PDF](https://emokykla.lt/upload/EMOKYKLA/BP/2022-03-10/2022-04-22%20Prie%C5%A1mokyklinio%20ugdymo%20BP.pdf) ·
  [įsakymas e-seimas](https://e-seimas.lrs.lt/rs/legalact/TAD/45f3b02523e311edb36fa1cf41a91fd9/) ·
  [įgyvendinimo rekomendacijos](https://www.emokykla.lt/upload/files/2023/07/03/priesmokyklinio-ugdymo-bp-ir-galutines-2023-06-30.pdf)
- **Ikimokyklinio amžiaus vaikų ugdymosi pasiekimų aprašas (2024)** — 18 sričių, žingsniai iki 6 m.; priemonė „Pasiekimų žingsneliai 5–6“.
  [NŠA aprašas](https://www.nsa.smm.lt/projektai/wp-content/uploads/2024/02/Ikimokyklinio-amziaus-vaiku-ugdymosi-pasiekimu-aprasas.pdf) ·
  [Pasiekimų žingsneliai](https://www.nsa.smm.lt/projektai/wp-content/uploads/2024/11/Priemone-Pasiekimu-zingsneliai.pdf)
- **Užsienio „pasiruošimo mokyklai“ sąrašai** (5 m.): ~10 kūno dalių, jausmų pavadinimai (linksmas, liūdnas, piktas,
  išsigandęs), metų laikai ir oras, erdvės žodžiai, dienos rutina.
  [Snohomish County](https://www.snohomishcountywa.gov/DocumentCenter/View/13920/Kindergarten-Readiness-Guidelines) ·
  [Ohio](https://education.ohio.gov/Topics/Other-Resources/Getting-Involved-with-your-Child-s-Learning/Birth-to-Kindergarten/Kindergarten-Readiness-Checklists) ·
  [pre-K skills list](https://assets.lovetoknow.com/files/3975-pre-k-skills-list.pdf)

> Pastaba: tikslių LT aprašo žingsnių formuluočių 5–6 m. neperskaičiau (PDF), todėl amžiaus ribos žemiau — orientacinės.
> Prieš darant temą — pasitikrinti apraše ir **su dukra** (playtest).

## Mechanikos, kurias jau turim (pigu pakartoti)

| Mechanika                         | Kur jau yra                      | Tinka naujoms temoms                                 |
| --------------------------------- | -------------------------------- | ---------------------------------------------------- |
| **Paspausk tinkamą** (`choice`)   | „Kuris kitoks“, „Rask tokį patį“ | jausmai, priešingybės, profesijos, kas ką valgo      |
| **Pažymėk visus** (`multiSelect`) | „Rask visus trikampius“          | „Rask visus, kas tinka žiemai“                       |
| **Surūšiuok** (`sortToBins`)      | spalvos, formos, kategorijos     | metų laikai, sveika / nesveika, kur gyvena gyvūnas   |
| **Įtempk į vietą** (`dragToSlot`) | dėsningumai, sudoku              | eiliškumas (sėkla → augalas), dienos rutina          |
| **Paspausk plotą SVG paveiksle**  | spalvinimas (51 pav.)            | **kūno dalys** („paspausk nosį“), „rask 3 skirtumus“ |
| **Balsas + paveikslėlis**         | visur                            | kas taip sako (gyvūnų garsai — reikia garso efektų)  |

## Idėjos pagal sritis

Amžius: ● nuo 4–5 m. · ●● 5–6 m. · ●●● 6–7 m. (priešmokyklinė → 1 kl.)

### 🌿 Gamta ir pasaulis (gamtamokslinis)

| Tema                      | Amžius | Užduotis                                                                         | Mechanika            | Reikia                         |
| ------------------------- | ------ | -------------------------------------------------------------------------------- | -------------------- | ------------------------------ |
| **Kūno dalys**            | ●      | Didelis vaikas/meškiukas: „Paspausk nosį / ausį / kelį / alkūnę“                 | plotas SVG paveiksle | 1–2 SVG personažai, ~15 žodžių |
| Kūno dalys ir pojūčiai    | ●●     | „Kuo uostom? Kuo girdim?“ (nosis, ausys, akys, liežuvis, rankos)                 | choice               | —                              |
| **Gyvūnai ir jaunikliai** | ●      | karvė → veršelis, višta → viščiukas, kiaulė → paršelis                           | choice / poros       | ~10 porų sprite'ų              |
| Kur gyvena gyvūnas        | ●●     | miškas / ūkis / vanduo / karšti kraštai                                          | sortToBins           | gyvūnų sprite'ai               |
| Kas ką valgo              | ●●     | zuikis → morka, voverė → riešutas, šuo → kaulas                                  | choice               | —                              |
| Kas taip sako?            | ●      | balsas „mū“ → paspausk karvę                                                     | choice + garsas      | gyvūnų garsai (sfx)            |
| **Metų laikai ir orai**   | ●      | „Kas tinka žiemai?“ (pirštinės, rogės, sniego senis) · surūšiuok į 4 metų laikus | multiSelect / sort   | ~20 sprite'ų                   |
| Drabužiai pagal orą       | ●●     | lyja → skėtis, guminiai batai; karšta → kepurė nuo saulės                        | choice               | —                              |
| Kaip auga                 | ●●     | sėkla → daigas → augalas → žiedas; kiaušinis → vikšras → lėliukė → drugelis      | dragToSlot (eilė)    | iliustracijos                  |
| Daržovės ir vaisiai       | ●      | kur auga: medyje / žemėje / krūme                                                | sortToBins           | —                              |
| Plaukia ar skęsta?        | ●●●    | kamuolys / akmuo / lapas / raktas                                                | sortToBins           | —                              |
| Paros dalys               | ●●     | rytas / diena / vakaras / naktis (saulė, mėnulis, ką veikiam)                    | choice / eilė        | —                              |
| Savaitės dienos, mėnesiai | ●●●    | „Kokia diena po pirmadienio?“ (kaip skaičių kaimynai)                            | dragToSlot           | — (balsas)                     |

### 🗣️ Kalba (kalbinis) — dalis jau plane („Raidės“, `07-kas-toliau.md` 3)

| Tema              | Amžius | Užduotis                                                            | Mechanika      |
| ----------------- | ------ | ------------------------------------------------------------------- | -------------- |
| **Priešingybės**  | ●      | didelis ↔ mažas, karštas ↔ šaltas, pilnas ↔ tuščias, diena ↔ naktis | choice (poros) |
| Rimai             | ●●     | „Kas rimuojasi su _katė_?“ → _batė_? (rinkti LT poras atsargiai)    | choice         |
| Pirmas garsas     | ●●     | 🐟 žuvis → Ž (jau R2 plane)                                         | choice         |
| Apibendrinimas    | ●      | „Kaip vadinsim: obuolys, kriaušė, slyva?“ → vaisiai                 | choice         |
| Daug / vienas     | ●●     | vienas obuolys — daug obuolių (giminės, linksniai jau `lt.ts`)      | choice         |
| Pasakų eiliškumas | ●●●    | 3–4 paveikslėliai iš eilės (pvz. „Ropė“)                            | dragToSlot     |

### 🔢 Matematika (be to, kas jau yra)

| Tema                                       | Amžius | Užduotis                                                   | Mechanika        |
| ------------------------------------------ | ------ | ---------------------------------------------------------- | ---------------- |
| **Erdvė: virš / po / šalia / viduje / už** | ●      | „Kur katinas? Paspausk tą, kur katinas **po** stalu“       | choice           |
| **Kairė / dešinė**                         | ●●     | „Kuri ranka kairė?“ · „Kas į kairę nuo obuolio?“           | choice           |
| Ilgesnis / trumpesnis, sunkesnis           | ●      | du pieštukai, svarstyklės                                  | choice           |
| Simetrija                                  | ●●     | „Nupiešk kitą pusę“ (piešimo lenta su veidrodžiu)          | piešimas         |
| **Laikrodis**                              | ●●●    | pilnos valandos → pusvalandžiai                            | choice           |
| **Pinigai (eurai)**                        | ●●●    | monetos 1, 2, 5, 10, 20, 50 ct, 1 €, 2 €: „Kiek kainuoja?“ | choice / sudėtis |
| Matavimas „sprindžiais“                    | ●●     | kiek kaladėlių ilgio pieštukas                             | choice           |

### 🤝 Žmonės ir visuomenė (visuomeninis)

| Tema              | Amžius | Užduotis                                                                                          | Mechanika            |
| ----------------- | ------ | ------------------------------------------------------------------------------------------------- | -------------------- |
| **Jausmai**       | ●      | veidukai: „Kuris liūdnas? piktas? išsigandęs? linksmas?“ · „Kaip jis jaučiasi, kai sudužo ledai?“ | choice               |
| Profesijos        | ●●     | gydytojas ↔ stetoskopas, virėjas ↔ puodas, ugniagesys ↔ žarna                                     | choice               |
| Transportas       | ●      | kur važiuoja: žeme / vandeniu / oru                                                               | sortToBins           |
| **Saugus eismas** | ●●     | šviesoforas („Kada galima eiti?“), zebras, šalmas dviračiui                                       | choice               |
| Lietuva           | ●●     | vėliava (spalvink! geltona-žalia-raudona), gandras, Gedimino pilis                                | spalvinimas / choice |
| Šeima             | ●      | mama, tėtis, močiutė, senelis, brolis, sesė                                                       | choice               |
| Mandagumas        | ●●     | „Ką pasakai, kai gauni dovaną?“ → ačiū                                                            | choice               |

### 💪 Sveikata

| Tema               | Amžius | Užduotis                                                         | Mechanika  |
| ------------------ | ------ | ---------------------------------------------------------------- | ---------- |
| **Higiena (eilė)** | ●      | rankų plovimas: šlapink → muiluok → skalauk → šluostyk           | dragToSlot |
| Sveika / nesveika  | ●      | obuolys, morka ↔ saldainiai, traškučiai                          | sortToBins |
| Dienos rutina      | ●●     | atsikeliu → valau dantis → pusryčiai → darželis                  | dragToSlot |
| Mankšta            | ●      | „Pakartok: pašok 3 kartus!“ (judėjimo pertraukėlė tarp užduočių) | balsas     |

### 🎨 Menai (meninis)

| Tema                           | Amžius | Užduotis                                                    | Mechanika   |
| ------------------------------ | ------ | ----------------------------------------------------------- | ----------- |
| **Spalvų maišymas**            | ●      | geltona + mėlyna = ? (žalia) — paspausk, ir dažai susimaišo | choice      |
| Ritmas / muzika                | ●      | ksilofonas; „pakartok melodiją“ (2–4 natos)                 | nauja       |
| Spalvink pagal skaičių / raidę | ●●     | jau plane (`07-kas-toliau.md` 4)                            | spalvinimas |

### 🧠 Logika ir atmintis

| Tema                   | Amžius | Užduotis                                              | Mechanika        |
| ---------------------- | ------ | ----------------------------------------------------- | ---------------- |
| **Atminties kortelės** | ●      | 4 → 12 kortelių, rask poras                           | nauja (paprasta) |
| **Rask skirtumus**     | ●●     | du spalvinimo paveikslėliai, 3 plotai skiriasi spalva | plotas SVG       |
| Dėlionė                | ●      | paveikslėlis supjaustytas į 4 → 9 dalis               | dragToSlot       |
| Labirintas             | ●●     | jau plane (`letter-path`, skaičių versija)            | gridPath         |
| Šešėliai               | ●      | jau plane (`shadow-match`)                            | choice           |

## Mano siūlymas — nuo ko pradėti (kai founderis pasakys)

Pigiausi ir naudingiausi 5–6 m., naudoja tai, kas jau yra:

1. **Kūno dalys** — paspausk plotą ant SVG personažo (spalvinimo mechanika jau veikia).
2. **Jausmai** — 4–6 veidukai, choice.
3. **Erdvė: virš / po / šalia / kairė / dešinė** — choice; svarbu mokyklai.
4. **Priešingybės** — choice poromis.
5. **Metų laikai** — surūšiuok (sortToBins).
6. **Atminties kortelės** — nauja, bet labai paprasta mechanika; vaikai mėgsta.

Kiekvienai temai: LT žodžiai su visomis formomis (`lt-language.md`), frazės → `06-phrases.md` (garsai tik po patvirtinimo),
sprite'ai → `/new-sprite` (founderis generuoja per Codex) arba SVG kodu, kaip spalvinimo paveikslėliai.

**Galima nauja tema-kortelė:** „🌍 Pasaulis“ (kūno dalys, jausmai, metų laikai, gyvūnai) — kaip „Raidės“, atskiras etapas.
