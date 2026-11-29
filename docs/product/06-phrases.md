# Frazės: ką sako balsas — peržiūra prieš garsų generavimą

**Atnaujinta:** 2026-11-29 · **Būsena:** laukia founderio.
**Garsų negeneruojam, kol produktas nebus galutinis ir visi tekstai aiškūs** (founderis 2026-11-29). Iki tol tekstus galima keisti laisvai.

**Kaip atsakyti:** prie numerio — ✅ (tinka siūlymas), ❌ (palikti „Dabar“) arba savo variantas.
Pvz.: „1 ✅, 4 ❌, 9: _Kiek dar reikia iki keturių?_“. Užtenka parašyti pokalbyje — įrašysiu pats.

## Principai (pagal founderio pastabas)

- **„lygu“ žodžiu, ne brūkšniu.** TTS brūkšnį „–“ skaito kaip pauzę → girdisi „trys atimti du vienas“ (founderis 2026-11-28).
- **Skaičiai pačiame klausime** — vaikas girdi, ką skaičiuoja. Skaičiai visada žodžiais.
- Trumpai, šnekamai, kaip šalia sėdintis suaugęs. Be „užduotėlių“, „rinkinių“.
- `?` — klausimui, `!` — pagyrimui (TTS intonacija priklauso nuo ženklo).
- Aritmetika — **variantas D** (founderis 2026-11-29): „Iš aštuonių atimk tris. Kiek liks?“ + „Aštuoni minus trys lygu penki!“ — **kode padaryta.**

## ❓ Gramatika: „aštuoni atimti trys“ ar „tris“? (founderis 2026-11-29: „išsiaiškink, kaip taisyklingai“)

**Atsakymas: nė vienas nėra visai taisyklingas.** „Atimti“ ir „pridėti“ yra **veiksmažodžiai**. Kai veiksmažodis
vartojamas tikra reikšme, jis valdo galininką („**tris**“), o pirmasis skaičius tampa „iš aštuonių“ / „prie trijų“:

- ✅ „**Iš** aštuonių **atimk tris**.“ · „**Prie** trijų **pridėk penkis**.“ — taisyklinga (veiksmažodis + galininkas).
- ❌ „Aštuoni atimti trys.“ — veiksmažodis vartojamas kaip ženklo vardas. Šnekamojoje kalboje taip sako, bet
  sakinys gramatiškai „pakibęs“: „aštuoni“ vardininkas be tarinio, o po „atimti“ turėtų būti galininkas.
- ❌ „Aštuoni atimti tris.“ — dar blogiau: galininkas po veiksmažodžio teisingas, bet „aštuoni atimti“ — ne sakinys.
- ✅ **Lygybė skaitoma su ženklų vardais:** „Aštuoni **minus** trys **lygu** penki.“ · „Trys **plius** vienas **lygu** keturi.“
  „Plius“, „minus“ nekaitomi, skaičiai lieka vardininku. Taip pateikia matematikos vadovėlių pavyzdžiai
  („penki minus du lygu trys“ arba „iš penkių atėmę du gauname tris“ — lt.wikibooks „Natūrinių skaičių atimtis“).

Šaltinis: lt.wikibooks pavyzdžiai + veiksmažodžio valdymo taisyklė. Oficialaus BP/VLKK teksto apie skaitymą
balsu nepavyko perskaityti (PDF) — jei founderis nori 100 %, galima paklausti VLKK konsultacijų banke.

**✅ Pasirinkta (founderis 2026-11-29): variantas D — kodas pakeistas (`arithmetic.ts`, testai `tests/lt.test.ts`).** klausime — veiksmažodis taisyklingai (vaikui natūralu, kaip liepimas),
paaiškinime — lygybė su „plius / minus … lygu“ (taip skaitys mokykloje):

| Kur                   | Buvo                                              | Dabar kode (D)                          |
| --------------------- | ------------------------------------------------- | --------------------------------------- |
| Sudėtis, □ atsakyme   | Trys pridėti penki. Kiek bus iš viso?             | **Prie trijų pridėk penkis. Kiek bus?** |
| Sudėtis — po teisingo | Trys pridėti penki – aštuoni.                     | **Trys plius penki lygu aštuoni!**      |
| Atimtis, □ atsakyme   | Aštuoni atimti trys. Kiek liks?                   | **Iš aštuonių atimk tris. Kiek liks?**  |
| Atimtis — po teisingo | Aštuoni atimti trys – penki.                      | **Aštuoni minus trys lygu penki!**      |
| Sudėtis, □ viduryje   | Kiek reikia pridėti prie trijų, kad būtų aštuoni? | (palikti — jau taisyklinga)             |
| Atimtis, □ viduryje   | Kiek reikia atimti iš aštuonių, kad liktų penki?  | (palikti — jau taisyklinga)             |

Alternatyva: visur tik „plius / minus“ („Trys plius penki. Kiek bus?“) — trumpiau, bet 5-mečiui „minus“ mažiau aiškus
nei „atimk“. Galininkui (tris, keturis, penkias…) kodas jau yra (`countAcc`, `numberToWordsAcc`).

Skaičius „garsų“ — kiek atskirų failų šablonas sugeneruoja (visi skaičiai × daiktai).

## Užduotys

| #   | Kur                                    | Dabar (kode)                                                                | Siūlau                                                               | Garsų | Founderis |
| --- | -------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------- | ----- | --------- |
| 1   | Sudėtis, □ atsakyme                    | Prie trijų pridėk penkis. Kiek bus?                                         | ✅ D                                                                 | ~200  | ✅        |
| 2   | Sudėtis, □ viduryje (L4–5)             | Kiek reikia pridėti prie trijų, kad būtų aštuoni?                           | (palikti)                                                            | ~200  |           |
| 3   | Sudėtis / „kiek trūksta“ — po teisingo | Trys plius penki lygu aštuoni!                                              | ✅ D                                                                 | ~230  | ✅        |
| 4   | Atimtis, □ atsakyme                    | Iš aštuonių atimk tris. Kiek liks?                                          | ✅ D                                                                 | ~200  | ✅        |
| 5   | Atimtis, □ viduryje (L4–5)             | Kiek reikia atimti iš aštuonių, kad liktų penki?                            | (palikti)                                                            | ~200  |           |
| 6   | Atimtis — po teisingo                  | Aštuoni minus trys lygu penki!                                              | ✅ D                                                                 | ~230  | ✅        |
| 7   | Kiek trūksta (1 + □ = 4)               | Kiek trūksta iki keturių?                                                   | **Kiek dar reikia, kad būtų keturi?**                                | 10    |           |
| 8   | Skaičiavimas                           | Kiek obuolių?                                                               | (palikti)                                                            | 16    |           |
| 9   | Skaičiavimas — po teisingo             | Penki obuoliai!                                                             | (palikti)                                                            | ~350  |           |
| 10  | Skaičių pažinimas                      | Rask skaičių trys.                                                          | (palikti — founderio sprendimas)                                     | 21    |           |
| 11  | Kur daugiau (grupės)                   | Kur daugiau? / Kur mažiau?                                                  | (palikti)                                                            | 2     |           |
| 12  | Kuris skaičius didesnis (2 skaičiai)   | Kuris skaičius didesnis? / mažesnis?                                        | (palikti)                                                            | 2     |           |
| 13  | … (3–4 skaičiai)                       | Kuris skaičius didžiausias? / mažiausias?                                   | (palikti)                                                            | 2     |           |
| 14  | Kurio trūksta (skaičių eilė)           | Kurio skaičiaus trūksta?                                                    | (palikti)                                                            | 1     |           |
| 15  | Kas eina po                            | Koks skaičius eina po penkių?                                               | (palikti) — matematikoje įprasta „po“                                | 20    |           |
| 16  | Kas eina prieš                         | Koks skaičius eina prieš penkis?                                            | (palikti)                                                            | 20    |           |
| 17  | Mini sudoku                            | Čia turi būti skaičiai nuo vieno iki keturių. Kurio trūksta?                | **Skaičiai nuo vieno iki keturių. Kurio trūksta?**                   | 4     |           |
| 18  | Dėsningumai                            | Kas bus toliau?                                                             | (palikti)                                                            | 1     |           |
| 19  | Dėsningumai, tuščia viduryje           | Ko trūksta?                                                                 | **Ko čia trūksta?**                                                  | 1     |           |
| 20  | Rask figūras                           | Rask visus trikampius. / Rask visas žvaigždes.                              | (palikti)                                                            | 6     |           |
| 21  | Rask figūras (dvi savybės, L4–5)       | Rask visus raudonus trikampius. / Rask visas mėlynas širdeles.              | (palikti)                                                            | 36    |           |
| 22  | Rūšiuok pagal spalvą                   | Sudėk į krepšelius pagal spalvą.                                            | (palikti)                                                            | 1     |           |
| 23  | Rūšiuok pagal formą                    | Sudėk į krepšelius pagal formą.                                             | (palikti)                                                            | 1     |           |
| 24  | Rūšiuok pagal kategoriją               | Kas kur tinka? Sudėk į krepšelius.                                          | **Sudėk, kas kur tinka.**                                            | 1     |           |
| 25  | Krepšelių pavadinimai (spalvos)        | Raudona. / Mėlyna. / … (6)                                                  | (palikti)                                                            | 6     |           |
| 26  | Krepšelių pavadinimai (formos)         | Skritulys. / Kvadratas. / Trikampis. / Stačiakampis. / Žvaigždė. / Širdelė. | (palikti)                                                            | 6     |           |
| 27  | Krepšelių pavadinimai (kategorijos)    | Vaisiai. / Gyvūnai. / Žaislai. / Gamta.                                     | „Gamta“ 5-mečiui abstraktu (grybas, lapas, gėlytė) → **Augalai.** ❓ | 4     |           |
| 28  | Rask tokį patį                         | Rask tokį patį paveikslėlį.                                                 | (palikti)                                                            | 1     |           |
| 29  | Kuris kitoks                           | Kuris paveikslėlis kitoks?                                                  | **Kuris čia kitoks?**                                                | 1     |           |
| 30  | Kuris netinka (kategorija)             | Kuris paveikslėlis netinka prie kitų?                                       | **Kuris čia netinka?**                                               | 1     |           |

## 🆕 Naujos užduotys (2026-11-29) — tekstai kode, garso nėra

| #   | Kur                           | Frazė                                                                                      | Garsų | Founderis |
| --- | ----------------------------- | ------------------------------------------------------------------------------------------ | ----- | --------- |
| 48  | Paspausk N (L1–5)             | Paspausk vieną obuolį. / dvi kriaušes. / keturis šunis. / devynias antis.                  | 144   |           |
| 49  | Paspausk N — po teisingo      | Keturi obuoliai! (tos pačios kaip skaičiavime)                                             | —     |           |
| 50  | Kelintas eilėje               | Kas eilėje pirmas? … penktas? / paskutinis? / priešpaskutinis?                             | 7     |           |
| 51  | Kelintas eilėje — po teisingo | Trečia – kriaušė! / Ketvirtas – katinas! (kelintinis derinamas su daiktu)                  | 112   |           |
| 52  | Kuris didžiausias             | Kuris obuolys didesnis? / mažesnis? / didžiausias? / mažiausias? · Kuri kriaušė didesnė? … | 64    |           |
| 53  | Kieno šešėlis                 | Kieno čia šešėlis?                                                                         | 1     |           |
| 54  | Kieno šešėlis — po teisingo   | Obuolys! / Kriaušė! …                                                                      | 16    |           |

„Kas eilėje trečias?“ — „kas“ + vyr. g., nes eilėje maišosi giminės (obuolys, kriaušė). Jei skamba keistai —
alternatyva „Kuris eilėje trečias?“.

## Pagyrimai, „bandyk dar“, pabaiga, meniu

| #   | Kur                                     | Dabar                                                                        | Siūlau                                                     | Founderis |
| --- | --------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------- | --------- |
| 31  | Pagyrimas (atsitiktinis)                | Šaunu! / Puiku! / Teisingai! / Taip! / Nuostabu! / Valio!                    | + **Labai gerai!**, **Tu tai moki!**                       |           |
| 32  | Bandyk dar                              | Pabandyk dar kartą.                                                          | (palikti)                                                  |           |
| 33  | Bandyk dar                              | Beveik! Pažiūrėk dar kartą.                                                  | (palikti)                                                  |           |
| 34  | Bandyk dar                              | Hmm, ne visai. Bandyk dar.                                                   | **Oi, ne visai. Pabandyk dar.** („Hmm“ TTS skamba keistai) |           |
| 35  | Sesijos pabaiga                         | Valio! Visos užduotėlės įveiktos!                                            | **Valio! Viską padarei!**                                  |           |
| 36  | Sesijos pabaiga                         | Viskas padaryta! Puikus darbas!                                              | (palikti)                                                  |           |
| 37  | Sesijos pabaiga                         | Super! Dar vienas rinkinys įveiktas!                                         | **Super! Dar vienas žaidimas baigtas!**                    |           |
| 38  | Ilga sesija                             | Laikas pailsėti. Iki kito karto!                                             | (palikti)                                                  |           |
| 39  | Temų ekranas                            | Pasirink, ką nori spręsti.                                                   | **Ką žaisim? Pasirink!**                                   |           |
| 40  | Temos pavadinimas (prieš pirmą užduotį) | Skaičiai. / Sudėtis ir atimtis. / Formos ir dėsningumai. / Visko po truputį. | (palikti)                                                  |           |
| 41  | 🔊 paaiškinimas                         | Paspausk, kad išgirstum dar kartą.                                           | (palikti)                                                  |           |

## Piešimas

| #   | Kur                   | Dabar                                                   | Siūlau                           | Founderis |
| --- | --------------------- | ------------------------------------------------------- | -------------------------------- | --------- |
| 42  | „Piešti“ pasirinkimas | Ką piešim?                                              | (palikti)                        |           |
| 43  | Piešimo lenta         | Piešk pirštu!                                           | (palikti)                        |           |
| 44  | Spalvinimas           | Pasirink spalvą ir spausk, ką nuspalvinti.              | **Pasirink spalvą ir spalvink!** |           |
| 45  | Paletė (naujos)       | Rožinė. / Ruda. / Juoda. / Balta.                       | (palikti)                        |           |
| 46  | Įrankiai              | Trintukas. / Vaivorykštė. / Lipdukai. / Daugiau spalvų. | (palikti)                        |           |
| 47  | Viską nuspalvinus     | Valio!                                                  | (palikti)                        |           |

## Balsas

- Užduotys — Azure `lt-LT-LeonasNeural`, tempas −15 % (patinka).
- Pagyrimai buvo per lėti — didžioji priežastis buvo ~1,2 s tylos failų gale, jau nukerpama (`scripts/tts/trim.ts`).
  Jei vis tiek lėta — pagyrimams tempas 0 %.

## Po patvirtinimo (darau aš)

1. Pakeisti tekstus kode (generatoriai, `engine/speech.ts`, `content/drawing.ts`) + gramatikos testai (`tests/lt.test.ts`).
2. **Tik kai produktas galutinis:** `pnpm audio:gen --limit 10` → founderis perklauso 10 frazių (ypač su „lygu“).
3. `pnpm audio:gen` — visi trūkstami (~1150 frazių, ~50 tūkst. simbolių; Azure — keli centai).
4. Patikrinti `pnpm audio:list` — 0 trūkstamų.
