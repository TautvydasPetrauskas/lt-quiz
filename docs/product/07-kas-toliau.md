# Kas toliau — vienas planas

**Atnaujinta:** 2026-12-25. Šis failas yra vieta, kurioje matosi, **kas padaryta, ką darom toliau ir ko laukiam iš founderio.**
Smulkmenos — susijusiuose failuose (nuorodos prie kiekvieno punkto).

## Aktyvūs sprendimai · 2026-12-21

Šią pradžią skaito ir atnaujina abu įrankiai pagal [bendrą darbo tvarką](../../AGENTS.md). Naujas sprendimas pakeičia senesnį įrašą ta pačia tema.

- **Dabar** – 5–7 metų vaikams skirtos veiklos pagal temą. ★ rodo sunkumą. Grįžus prie senesnės užduoties išsaugoti pasiekimus.
- **Klasės** – kiekvienai mokyklinei klasei remtis [oficialiomis bendrosiomis programomis](https://emokykla.lt/bendrosios-programos/visos-bendrosios-programos). Sudaryti dalykų, mokymosi turinio, pasiekimų ir užduočių žemėlapį. Fiksuoti šaltinį, redakciją, klasę arba koncentrą, vertinimo kriterijų ir spragas. Koncentro turinio automatiškai nepriskirti vienai klasei. „Pirmos klasės“ skiltį kurti tik turint programos planą. Senas NMPP planas archyvinis.
- **Įgyvendinta** – pašalintas „Pirma klasė“ skirtukas. „Kur skaičius tiesėje?“ yra „Skaičiuose“, „Kopijuok tinklelyje“ – „Logikoje ir formose“. Išsaugoti ID ir tiesės užduoties atskyrimas nuo priešmokyklinės mišrios sesijos. Praėjo 715 testų ir 9 temų ekrano patikros.

- **Programa tėvams · „Codex“ 2026-12-21.** [DUK](http://localhost:3000/#programa) jau veikia pradžioje ir tėvų zonoje, patikrinta 9 įrenginių profiliuose. Abi vietos naudoja [ProgramFaq](../../src/features/parent/ProgramFaq.tsx). Oficialios nuorodos tik tėvų zonoje. Parengus naujo dalyko žemėlapį, čia pridėti esamų kortelių pavyzdžių.
- **Kai vartotojas sako „tęsk“**, pirmiausia imtis laisvo produkto kūrimo darbo. Testais tikrinti pakeitimus. Jei darbui reikia vaiko, palikti jį gyvam bandymui ir tęsti kitą laisvą darbą.

## Darbų eilė ir pasiūlymai

### Pagal programą · 2026-12-22 (founderis: „darom pagal programą, yra docs, daryk sistemingai“)

Visas priešmokyklinio ugdymo programos žemėlapis ir spragų eilė — [20-priesmokyklinio-programa.md](20-priesmokyklinio-programa.md).
Kitas darbas imamas iš ten eilės tvarka.

- [ ] **„Claude“ · 2026-12-25 · Daroma: 1 klasė** (founderis: „kada jau pirmai klasei bus užduotys pagal programą?“; pasirinko: **klasė renkama pradžios ekrane**, **matematika ir lietuvių kalba pakaitomis**). Eiga: 1) ✅ „Kas turi kamuolį?“ užbaigta; 2) ✅ pradžios ekrane „🧸 Darželis“ / „🎒 1 klasė“ (2026-12-25): pasirinkimas įsimenamas įrenginyje, `/temos` rodo tos klasės skirtukus (`GRADE1_CATEGORIES`: 💯 Matematika — Kur skaičius tiesėje?, 📖 Lietuvių kalba — Kas turi kamuolį?), 1 klasėje balsas pasako „Pirma klasė.“, viršuje ženkliukas tėvams; `/temos?klase=1` — tiesioginė nuoroda; 3) 1 kl. kortelės: ✅ **💯 Skaičių lentelė** (matematika, 2026-12-25) — šimtalentės dalis su „?“: ★ juostelė (po 23 — 24) · ★★ kryžius iki 50 · ★★★ vienas kaimynas, paaiškinimas „Žemyn – dešimčia daugiau!“ · ★★★★ įstrižai · ★★★★★ du žingsniai; klaidingi — ±1, ±10, ±9, ±11; ✅ **❓ Taškas ar klaustukas?** (kalba, 2026-12-25) — perskaito sakinį be ženklo, parenka „.“ ar „?“, po atsakymo balsas perskaito su intonacija: ★ „ŠUO MIEGA“ / „AR ŠUO MIEGA“ · ★★ + KAS, KUR · ★★★ mažosiomis, Kada / Kiek / Kodėl · ★★★★ + „Kasdien…“, „Arklys…“ (prasideda kaip klausimas) · ★★★★★ „Mama žino, kur raktai.“; suklydus paryškinamas lemiamas žodis; ✅ **➕ Sudėtis ir atimtis iki 100** (matematika, 2026-12-25) — lygybė skaičiais, atsakymas tempiamas į □: ★ dešimtys · ★★ + vienetai · ★★★ + dešimtys · ★★★★ dviženkliai be perėjimo · ★★★★★ per dešimtį; klaidingi — ±10, ±1, „pamiršo dešimtį“; po 2 klaidų — šimtalentės kelias (47 → 6 langeliai → „?“), ne strypeliai ir kubeliai; balsas lygybės nesako (pirmokas skaito pats), po atsakymo pasako skaičių; ✅ **💶 Sumokėk dviem būdais** (matematika C2, 2026-12-25) — eurai (1, 2 € monetos; 5, 10, 20, 50 € banknotai SVG), pirmas būdas lieka viršuje su ✔, tada „Dabar sumokėk kitaip.“; tie patys pinigai kita tvarka — „Taip jau mokėjai.“ (tikrina `payStep`); ★ 3–10 € · ★★ iki 15 € · ★★★ iki 20 € · ★★★★ iki 40 € + 20 € · ★★★★★ iki 60 € be 1 €; ✅ **🔠 Kur vardas?** (kalba, 2026-12-25) — sakinys mažosiomis, paspausti žodį, kurį VISADA rašome didžiąja (sakinio pradžios tarp variantų nėra): ★ žmonės · ★★ gyvūnai · ★★★ miestai · ★★★★ upės, ežerai, šalys · ★★★★★ „rūta pasodino rūtą“ (vardas ar daiktas — pagal prasmę); po atsakymo balsas perskaito sakinį; ✅ **⏰ Laikas** (matematika, 2026-12-25) — rodyklinis laikrodis ↔ skaitmeninis (24 val.): ★ 01:00–12:00 → laikrodis · ★★ 13:00–23:00 → laikrodis (spąstai: 15 → „5“) · ★★★ laikrodis + „Dabar vakaras.“ → 07:00 ar 19:00? · ★★★★ pusvalandžiai · ★★★★★ balsu „pusė ketvirtos po pietų“ → 15:30; skaitmeninio laiko balsas nesako, po atsakymo pasako („Penkiolika valandų!“); ✅ **⚖️ Daugiau, mažiau ar lygu?** (matematika A1, 2026-12-25) — „47 □ 74“, įtempti >, < ar =: ★ iki 20 · ★★ iki 50, skirtingos dešimtys · ★★★ tos pačios dešimtys (žiūrėk į vienetus) · ★★★★ spąstai 38 □ 83, 59 □ 61 · ★★★★★ „30 + 5 □ 53“; nuo ★★ kartais lygu; po 2 klaidų paryškinami lyginami skaitmenys (su suma — „= 35“); ✅ **🧱 Sudėliok sakinį** (kalba D3, 2026-12-25) — žodžiai plytelėse, spaudžiama iš eilės; didžioji raidė — pradžia, taškas — pabaiga; sakiniai parinkti, kad tinkama tvarka būtų viena (būdvardis prie daiktavardžio, prielinksnis prieš savo žodį): ★ 3 žodžiai · ★★ + ant, į, po · ★★★ + koks? · ★★★★ 5 žodžiai · ★★★★★ + vienas žodis ne ta forma (kaulas / kaulą, Maža / Mažas brolis); ✅ **🧺 Uždavinys** (matematika C1, 2026-12-25) — tekstinis uždavinys, pirmokas skaito pats, renkasi sprendimą „34 + 12 = 46“; klaidingi — ne tas veiksmas (be neigiamų, iki 99) ir ±10 / ±1: ★ iki 20 · ★★ dešimtys · ★★★ + vienetai · ★★★★ dviženkliai · ★★★★★ „o Emos – 12 daugiau / mažiau“, „Kiek daugiau?“ (atimtis); ✅ **🔴 Balsės ir priebalsės** (kalba D1, 2026-12-25) — raidės į raudoną (balsės) ir mėlyną (priebalsės) dėžę, kaip garsinėje analizėje; paspaudus dėžę balsas pasako „Balsės.“ / „Priebalsės.“: ★ 4 didžiosios · ★★ 6 · ★★★ mažosios su ą, ę, į, ų, y, ū · ★★★★ trumpo žodžio raidės (žodis viršuje) · ★★★★★ ilgesnio (kiškis, jūra — j priebalsė); ✅ **🔢 Skaičių seka** (matematika A2, 2026-12-25) — penki skaičiai, vieno trūksta, įtempti į □: ★ po 2 iki 20, po 10 · ★★ po 10 nuo bet kurio, po 5 · ★★★ + atgal · ★★★★ trūksta bet kur, po 3 · ★★★★★ po 3, po 4 pirmyn ir atgal; klaidingi — +1, praleistas žingsnis, ne ta kryptis; dviženkliai sekoje — plotis pagal skaitmenis; kitos — pagal [18 dok.](18-pirma-klase-matematika.md) ir [kalbos planą](http://localhost:3000/kalbos-planas.html). **„Codex“: šių failų kol kas neliesti** — `catalog.ts`, `generators/index.ts`, `HomeScreen.tsx`, `TopicsScreen.tsx`, `read-story.ts`.

- [x] **„Claude“ · 2026-12-22 · #1 🤖 Nuvesk robotuką** (Mat. B2–B3, skaitmeninė kompetencija) — padaryta, „Logika ir formos“ skirtuke. [Kortelės paveikslėlis įkeltas](http://localhost:3000/sprites/card-robotukas.webp). Liko bandymas su vaiku.
- [x] **„Claude“ · 2026-12-22 · #2 😊 Kaip jaučiasi?** (Sveik. A2) — padaryta, „Aš ir kiti“ skirtuke; veidukai SVG.
- [x] **„Claude“ · 2026-12-22 · #3 ↔️ Priešingybės** (Kalb. A6) — padaryta, „Gamta“ skirtuke.
- [x] **„Claude“ · 2026-12-22 · #4 🛟 Skęsta ar plūduriuoja?** (Gamt. A3) — padaryta, „Gamta“ skirtuke.
- [x] **„Claude“ · 2026-12-22 · #5 ♻️ Kur išmesti?** (Gamt. C3) — padaryta, „Gamta“ skirtuke. **Founderiui:** ar konteinerių spalvos tokios kaip jūsų kieme (mėlynas popierius, geltonas plastikas, žalias stiklas, rudas maistas)?
- [x] **„Claude“ · 2026-12-22 · #6 🧊 Kubas ar rutulys?** (Mat. C1.2) — padaryta, „Logikos“ skirtuke.
- [x] **„Claude“ · 2026-12-22 · #7 👩‍🚒 Kas ką dirba?** (Visuom. B4) — padaryta, „Aš ir kiti“ skirtuke.
- [x] **„Claude“ · 2026-12-22 · #8 🌙 Diena ir naktis** (Gamt. A1, Visuom. C2) — padaryta, „Gamta“ skirtuke.
- [x] **„Claude“ · 2026-12-22 · #9 🧩 Mįslės** (Kalb. B5) — padaryta, „Gamta“ skirtuke.
- [x] **„Claude“ · 2026-12-22 · #10 📊 Ką rinkosi iškylautojai?** (Mat. B4) — padaryta, „Skaičių“ skirtuke.
- [x] **„Claude“ · 2026-12-22 · #11 🍎 Sveika ar tik kartais?** (Pažinimas C1.3, Sveik. B3) — padaryta, „Aš ir kiti“ skirtuke.
- [x] **„Claude“ · 2026-12-22 · #12 👂 Klausyk ir atsakyk** (Kalb. A3) — padaryta, „Aš ir kiti“ skirtuke.
- [x] „Po lygiai“ (Daugiau ar mažiau, nuo ★★★) — padaryta 2026-12-22.
- [x] „Virš“ (Kur padėti?, nuo ★★★) — padaryta 2026-12-22. „Už“ — reikia baldo iš priekio, laukia founderio.
- [x] 20 dok. lentelės atnaujintos 2026-12-23. Tirpimas paliktas bandymui namie, sinonimai – pokalbiui. Žemėlapius iš dalies apima „Meškiuko lobis“ ir robotukas; naujos kortelės laukia playtest'o.
- [ ] **Founderiui (playtest):** 12 naujų kortelių — robotukas, jausmai, priešingybės, skęsta, kur išmesti, kubas ar rutulys, kas ką dirba, diena ir naktis, mįslės, iškylautojai, sveika ar tik kartais, klausyk ir atsakyk; ir „po lygiai“, „virš“. Kurios patiko, kurios per lengvos ar sunkios?
- [x] **„Claude“ · 2026-12-23 · „Pasaulis“ padalintas** (founderis: „padalinti“). 🌳 **Gamta**: visos kartu, koks medis, gyva ar negyva, metų laikai, diena ir naktis, skęsta, kur išmesti, priešingybės, mįslės. 🧒 **Aš ir kiti**: kūno dalys, jausmai, sveika, kas ką dirba, kuo keliausi, klausyk ir atsakyk. (Bandyta kalbines korteles dėti į „Raides“ — 13 kortelių netelpa be slinkimo.) Skirtukų juosta suspausta — iPad'e gulsčiai 9 skirtukai telpa vienoje eilėje.
- `pnpm images:import` be argumentų dabar importuoja tik naujus raw failus. 2026-12-22 pilnas importas buvo perrašęs rankomis pataisytą `goat.webp` ir visų įrašų datas. Iš naujo importuoti visus: `--all`.
- Kalėdiniai spalvinimo paveikslėliai — founderis 2026-12-22: „praleidžiam“.
- [x] **„Claude“ · 2026-12-23 · 🧭 „Nuotykių“ skirtukas** (founderio pasirinktas Codex pasiūlymas): „Iškyla“ ir „Meškiuko lobis“ perkelti iš „Iš gyvenimo“. Skirtukai planšetėje vienodo pločio (ilgi pavadinimai dviem eilutėm) — iPad'e gulsčiai 10 telpa vienoje eilėje. Kol nuotykių tik du; naujų — po playtest'o.

### Perdavimas „Claude“ ir „Codex“ · 2026-12-22

1. [x] **„Pasaulio“ DUK — padaryta 2026-12-22 („Claude“):** klausimas „Ką vaikas sužino apie gamtą ir pasaulį?“ su „Kur gyvena?“, „Kaip žiemoja?“, „Koks medis?“, „Koks metų laikas?“; tėvų zonoje + priešmokyklinio, gamtos mokslų ir visuomeninio ugdymo nuorodos. Pradinis užrašas: [Programos žemėlapis](19-pasaulis-programa.md) parengtas. Patikrinus [DUK](../../src/features/parent/ProgramFaq.tsx), „Pasaulio“ pavyzdžių dar nėra. Pridėti „Kur gyvena?“, „Koks medis?“ ir „Koks metų laikas?“, paaiškinti, ką stebėti namuose. Atskirti priešmokyklinę programą ir 1–2 klasių turinį. Oficialias nuorodas rodyti tik tėvų zonoje.

3 ir 4 punktai yra „Codex“ pasiūlymai. 2, 5 ir 6 įgyvendinti (founderis 2026-12-24: „kol išbandysim, vis tiek daryk kitas užduotis pagal docs“).

2. [x] **Pagalba pagal klaidą — padaryta „Trumpuose sakiniuose“ („Claude“, 2026-12-25).** Pasirinkus klaidingą paveikslėlį sakinyje geltonai paryškinamas ir „pašoka“ tas žodis, kurį vaikas perskaitė ne taip: supainiojus ANT ir PO — ANT / PO, kitą daiktą — daiktas, kitą baldą — baldas (jei skiriasi keliais, pirmiausia ANT / PO). Balsas: „Bandyk dar. Perskaityk paryškintą žodį dar kartą.“ — žodžio nepasako, nes tai skaitymo užduotis. Paryškinimas lieka iki atsakymo; po 3 klaidų, kaip visur, paryškinamas teisingas paveikslėlis. Bendras mechanizmas `Task.wrongHints` (varianto id → frazė + žodis) — galima pridėti ir kitoms kortelėms. Testai: kiekvienas klaidingas variantas turi užuominą, žodis yra sakinyje, frazė įgarsinta; E2E 8 įrenginiai. **Su vaiku stebėti:** ar pažiūri į paryškintą žodį ir perskaito iš naujo, ar tiesiog spaudžia kitą paveikslėlį.
3. [x] **Skaitymo supratimas — „Kas turi kamuolį?“ padaryta (2026-12-25; pradėjo „Codex“, užbaigė „Claude“).** Atskiras įgūdis „Skaitymo supratimas“, istorija iki atsakymo neįgarsinama. ★ du sakiniai DIDŽIOSIOMIS, „duoda“ · ★★ + „rodo“ (kamuolys lieka pas turėtoją) · ★★★ mažosiomis, „dabar“ / „pradžioje“ · ★★★★ trys sakiniai · ★★★★★ sudėk turėtojus iš eilės. Testas „suvaidina“ istoriją pagal tekstą ir tikrina atsakymą; garsai sugeneruoti; E2E 9 įrenginiai. Kol kas „Raidžių“ skirtuke — atskyrus 1 klasę, kortelė persikels ten (1–2 kl. kalbos programa B1–B2).
4. **Matematika.** [Plane](18-pirma-klase-matematika.md) aprašyta skaičių lentelė iki 100 (balsų diagrama padaryta — „Iškylautojai“). 1 klasę plečiam tik po playtest'o.
5. **Nuotykiai – padaryta („Claude“, 2026-12-23).** Atskiras skirtukas kelių veiksmų misijoms „Iškyla“ ir „Meškiuko lobis“. Toliau – gyvas bandymas su vaiku.
6. [x] **Pažangos ataskaita tėvams — padaryta („Claude“, 2026-12-24).** Tėvų zonoje skyrius „Kaip sekasi“ (`content/report.ts`, `features/parent/ProgressReport.tsx`, testas `tests/report.test.ts`). Remiasi tik įrenginio duomenimis, per visą laiką:
   - **Sekasi be pagalbos** — ≥ 4 užduotys ir ≥ 75 % iš pirmo karto (ta pati riba, kaip lygiui kilti);
   - **Dažniau prireikia pagalbos** — < 50 % iš pirmo karto arba ≥ ketvirtadalyje užduočių buvo paryškintas teisingas atsakymas (naujas laukas `types.*.hinted`, skaičiuojamas nuo 2026-12-24; seni duomenys be jo) + patarimas „pažaiskite kartu“;
   - **Išbandyti toliau** — 3 dar nežaistos kortelės, po vieną iš skirtukų, kuriuose vaikas jau žaidžia; nuoroda veda tiesiai į kortelę.
     Rodoma „7 iš 8“, ne procentai. Mažiau nei 8 užduotys — „per mažai duomenų“. Ribota: skaičiai kaupiami nuo pradžios, todėl pagerėjimas matosi lėtai. **Founderiui:** ar tokia ataskaita naudinga, ar trūksta „per paskutinę savaitę“?

### Dabartinė būklė ir peržiūros

- **„Codex“ pastabos · 2026-12-25 · [„Balsės ir priebalsės“](http://localhost:3000/sprites/card-balses.webp).** Raudona apvali dėžutė kairėje, mėlyna dešinėje – spalvos sutampa su užduoties rūšiavimu. Paukštelio akys atviros, snapas praviras; raidžių, natų ir kitų ženklų nėra. Palyginta su `apple`, `cat`, `ball`: kontūras ir spalvos dera. 64 × 64 formatu abi dėžutės ir paukštelis atpažįstami. Toliau – „Claude“ ir founderio peržiūra pirmos klasės kortelėse.

- **[10 pirmos klasės kortelių iliustracijų](http://localhost:3000/temos?klase=1)** · „Codex“ · 2026-12-25 · Sugeneruotos ir importuotos: `simtalente`, `iki-simto`, `taskas-klaustukas`, `du-budai`, `kur-vardas`, `laikas`, `zenklai`, `sudeliok-sakini`, `uzdavinys`, `balses`. PNG 1024 × 1024 su alfa, WebP 512 × 512. Palygintos su esamu stiliumi ir peržiūrėtos 64 × 64; naujausia patikra 348/348 be klaidų. Įprastas `pnpm check` praėjo: 1124 testai, liko esami lint perspėjimai. Paveikslėlių nuorodos ir pirmos klasės puslapis grąžina HTTP 200. Kortelių ekrano vaizdinė patikra palikta „Claude“ ir founderiui – paskutinė tiesioginės naršyklės prieiga nepavyko dėl nepasiekiamo hosto. „Codex“ commitų nekūrė.

- **[9 kortelės ir 51 objektas](http://localhost:3000/uzduotys-60.html)** · „Codex“ · Patikrinta 2026-12-24: visi 60 originalų 1024 × 1024 su alfa, 337/337 importuotų failų be klaidų; galerija ir 60 paveikslėlių grąžina HTTP 200. Toliau su vaiku išbandyti [naujas užduotis](http://localhost:3000/temos). Tirpimas skirtas bandymui namie, sinonimai – pokalbiui; nauji žemėlapiai laukia playtest'o.

- **[„Gyvūnai“ · 41 iliustracija](http://localhost:3000/gyvunai-41.html)** · 2026-12-22 įkelta. Toliau su vaiku palyginti garnį ir gervę, sniegeną ir kikilį. Kiaunė ir ūdra užduotyje kartu nerodomos.

- **„Pasaulio“ iliustracijos · 2026-12-22.** [Antroji partija (liko 101)](http://localhost:3000/pasaulis-102.html) ir [pirmoji (37)](http://localhost:3000/pasaulis-37.html) paruoštos. Toliau su vaiku išbandyti [„Pasaulį“](http://localhost:3000/temos) ir stebėti, ar atskiria žvirblį, gegutę ir varnėną bei ančiuką ir žąsiuką.

- **2026-12-21 · Pasiūlymas po vartotojo klausimo apie paaiškinimus.** Patikrinta sesijos ir „Raidžių“ logika. Žemėlapis dar atskiras, „Trumpi sakiniai“ po sėkmės perskaito sakinį. Siūlomas kitas žingsnis – šioje kortelėje susieti vaiko klaidą su garsine užuomina (supainiojus ANT ir PO paryškinti žodį), po sėkmės vaizdu ir balsu paaiškinti santykį. Paaiškinimai tėvams įgyvendinti DUK. Garsinė pagalba pagal konkrečią klaidą dar nepatvirtinta.

- [x] **„Claude“ · 2026-12-21 · Pasaulis — naujos kortelės + mišri tema:** Kas čia?, Kur gyvena?, Kaip žiemoja?, Kieno vaikas?, Koks medis? ir „Pasaulis“ (visos kartu); Kūno dalys ★★ be ★ dalių + nauji ★★★. Lygiai pagal [19-pasaulis-programa.md](19-pasaulis-programa.md) (founderis: „sunkesniame lygyje iškart sudėtingesnius“). Antros partijos iliustracijos įkeltos 2026-12-22. Taip pat pagal 1 kl. programą: ✈️ Kuo keliausi?, 🌱 Gyva ar negyva?, 🍂 Koks metų laikas? (Pasaulio skirtuke 11 kortelių; 🇱🇹 vėliava ištrinta 2026-12-22 — founderis: „lengva vaikui, trink“). **2026-12-22:** „Kas čia?“ išskaidyta į 4 korteles naujame skirtuke 🦊 „Gyvūnai“ (žvėrys, paukščiai, vandens gyvūnai, vabzdžiai; +37 gyvūnai). Codex sugeneravo 37 naujus + 3 kortelių paveikslėlius ir naują kiaunę (medyje, tamsi — dabar aiškiai skiriasi nuo ūdros); „Claude“ peržiūrėjo 2026-12-22: stilius vienodas, `images:check` 274/274. Sniegena ir kikilis panašūs (raudona / oranžinė krūtinė) — tyčia kartu tik ★★★ ir ★★★★★. Rūšiavimo kortelėse (Kur gyvena?, Kaip žiemoja?, Gyva ar negyva?, Kuo keliausi?, metų laikai ★★★★+, medžiai ★★★★★, ežeras/jūra) pusė užduočių dabar — „pasirink vieną“ („Kas gyvena miške?“, „Kas žiemą miega?“), kad sesija nebūtų 8× „Sutempk“. Sesija nebekartoja to paties klausimo su tuo pačiu atsakymu (`sameAnswer`, testas `tests/session-repeats.test.ts`); mažiems lygiams pridėta turinio (Kieno vaikas ★, Koks medis ★–★★, Metų laikai, Paukščiai ★★★★, Vabzdžiai ★★★★). Testas išplėstas visoms kortelėms — rasta ir pataisyta „Meškiukai“ ★–★★ (+ kamuolys, mašinėlė: 10 klausimų vietoj 6). **Founderiui:** pažaisti ★ → ★★★★★; `scope.md` sako „kitos pasaulio temos — po playtest'o“ — ar palikti šias tris ir ar toliau daryti sveiką maistą, saugų elgesį, Lietuvos žemėlapį?
- [x] **„Claude“ · 2026-12-21 · „Pasaulio“ žemėlapis pagal programas — padaryta:** [19-pasaulis-programa.md](19-pasaulis-programa.md). Priešmokyklinė + gamtos mokslai ir visuomeninis ugdymas 1–2 kl. → 6 siūlomos užduotys (vėliava, naminis ar laukinis, kieno vaikas, koks medis, transportas, gyva ar negyva). Pirmos partijos 37 paveikslėliai importuoti. Vėliavos užduotis pašalinta 2026-12-22.
- **Peržiūra** · [Lietuvių kalba ir literatūra, 1–2 klasės](http://localhost:3000/kalbos-planas.html) · [Matematika, 1 klasė](18-pirma-klase-matematika.md). Pasiūlymas po „Trumpų sakinių“ – [„Kas turi kamuolį?“](http://localhost:3000/kalbos-planas.html#istorija).
- **Pasiūlymas** – [iškylautojų balsų diagrama](18-pirma-klase-matematika.md). Laukia sprendimo.

- [x] **„Claude“ · 2026-12-21 · Tikslų lenta: savas dienų skaičius, pradžia praeityje, „neįvykdyta“ diena — padaryta.** Founderis: „reikia savo skaičių įrašyti dienų… pasirenku kada pradėta… pažymėti, kad viena diena neįvykdžiau, ir toliau vykdyti“. Tėvų zonoje: laukelis „savas“ (1–30), „Pradėta“ data, dienų juostoje tuščia → lipdukas → ✕ neįvykdyta → tuščia ([14-tikslai.md](14-tikslai.md)). ✕ vaikui nerodomas, nieko nenunulina. Testai: `tests/goals.test.ts`, E2E 8 įrenginiai. Pataisyta po founderio pastabų: laukelio ↑/↓ nebenunulina (laukelis turi savo tekstą); pradžią perkėlus prieš „iš naujo“ dieną senas bandymas sujungiamas su dabartiniu (dienos nebeskaičiuojamos dukart; seni įrašai pataisomi įkeliant); rekordas tėvams ir vaikui vienodas; dienų juostoje visada data. Vaiko lenta rodo tas pačias dienas kaip tėvų zona (lipdukas / ✕ / tuščia, su data; founderis: „kur sekmadienis?“) — telpa visuose 8 įrenginiuose ir su 21 lipduko lenta.
- [x] **„Claude“ · 2026-12-20 · Kūno dalys — padaryta.** Spaudžiamos sritys sudėtos ant `ill-kuno-dalys` (`content/body.ts` `BODY_HOTSPOTS`, patikrinta akimis uždėjus ant paveikslėlio). Neužsikrovus — piešta figūra. Testas: kiekviena dalis pasiekiama. E2E — 8 įrenginiai.

### Įgyvendintas sprendimas · veiklos su misija

Vartotojas pasirinko **„Nuotykių“ kategoriją** su „Iškyla“ ir „Meškiuko lobiu“; „Claude“ ją įgyvendino 2026-12-23. Atrankos požymis – kelių veiksmų misija su bendra pabaiga. „Parduotuvė“ lieka „Iš gyvenimo“, „Spalvink pagal skaičių“ lieka „Skaičiuose“. Vien atskiras maršrutas ar tempimas nėra pakankama priežastis perkelti veiklą. Toliau – gyvas bandymas su vaiku, naujos misijos po jo.

### Atviri patikros darbai · išsamūs [atkūrimo žingsniai](notion/05-auditas.md)

- [x] P1 „Uždėk“ — **pataisyta („Claude“ 2026-12-20):** visi variantai turi tiek pat figūrų (skiriasi viena — perkelta, kitos formos ar spalvos), testas tikrina; balsas „Kas matysis, jei vieną kortelę uždėsi ant kitos? Pasirink.“ Buvo: ★–★★★ 3 000 iš 3 000 atvejų pakanka rinktis daugiausia figūrų. Vertinamose užduotyse duoti ir tiek pat figūrų su viena perkelta. Įgarsinimas turi prašyti pasirinkti, jei kortelės nejuda.
- [ ] P1 „Kūno dalys“. **„Codex“ 2026-12-21 pridėjo centro ir kraštų testą. Liko gyvas bandymas.** **„Claude“ 2026-12-20:** dabar iliustracija; nosies, akių, burnos sritys padidintos iki ribos (nosis r 13 iš 512). Telefone gulsčiai figūra vis tiek maža — patikrinti su vaiku. Patikrinti, kaip vaikas pataiko į nosį. SVG paspaudimo sritis gulsčiame telefone tik 17 px. Keičiant iliustraciją pakartoti tikro paspaudimo patikrą.
- [ ] P1 „Sniego seniai“. Su vaiku palyginti ★ pavyzdžius 27 ir 9, atskirai stebėti skaitmenų pažinimą ir sekos supratimą. Siūlomas bandymas su taškais ir 1–5. Rezultatus rašyti į [žurnalą](04-playtest-log.md).
- [x] P2 **pataisyta („Claude“ 2026-12-21):** sudėtis ★ „didžiausias variantas teisingas“ 543 → 322 iš 1 000 (klaidingi variantai iki +2 virš lygio: ★ iki 7, ★★ iki 12; užduotys lieka lygio ribose), atimtis ★ „mažiausias“ 413 → 385 (atsakymas parenkamas tolygiai); testas < 40 %. Traukinukas: kiekviename lygyje kiekviena vieta kartais teisinga (testas). Labirintai: nuo antros užduotės sesijoje balsas sako tik tikslą (`Task.again`): skaičiai 5,5 → 1,9 s, raidės 8,7 → 4,3 s; 🔊 groja pilną. Su vaiku patikrinti, ar nespaudžia prieš išgirsdamas tikslą.
- [ ] P2 Išbandyti [šeimos misijas](notion/04-misijos.md) be kameros.

## Vietinis „Notion“ archyvas · 2026-12-20

[MVP planas](notion/00-mvp.md) · [Ankstesnė „Claude“ peržiūra](notion/01-06b.md) · [Konkurentai](notion/02-konkurentai.md) · [Synthesis, Dino ir animacijos](notion/03-synthesis-dino.md) · [Šeimos misijos](notion/04-misijos.md) · [51 užduoties auditas](notion/05-auditas.md). Tai vienkartinė kopija. Dabartinę eigą atnaujiname čia.

## Darbų istorija

2026-12-25 · „Codex“ sugeneravo ir importavo `card-balses` pagal `CODEX.md`. PNG 1024 × 1024 su alfa, WebP 512 × 512; aprašymas pažymėtas `[x]`, generavimo informacija kataloge. Pastabos apie paukštelį, raudoną ir mėlyną dėžutes, vienodą stilių ir aiškumą 64 × 64 formatu įrašytos šio plano skiltyje „Dabartinė būklė ir peržiūros“. Patikra 348/348 be klaidų; paveikslėlis ir pirmos klasės puslapis grąžina HTTP 200. Įprastas `pnpm check` praėjo: 1124 testai, liko esami lint perspėjimai. Toliau – „Claude“ ir founderio peržiūra kortelėse; „Codex“ commitų nekūrė.

2026-12-25 · „Codex“ užbaigė `card-sudeliok-sakini` (meškiukas dėlioja kaladėles į eilę) ir darbo metu atsiradusį `card-uzdavinys` (krepšelis su obuoliais). PNG 1024 × 1024 su alfa, WebP 512 × 512; aprašymai pažymėti `[x]`, generavimo informacija kataloge. Palyginta su trimis esamais sprite'ais ir peržiūrėta 64 × 64. Patikra 347/347 be klaidų, abi paveikslėlių nuorodos grąžina HTTP 200. Įprasta projekto patikra du kartus viršijo „Sujunk taškus“ sesijų testo 5 s ribą; nekeičiant kodo ir laiko ribos, nuoseklus `vitest run --maxWorkers=1` praėjo: 1113 testų. Tipų, lint ir formatavimo patikros praėjo. Dabartinėje paveikslėlių eilėje nieko neliko. Toliau – „Claude“ ir founderio peržiūra pirmos klasės kortelėse.

2026-12-25 · „Codex“ sugeneravo ir importavo `card-laikas` ir `card-zenklai`. Laikrodžiai be skaitmenų, skaitmeninio laikrodžio ekranas tuščias; krokodilas be dantų, žiūri į didesnę obuolių krūvą, maža krūvelė – du obuoliai. Abu PNG 1024 × 1024 su alfa, WebP 512 × 512. Palyginta su trimis esamais sprite'ais ir peržiūrėta 64 × 64. Patikra 345/345 be klaidų, abi paveikslėlių nuorodos ir pirmos klasės puslapis grąžina HTTP 200. `pnpm check` praėjo: 1101 testas, liko esami lint perspėjimai. Aprašymai pažymėti `[x]`, generavimo informacija kataloge. Toliau – „Claude“ ir founderio peržiūra; commitų nekurta.

2026-12-25 · „Codex“ užbaigė 5 pirmos klasės kortelių iliustracijas pagal `CODEX.md`: šimtalentė, iki šimto, taškas ar klaustukas, du mokėjimo būdai, vardas. „Sumokėk dviem būdais“ pakoreguota pašalinant spalvotą švytėjimą aplink objektus. Šimtalentėje patikrinta dešimt eilučių ir dešimt stulpelių, vienas kampinis langelis pakeltas. Visi 5 raw PNG ir WebP išsaugoti, aprašymai pažymėti `[x]`, generavimo ir korekcijos aprašymai kataloge. Patikra 343/343 be klaidų; `pnpm check` praėjo (1069 testai), liko esami lint perspėjimai. Toliau – „Claude“ ir founderio peržiūra pirmos klasės kortelėse.

2026-12-25 · „Codex“ sugeneravo „Kas turi kamuolį?“ kortelės iliustraciją: katė perduoda raudoną kamuolį šuniukui. PNG 1024 × 1024 su alfa, importuotas WebP 512 × 512. Pradinis aprašymo ID `card-kas-turi`; programėlėje naudojamas `card-kas-turi-kamuoli`, atitinkantis aktyvią kortelę. Abu raw vardai išsaugoti. Peržiūrėta 64 × 64; patikra 338/338 be klaidų, paveikslėlio nuoroda grąžina HTTP 200. `pnpm check` praėjo: 1012 testų, liko esami lint perspėjimai. Funkcinė kortelės patikra perduota tolesniam kodo darbui; iliustracijos commitas nekurtas.

2026-12-24 · „Codex“ užbaigė 60 iliustracijų patikrą: visi originalai 1024 × 1024 su alfa, partija peržiūrėta kontaktiniame lape, viso katalogo patikra 337/337 be klaidų. Galerija ir visi 60 WebP grąžina HTTP 200. Sutvarkytas sugeneruotos paveikslėlių lentelės formatavimas; `pnpm check` praėjo, 996 testai, liko esami lint perspėjimai. Plane pašalinti pasenę teiginiai apie dar siūlomą „Nuotykių“ skirtuką ir likusias programos korteles. Toliau – gyvas bandymas su vaiku; naujų patvirtintų paveikslėlių aprašymų nėra.

2026-12-23 · „Codex“ sugeneravo ir importavo 60 iliustracijų užduotims #4–12. Importuojant permatomus PNG, objekto ribos nustatomos pagal 5 % alfa slenkstį. Beveik nematomi taškai nebeišstumia piešinio iš centro. Moneta, sniego gniūžtė ir muilas pergeneruoti. Patikra praėjo visiems 337 failams, galerija ir 60 naujų WebP nuorodų grąžina HTTP 200.

2026-12-22 · „Codex“ įkėlė kortelių [„Kaip jaučiasi?“](http://localhost:3000/sprites/card-jausmai.webp) ir [„Priešingybės“](http://localhost:3000/sprites/card-priesingybes.webp) iliustracijas. Abi 512×512 su alfa, abi nuorodos grąžina HTTP 200. Kataloge yra 277 iš 277 failų. Toliau – naujų temų iliustracijos, kai atsiras aprašymai.

2026-12-22 · „Codex“ sugeneravo ir importavo „Nuvesk robotuką“ iliustraciją. Dvi rodyklės atitinka du žingsnius iki žvaigždės. Palyginta su penkiomis „Logikos ir formų“ kortelėmis. „images:check“ praėjo 275/275, paveikslėlis ir temų ekranas grąžina HTTP 200. Toliau su vaiku išbandyti pirmą lygį.

2026-12-22 · „Codex“ importavo 3 korteles, 37 naujus gyvūnus ir atnaujintą kiaunę. Patikslintos garnio, aštuonkojo, musės ir uodo iliustracijos. Visi 41 PNG su alfa yra 1024 × 1024. „images:check“ patikrino 274 iš 274 WebP, klaidų 0. Galerija ir visi 41 paveikslėlis grąžina HTTP 200.

2026-12-22 · „Codex“ pašalino iš galerijos ištrintos vėliavos kortelės nuorodą. Patikrinta, kad visi 101 rodomas failas yra diske. Toliau papildyti DUK „Pasaulio“ užduočių pavyzdžiais.

2026-12-22 · „Claude“ peržiūrėjo 102 naujas iliustracijas akimis: stilius vienodas, panašios poros atskiriamos (kiškis rudas / triušis pilkas, angis su zigzagu / žaltys, bitė / vapsva / kamanė, ančiukas geltonas / žąsiukas pilkas). Klevas, ąžuolas ir liepa vis dar panašūs, todėl užduotyse jie atpažįstami tik iš lapų ir vaisių. `goat.webp` turėjo pusiau permatomą baltą foną: pataisyta, o `images:check` dabar tokį foną aptinka.

2026-12-22 · „Codex“ užbaigė [102 iliustracijas](http://localhost:3000/pasaulis-102.html) pagal „Claude“ sąrašą. 10 temų kortelių ir 92 objektai. Visi PNG 1024 × 1024 su alfa, žaidimui importuoti 512 × 512 WebP. Žvirblis pergeneruotas dėl dydžio, urvas – be raidžių. „images:check“ patikrino 235 iš 235, klaidų 0. Galerija atsidaro (HTTP 200). Patvirtinimas po peržiūros paliktas komandai.

2026-12-21 · „Codex“ sugeneravo ir importavo pirmus 37 „Pasaulio“ paveikslėlius. Originalai `assets/raw`, žaidimui skirti 512 × 512 WebP – `public/sprites`. Aprašymai ir būsena „generated“ – `assets/prompts/sprites.json`. Peržiūrėti mažame formate. „images:check“ patikrino 133 turimus failus, klaidų 0. [Galerija](http://localhost:3000/pasaulis-37.html) grąžina HTTP 200.

2026-12-21 · „Codex“ įgyvendino [„Apie programą ir užduotis“](http://localhost:3000/#programa) pradžios apačioje ir tėvų zonoje. Septyni klausimai, šeši pavyzdžiai su temų ir kortelių pavadinimais iš katalogo. Oficialios nuorodos tik tėvų zonoje. Praėjo 9 DUK sąveikos patikros ir atnaujinti 6 pradžios vaizdai. Toliau pildyti pavyzdžius atsiradus kitų dalykų žemėlapiams.

2026-12-21 · „Codex“ susiejo 9 „Raidžių“ korteles su [lietuvių kalbos ir literatūros programa](https://emokykla.lt/bendrosios-programos/pradinis-ugdymas/22). [Žemėlapyje](../../public/kalbos-planas.html) aptartos 4 sritys, pateikti stebėjimo kriterijai ir trys istorijos variantai. Patikrinti katalogo ID ir generatorių veiksmai. Programa pateikta bendrai 1–2 klasėms. Abiejų dalykų planuose pažymėta V-1269 suvestinės redakcijos pradžia 2026-09-01. Vaiko meniu nepakeistas.

2026-12-21 · „Codex“ parengė [1 klasės matematikos žemėlapį](18-pirma-klase-matematika.md). Palygintos 4 oficialios sritys ir 8 temos su esamų užduočių turiniu. Pasiekimai palikti 1–2 klasių koncentrui. Naujas klasės skirtukas nesukurtas.

2026-12-20 · „Codex“ importavo `ill-kuno-dalys`, `card-kuno-dalys` ir `card-kopijuok`. Antroji tinklelių versija centruota. Visos 96 iliustracijos praėjo `pnpm images:check`, visos trys naujos nuorodos grąžina HTTP 200.

---

## 🎯 2026-12-20 — tikslų lenta: „nunulinti“ ir „kad nebūtų sausa“

Founderis (nuotrauka „Sausa lova 3/5“): „reikia nunulinti, nes nebuvo sausa“ + „galvok plačiau, kad nebūtų taip sausa“.

- **↺ Nepavyko – iš naujo** — tėvų zonoje prie tikslo (su patvirtinimu). Lipdukai nuimami, bandymas lieka **rekordu**:
  vaiko lentoje „🏅 Rekordas: 3“, balsas padrąsina, viršijus — „Naujas rekordas!“. Vaiko kelyje nieko neatimama.
- **Gyviau:** žiedas aplink prizą pildosi; balsas „Iki ledų liko du lipdukai.“; už kiekvieną pasiektą tikslą —
  naujas lipdukas kolekcijai (🐉 🦁 🐬 …). Garsai sugeneruoti (280). Testai: `tests/goals.test.ts`, E2E visas kelias.
- **Pastaba founderiui:** NICE gairės sausos nakties neapdovanoti (vaikas jos nevaldo) — rekomenduojam šalia turėti
  „Prieš miegą – į tualetą“ tikslą. Sprendžiat jūs.
- **Perklausyti:** „Nieko tokio! Pradedam iš naujo.“, „Iki bendro kepimo liko …“, „Atsirakino naujas lipdukas!“.

## 🌍 2026-12-20 — Pasaulio pažinimas ir „Kopijuok tinklelyje“ (founderis: „reikia kūno dalių… Lietuva? vėliava… medžiai? koks gyvūnas“)

- **Naujas skirtukas 🌍 Pasaulis** (`scope.md` atnaujintas — pasaulio pažinimas nebe LATER).
- **👃 Kūno dalys:** didelis vaikas (SVG), „Paspausk nosį.“ — ★ akis, nosis, burna, ausis, plaukai, ranka, koja,
  pilvas · ★★ + galva, kaklas, delnas, pėda · ★★★ kelis, alkūnė, skruostas · ★★★★ „Kuo girdime?“, „Ką apsivyniojame
  šaliku?“ · ★★★★★ mišriai. Porinės dalys — tinka bet kuri; mažoms (nosis, alkūnė) — didesnis pataikymo plotas.
- **🔳 Kopijuok tinklelyje** („Logika ir formos“): kairėje pavyzdys → dešinėje nuspalvink taip pat. ★ 3×3 viena spalva →
  ★★★★★ 4×3 trys spalvos. Ne tas langelis / spalva — sudreba (kaip „Simetrija“).
- Toliau: Lietuvos vėliava, gyvūnai, medžiai; mišri kortelė „Pasaulis“ — kai bus ≥ 3 tipai.
- **Codex:** `card-kuno-dalys`, `card-kopijuok`, **`ill-kuno-dalys`** — tikra vaiko iliustracija vietoj piešto SVG
  (founderis: „reikės geresnių images“); gavus — spaudžiamos vietos sudedamos pagal paveikslėlį.

## 🧩 2026-12-20 — trys naujos užduotys iš pratybų kandidatų (founderis išsirinko visas keturias)

| Kortelė                 | Skirtukas          | Esmė                                                                                                                                                                                                            |
| ----------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🧣 Kas priekyje?        | Iš gyvenimo        | daiktai vienas ant kito (tikrai persidengia — testas): ★ 2 — kas priekyje · ★★–★★★ 3–4, priekyje / gale · ★★★★ antras nuo priekio · ★★★★★ sudėk iš eilės. Vieta ekrane nesusieta su tvarka                      |
| 🪟 Uždėk vieną ant kito | Logika ir formos   | dvi permatomos kortelės → kas matysis? ★ 2×2 → ★★★★★ 3×3 po 3 figūras; klaidingi — tik viena kortelė, trūksta, ne toje vietoje, kita spalva                                                                     |
| ⛄ Sniego seniai        | Sudėtis ir atimtis | trys skaičiai pagal taisyklę: ★ +1 · ★★ −1, +2 · ★★★ apačia = viršus + vidurys · ★★★★ trūksta bet kurio · ★★★★★ ir atimtis, iki 20. Taisyklė visada vienareikšmė, trečias senis nesutampa su pavyzdžiu (testai) |

Kiekviena — **savo įgūdis** (founderis: „įjungus iškart 4 žvaigždutės???“ — buvo bendras „Logikos“ lygis): nauja
kortelė pradeda nuo ★. ~~Kuri detalė tinka?~~ — **ištrinta** (founderis 2026-12-20: „per lengvas, galima trinti“).
Garsai sugeneruoti. Kortelių paveikslėliai (`card-kas-priekyje`, `card-uzdek`, `card-sniego-seniai`) — ✅ gauti, įkelti.

## 🔧 2026-12-20 — Codex patikros pastabos (`docs/design/meskiukas/README.md`) — visos 3 pataisytos

1. **Iškyla:** greitai atšaukus paskutinį draugą turgus vis tiek atsidarydavo su vienu draugu → perėjimas susietas su
   draugų sąrašu (laikmatis išvalomas). E2E testas — krenta ant seno kodo, praeina ant naujo.
2. **Lobis:** vietos etape nebuvo „Neturime“ (nėra kėdės / lovos) → yra; „Neturime“ keičia **baldą**, ne tik padėtį;
   mygtuko pavadinimas = užrašas („Padėjau!“).
3. **Balsas:** naujas `say` nukirsdavo pagyrimą („Valio, einam!“, „Radai lobio dalį!“) → pagyrimas ir kita instrukcija —
   viena seka. **Perklausyti:** ar girdėti visas pagyrimas ir nauja užduotis.

Meškiuko gestų prototipas (`public/meskiukas.html`, `docs/design/meskiukas/`) — Codex, atskiras; maskotas — scope.md
LATER, laukia founderio sprendimo.

## 🖍️ 2026-12-20 — „Spalvink pagal skaičių“ (scope.md: piešimas → toliau)

Kortelė skirtuke „Skaičiai“ → `/spalvink`. 11 spalvinimo paveikslėlių (saulutė, obuolys, boružė, morka, varlytė,
balionai, ledai, medis, namas, mašinėlė, vaivorykštė): plotuose skaičiai, apačioje legenda „● 1 ● 2 ● 3“.
Pasirenki spalvą → spaudi plotus; ne ta spalva — plotas nenusidažo, balsas „Pažiūrėk į skaičių…“; po 3 klaidų legendoje
pulsuoja reikiama spalva. **Skaičių–spalvų poros kaskart kitos** (ne „1 visada raudona“). Lygis — „Skaičių pažinimas“:
★ 2–3 spalvos · ★★ iki 4 · ★★★ visi · ★★★★ dideliuose plotuose „1+2“ · ★★★★★ ir „4−1“. Skaičiai automatiškai
dedami ten, kur visas užrašas telpa plote (neužlipa ant akių, linijų, kitų užrašų). Variklis `engine/color-by-number.ts`

- testai, E2E 8 įrenginiuose. Garsai (44). **Codex:** `card-spalvink`.

## 🗝️ 2026-12-20 — „Meškiuko lobis“ (lobių paieška namuose, prototipas)

Iš Notion („LT Mokymosi Quiz“ → „Lobių paieška namuose · 2026-12-19“, pavyzdys „Dingęs meškiuko lobis“).
Kortelė 🗝️ „Meškiuko lobis“ skirtuke „Iš gyvenimo“ → `/lobis`. Telefonas lieka ant stalo, vaikas ieško namuose:

1. „Surask du obuolius.“ → **✓ Radau!** → „Kiek bus, jei pridėsi dar vieną?“ (grupės paveikslėliais; L4+ „dar du“);
2. „Surask daiktą, kuris prasideda raide K.“ (balsas — garsas „kė“) → „Kas prasideda raide K?“;
3. „Padėk savo žaislą po kėde.“ → **✓ Padėjau!** → „Kur dabar tavo žaislas?“ (ant/po, L2+ ir kitas baldas).

Kiekvienas etapas atidengia lobio dalį (⭐ 🧁 🎈), pabaigoje — meškiukas su lobiu, „🔁 Dar!“. **„Neturime – kitą“** —
tas pats etapas su kitu daiktu / raide. Klaida — „Pabandyk dar kartą“, po 3 — paryškinamas teisingas.
Lygis — iš „Skaičiavimo“. Variklis `engine/treasure.ts` + testai, E2E visas kelias 8 įrenginiuose, garsai (53).

**Playtest (Notion bandymas):** ar pati nueina ieškoti ir grįžta? kur prireikė pagalbos? ar prašo „Dar!“ kitą dieną?
Kortelių paveikslėliai `card-lobis`, `card-iskyla` — ✅ gauti, įkelti.

## 🔎 2026-12-19 — 17 dok. („Produkto kryptis ir nauji žaidimai“) patikra

Kiekvienas konkretus 17 dok. teiginys patikrintas kode / matuojant. **Strategija (iškyla, miestelis, 30 veiklų) —
nedaryta, laukia founderio sprendimo** (scope.md: ne v1 → klausti).

| Teiginys                                                                 | Būsena                                   | Kas padaryta                                                                                                                                                                  |
| ------------------------------------------------------------------------ | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Skaičių užduotyse teisingas dažniausiai vidurinis variantas              | ✅ atkartota → pataisyta                 | 5 variantai: buvo 79–89 % vidurinis, dabar ~20 %; iš 4 — teisingas dabar būna ir kraštinis. `numberOptions` + testas                                                          |
| „Kur suklydo?“ L4 — klaida visada vienintelis kitoks elementas           | ✅ atkartota → pataisyta                 | L4 100 % → 39 %, L5 68 % → 24 %, L3 50 % → 31 %: klaida dažniausiai kitas jau esamas elementas. Testas                                                                        |
| Laikrodis — abu kaimynai ±1 → vidurinis                                  | ✅ pataisyta                             | imamas tik vienas ±1                                                                                                                                                          |
| Tėvų redagavimas pasiekiamas „atgal“ be vartų                            | ✅ atkartota → pataisyta                 | `/tevams*` be atrakinimo → pradžia; vaiko ekrane užrakinama. E2E testas                                                                                                       |
| Nauja diena lentoje tik perkrovus                                        | ✅ atkartota kode → pataisyta            | `useToday()`: po vidurnakčio ir grįžus į programėlę                                                                                                                           |
| Du skirtukai — liko tik paskutinis lipdukas                              | ✅ matyti kode → pataisyta               | po įrašymo kiti skirtukai perkrauna iš IndexedDB (BroadcastChannel) ir grįžus į skirtuką                                                                                      |
| Sesijos pabaiga 844×390 — mygtukai žemiau ekrano                         | ✅ atkartota → pataisyta                 | `short:` išdėstymas; `/dev/done` + E2E testas (8 ir 12 ⭐ + „Kitas lygis“)                                                                                                    |
| 320 px — 22 iš 230 užduočių netelpa                                      | sąmoninga                                | `playwright.config.ts`: užduotys nuo 360 px (320 px telefonų nebėra) — nekeista                                                                                               |
| Pasukus telefoną piešinio dešinė dalis dingsta                           | ✅ atkartota → pataisyta                 | netelpantis piešinys proporcingai sumažinamas, pasukus atgal — tikras dydis. E2E testas                                                                                       |
| Temų ekraną telefone reikia slinkti (12-18 auditas)                      | ✅ pataisyta                             | > 4 kortelės: telefone po 3, gulsčiai po 5, iPad po 4–5. Telpa visur (2026-12-20 pataisyta ir „Raidės“ iPhone SE stačiai, „Sudėtis“/„Kita“ gulsčiai; E2E tikrina be slinkimo) |
| 🏠 sesijoje veda į temas, kitur į pradžią (12-18 auditas)                | palikta                                  | sesija → temos yra „vienu lygiu atgal“, vaikas iškart renkasi kitą kortelę                                                                                                    |
| „Rask skiemenį ma“ / „Kokios raidės trūksta? Grybas.“ — ekrane atsakymas | ✅ pataisyta (founderis 12-19: „slėpti“) | `Task.display`: ekrane „Rask raidę.“, „Rask skiemenį.“, „Kokios raidės trūksta?“, „Kokia raide prasideda žodis?“, labirintas be raidės; balsas toks pat. Testas               |

**30 idėjų sutikrinimas su ankstesniais sprendimais** — anksčiau atmestos **išmestos iš 17 dok.** (founderis 2026-12-19: „kas atmesta — mesk lauk“): „Po lygiai“ (= „Padalink“, išmesta
2026-11-30), „Sulčių baras“, „Kambario planas“ (matavimas — „mesk lauk“ 12-14), „Garsų detektyvas“ (garso vieta
žodyje — atmesta 12-14), „Raidės takas“ (vedžiojimas — atmesta 12-14), „Pristatyk siuntą“ / „Dingęs laiškas“ (ilgos
balso užuominos su „tarp / ne / prieš“ — kaip „Bokštelis“, išmestas 12-13; erdvė jau yra „Kur padėti?“). Gamta, muzika,
emocijos — LATER (scope.md „kiti dalykai“).

**Klausimai founderiui:**

1. ✅ **Iškyla — prototipas padarytas 2026-12-19** (founderis: „taip, mažas prototipas“). Kortelė 🧺 „Iškyla“
   skirtuke „Iš gyvenimo“ → `/iskyla`: pakviesk 2 (L3+ 3) draugus → „Turi N ct. Nupirk kiekvienam draugui po
   skanėstą. Išleisk visus pinigus.“ (tinka keli deriniai; pigiausi / brangiausi kartu niekada netinka; suklydus —
   „Dar liko …“ / „Per brangu!“, po 3 klaidų paryškinamas vienas derinys) → atvirukas su draugais ir pirkiniais.
   Lygis — iš „Pinigai“. Variklis `engine/picnic.ts` + testai, E2E pereina visą iškylą. Garsai sugeneruoti.
   **Playtest:** ar pati pradeda? ar supranta „išleisk visus pinigus“? ar nori „Dar!“? Pastogė nuo lietaus ir
   muzika — tik jei patiks. **Codex:** kortelės paveikslėlis `card-iskyla` (CODEX.md).
2. ~~Slėpti atsakymą ekrano tekste~~ — ✅ padaryta 2026-12-19.

## ⚡ Kitą kartą — trumpai (2026-12-18)

**Vakare 2026-12-18 (founderio pastabos):**

- **Pagal Claude auditą (16-claude-tyrimo-uzklausa.md) pataisyta:** nepavykus įrašyti lipduko — įspėjimas tėvams
  (lentoje ir tėvų zonoje) + prašoma nevalyti saugyklos; pervadintas šablonas tampa savu tikslu (balsas nebesako
  „dantukai“); „vakar“ — baltas ＋, 🌙 tik „rytoj“; šiandien jau yra, vakar tuščia → „Pavyko vakar? …“; tikslų
  pavadinimai matomi ir telefone; „🔁 Dar kartą“ įvykdytam tikslui; ✨ vietoj „NEW“ ir tik jau žaidusiam;
  pradžios ekranas telpa iPad gulsčiai; 21 lipduko lenta telpa iPhone SE.
- **Liko iš audito (nedaryta):** ~~lentos atsiradimas ~3 s~~ — ✅ 2026-12-20 production: „＋ Šiandien“ po ~40 ms (dev ~0,7 s; lėtumas buvo tik dev režimo); kartojimas be istorijos;
  (🏠, temų slinkimas, vidurnaktis — žr. 2026-12-19 lentelę viršuje);
  ~~lentos kompozicija B~~ — ✅ padaryta 2026-12-18 (founderis: „sudėtinga!“): vienas didelis „＋ Šiandien“, mažesnis
  „＋ Už vakar“, 🌙 „Rytoj – kitas!“, įvykdyta — „Prizas: …“; žemiau mažų lipdukų kelias, prizas su „2 iš 5“;
  be datų ir be atskiros juostos; gulsčiai — du stulpeliai.

- 🗑 Ištrinta „Surišk dešimtį“ ir „Dešimtys ir vienetai“ („nesąmonė“). „Pirma klasė“ lieka su varlyte („Kur skaičius tiesėje?“).
- 🎯 **Tikslų lenta** pradžios ekrane matoma visada, su užrašu „Tikslų lenta“; be tikslo — paaiškinimas, kur jį sukurti tėvams.
  Lentos viduje — didelis tikslo pavadinimas, „Lipdukų: 2 iš 5“, prizas.
- Tėvų zonoje ikonų daug daugiau (48 tikslui, 36 prizui) + laukelis „savas“ — bet kuris emoji.
- 🆕 ant kortelių, kurių vaikas dar nežaidė; taškas ant skirtuko, kuriame tokių yra.
- 🔤 Raidės: ekrane „Rask raidę M“, balsas sako **garsą** („mmm“, „sss“; sprogstamieji — „tė“, „kė“; Ą Į Y Ū — „nosinė a“ ir pan.).
  **Perklausyti:** ar garsai skamba gerai (ypač „mmm“, „rrr“, „vvv“, „jė“) — blogus pataisysim `src/content/letters.ts` `sound`.

**Padaryta 2026-12-18** (founderis: „dirbk toliau, kitus lygius“ — 4 agentai lygiagrečiai):

| Kortelė                               | Skirtukas        | Esmė                                                                                                                                 |
| ------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 📅 Savaitės dienos                    | Iš gyvenimo      | 7 spalvoti vagonėliai (Pr kairėje); paspaudus — balsas pasako dieną; ✓. ★ rodyklė → ★★★★★ be skaičių, poryt/užvakar/tarp             |
| 🙈 Kas dingo?                         | Logika ir formos | be laikmačio: vaikas pats uždengia antklode, atidengia; ★ 3 daiktai → ★★★★★ 6 panašūs, „Kas atsirado?“                               |
| 🦋 Simetrija                          | Logika ir formos | nuspalvink kitą pusę veidrodžiu; ★★★ 2 spalvos; ★★★★ kubelių bokštai; ★★★★★ ašis skersai                                             |
| 🧩 Dėlionė iš figūrų                  | Logika ir formos | tangramas: 18 siluetų; ★ su kontūrais → ★★★★ 🔄 pasukti → ★★★★★ be kontūrų + nereikalinga dalis                                      |
| 🎒 **Pirma klasė** (naujas skirtukas) | —                | Kur skaičius tiesėje? (varlytė, iki 100). ~~Surišk dešimtį~~, ~~Dešimtys ir vienetai~~ — ištrinta 2026-12-18 (founderis: „nesąmonė“) |

Garsai sugeneruoti (688). Tėvų zonoje — ir „Pirma klasė“ lygiai. Ankstesnės partijos 2 kortelės (Trūkstama raidė,
Trumpi sakiniai) — peržiūrėtos, geros.

**Ko reikia iš founderio:**

1. **Codex — 2026-12-18 partija sugeneruota:** visi 7 pradinio sąrašo PNG yra `assets/raw/` (1024×1024, su alfa).
   Penkios aktyvios kortelės importuotos į `public/sprites/`. Darbo metu iš katalogo pašalintos `card-surisk-desimti`
   ir `card-desimtys-vienetai`; jų PNG taip pat išsaugoti pagal pradinę užduotį.
   Partijos peržiūra su esamo stiliaus pavyzdžiais — `.cache/partija-2026-12-18.png`.
   Toliau — Claude peržiūra ir founderio QA programėlėje; Codex commitų nekūrė.
2. **Playtest** — dabar labai daug neišbandyta: Kur padėti?, Raidžių labirintas, Trūkstama raidė, Trumpi sakiniai,
   dešimtukas, tikslų lenta + šios 5 naujos kortelės. Klausimai — žemiau.
3. Sprendimas: „Savaitės dienos“ ★★★★★ „surikiuok savaitę“ — nepadaryta (be skaitymo tampa 1–7 rikiavimu). Reikia?

**Playtest klausimai (naujos):**

- Savaitės dienos: ar randa „paspausk — išgirsi“? ar ✓ ne per sunkus žingsnis? ★ su rodykle — ar ne „visada kaimynas“?
- ✅ Kas dingo?, Simetrija, Dėlionė — patiko (2026-12-18); dėlionė „lengvoka, bet ok“ — stebėti aukštesnius lygius.
- Simetrija: ar aišku, kurią pusę spalvinti? telefone stačiai paveikslėlis pasuktas — gerai? kubeliai — spausti stulpelį ar tempti?
- Dėlionė: ar 🔄 aiškus be paaiškinimo? ar atpažįsta katę/paukštį/šunį? ★★★★★ figūra „telpa, bet atmetama“ — ne per sunku?
- Pirma klasė: varlytė ant tiesės — aišku, kur spausti?
- „Visko po truputį“ dabar tik priešmokyklinės užduotys (1 klasė ten nemaišoma).

---

## 1. Kas jau yra (ir kur tai rasti)

**Paveikslėliai (2026-12-14–15):** Codex sugeneravo visus 78 `style-v1` paveikslėlius: 50 objektų ir 28 temų korteles.
Žali 1024×1024 PNG su alfa — `assets/raw/`; centruoti 512×512 WebP — `public/sprites/`.
`pnpm images:check`: 78/78, trūksta 0, klaidų 0. Bendras lapas — `.cache/sprites-sheet.png`,
64×64 px peržiūra — `.cache/sprites-sheet-64.png`. Būsena `generated`; laukia Claude peržiūros ir founderio QA programėlėje.

| Kas                        | Kur app'e                                                            | Pastaba                                                                         |
| -------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 4 užduočių temos           | Žaisti → kortelės                                                    | 30 užduočių tipų, 14 įgūdžių, 5 lygiai                                          |
| **Naujos užduotys**        | Žaisti → **atskira kortelė kiekvienam** (Sujunk taškus, Labirintas…) | 9 naujų tipų; sesija tik iš to tipo (founderis 2026-11-29)                      |
| 🎨 Piešti                  | Žaisti → oranžinė kortelė „Piešti“                                   | piešimo lenta + 15 spalvinimo paveikslėlių (◀ ▶, ↶, 💾, trintukas)              |
| **Tėvų zona (nustatymai)** | pradžios ekrane, apačioje dešinėje: **🔒 Tėvams — laikyk 3 s**       | sesijos ilgis, balsas, garsai, lygiai, progreso išvalymas, „kaip veikia lygiai“ |
| Dev peržiūra               | `/dev/task`                                                          | bet kuri užduotis bet kuriuo lygiu                                              |

### Lygiai — kaip veikia (trumpai)

- Lygis (1–5) yra **kiekvienam įgūdžiui atskiras** (11 įgūdžių: skaičiavimas, figūros, sudėtis…).
- Sesija maišo kelis įgūdžius, todėl **žvaigždutės viršuje keičiasi tarp užduočių** — tai ne klaida, o kito
  įgūdžio lygis. Dabar šalia žvaigždučių mažai parašyta, kurio įgūdžio tai lygis.
- **Lygis keičiasi tik sesijos pabaigoje** (founderis 2026-11-29): ≥ 75 % iš pirmo karto (6 iš 8) → +1 ir „⬆️ Kitas lygis!“; ≤ 40 % → −1 tyliai. Per sesiją lygis nekinta.
- Tėvų zonoje matosi kiekvieno įgūdžio lygis (★), kokios užduotys jam priklauso, ir galima nustatyti ranka.

Jei ir taip neaišku / nepatinka — variantai sprendimui: (a) rodyti vieną „temos lygį“ (vidurkis), (b) žvaigždučių
sesijoje nerodyti visai, palikti tik tėvų zonoje. **Founderio sprendimas.**

---

## ✅ Mobile sustiprinti + automatiniai testai (padaryta 2026-11-28)

**Founderis 2026-11-28:** „pereik mobile — dabar tikra nesąmonė; kitą užduotį užrašyk: mobile sustiprinti! testai plius!“

Kodėl: telefone (ypač gulsčiai) mygtukai grūdosi, paletės užlipdavo ant juostos, drobė per maža. Dalis pataisyta
(piešimo lenta: kompaktiška juosta `compact:` variantas `globals.css`), bet **visi ekranai telefone nebuvo sistemingai peržiūrėti**,
o tikrinta tik rankomis (headless Chrome nuotraukos).

**Padaryta:** Playwright 1.65, 7 įrenginiai, ~245 testai (visi ekranai, visi užduočių tipai L1/L5, sąveika, nuotraukų etalonai).
Testai rado ir pataisyta: telefone gulsčiai užduotys netilpo (dabar vaizdas kairėje, variantai dešinėje — `short:`),
`md:` planšetės dydžiai nebetaikomi žemiems ekranams, pradžios ekranas telefone platesnis už ekraną, „Kur daugiau“
netilpo į iPad stačiai, rūšiavimo krepšeliai per aukšti iPhone SE, dev „N“ ženkliukas uždengdavo mygtukus.

**Pradinis planas (archyvui):**

1. **Playwright E2E** (stack.md jau numato) — `tests/e2e/`, `pnpm test:e2e`:
   - įrenginiai: iPhone SE (375×667), iPhone 14 (390×844) **stačiai ir gulsčiai**, iPad (1024×768 ir 768×1024), Mac (1440×900);
   - ekranai: pradžia, temos, sesija (kiekviena tema, kelios užduotys), tėvų zona, „Piešti“, lenta, spalvinimas,
     atidaryti langai (spalvos, lipdukai), sesijos pabaiga;
   - **automatinės patikros kiekviename:** nėra horizontalaus slinkimo; joks mygtukas neišlenda už ekrano;
     mygtukai nepersidengia (bounding box'ai); taikiniai ≥ 64 px (kids-ux.md 2); viršutinė juosta nepersidengia su turiniu;
   - **ekrano nuotraukų palyginimas** (`toHaveScreenshot`) — kad pakeitimas viename ekrane nesugadintų kito;
   - sąveika: praeiti sesiją paspaudimais (touch emuliacija), nuspalvinti plotą, nupiešti liniją, atšaukti.
2. **Peržiūrėti visus ekranus telefone** ir taisyti, ką testai ras. Žinomi įtarimai:
   - spalvinimas gulsčiai telefone — paveikslėlis mažas, paletė iki pat apačios;
   - sesijos užduotys telefone gulsčiai (scatter, rūšiavimo krepšeliai, lygybės) — netikrinta;
   - lipdukų langas telefone uždengia beveik visą drobę;
   - spalvų lange telefone reikia slinkti (60 spalvų);
   - **sesija telefone gulsčiai: atsakymų variantai nusileidžia žemiau ekrano** (matyta 844×390, „Rask tokį patį“).
3. `pnpm check` + `test:e2e` prieš kiekvieną commit'ą, kuriame keičiamas UI (`testing.md` papildyti).

## ✅ Nauji užduočių tipai (padaryta 2026-11-29)

**Founderis 2026-11-29:** „geriau naujos užduotys“ (garsų kol kas nedarom).

| Užduotis                              | Kur (tema → įgūdis)     | Kaip atrodo                                                                                                   |
| ------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Įdėk tiek, kiek reikia**            | Skaičiai → Skaičiavimas | L1–3 namelis su skaičiumi ant stogo; L4–5 „Paspausk aštuonis grybus“ tarp kitų (sujungta 2026-11-29)          |
| **Kas važiuoja trečiame vagonėlyje?** | Skaičiai → Skaičių eilė | traukinukas, skaičiuojama nuo garvežio; nuo L3 garvežys ir dešinėje; L4–5 „paskutiniame“, „priešpaskutiniame“ |
| **Kam kuris tinka? (Trys meškiukai)** | Formos → Dydžiai        | meškiukai nuo mažo iki didelio; kurioje lovytėje / ant kurios kėdutės / iš kurio dubenėlio (2026-11-29)       |
| **Kieno čia šešėlis?**                | Formos → Logika         | L1–2 šešėlis + daiktai; L3 atvirkščiai; L4–5 svarbi kryptis (veidrodis, aukštyn kojom)                        |

**Patikrinti playtest'e:** ar „Sujunk taškus“ patinka ir ar ne per sunku (L5 nuo ne vieno); ar mažoji supranta **✓** mygtuką (be jo užtektų spaudinėti, kol baigsis — todėl jis yra);
ar traukinukas aiškus, kai garvežys dešinėje.

## ✅ Founderio pataisymai (2026-11-29 vakaras)

- **Naujos užduotys** — kiekviena atskira kortelė tiesiai temų ekrane (ne „visko po truputį“, ne už 🆕).
- **Atimtis** atrodo kaip sudėtis: „🍓🍓 − 🍓 = □“; teisingai atsakius atimti perbraukiami ✕.
- **Po teisingo atsakymo** (tėvų zona): po 1 / **2 (numatyta)** / 3 s arba **mygtukas ▶** (tada paspaudimas kitur nepereina).
- **Pagalba** — po **3** klaidų (ne 2); po teisingo žingsnio dingsta, vėl — tik po dar 3 klaidų.

## ✅ Iš pratybų (2026-12-13)

**Founderis 2026-12-13:** „pratybų daug — surask ir pridėk panašiai, dabar kai kurie tavo sugalvoti žaidimai nepatinka“;
„jau gal iki 20 sudėti, atimti?“. Šaltiniai: founderio nuotrauka „Lipk aukštyn!“ (kepurė–pirštinė–šalikas, termometrai),
`examples/`, „Vingrybės 1 kl.“ (Pegasas, viešas pavyzdys — užduotys 8–16, 40–49, 78–83).

| Kortelė                    | Iš kur                                                    | Kaip                                                                                                    |
| -------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| ~~🔢 Iki 20~~ → **lygiai** | founderio prašymas                                        | ❌ ne atskira kortelė (founderis: „sumalei į vieną“) — tapo Sudėties ir Atimties ★★★★–★★★★★, žr. žemiau |
| ~~Bokštelis~~ ❌           | „Vingrybės“ 8                                             | išimta 2026-12-13 (founderis: „nesąmoningas žaidimas“) — žr. `04-playtest-log.md`                       |
| 🔍 **Kur suklydo?**        | „Vingrybės“ 44 (Agnė dėlioja figūras), 13 (ežiukas klydo) | eilė su dėsningumu ir viena klaida — paspausk netinkamą; L4–5 skiriasi tik spalva/forma                 |

**Kiti pratybų tipai — kandidatai (laukia founderio pasirinkimo):** (2026-12-20 padaryta: Kas priekyje?, Uždėk vieną ant kito, Sniego seniai; Kuri detalė tinka? — išmesta)

| Idėja                                                             | Iš kur          | Ar reikia galvoti kaskart?                  |
| ----------------------------------------------------------------- | --------------- | ------------------------------------------- |
| **Domino po lygiai:** nupiešk taškų, kad abiejuose būtų po lygiai | „Vingrybės“ 16  | taip (sudėtis 2 pusėse)                     |
| **Kur ne po lygiai?** lapai su obuoliais ir kriaušėmis            | „Vingrybės“ 13  | taip                                        |
| **Termometrai:** šilta ar šalta                                   | „Lipk aukštyn!“ | ⚠️ ne — po 2 kartų aišku (kaip svarstyklės) |
| **Kopijuok tinklelyje**                                           | `examples/02`   | taip, bet didelis UI darbas                 |

## ✅ Struktūra: skaičių laiptai, amžius, kategorijos (2026-12-13)

**Founderis:** „sumalei į vieną… kaip dabar ± bus visi skaičiai? kaip dėl lvl? gal čia next level? gal pagal metus
skaidom? plius kategorijos?“

1. **Skaičių laiptai = lygiai** (ne atskiros kortelės „iki 20“). Sudėtis ir atimtis:
   ★ iki 5 su paveikslėliais → ★★ iki 10 su paveikslėliais → ★★★ iki 10 skaičiais (+ „kiek reikia?“) →
   ★★★★ iki 20 be perėjimo (13 + 4, 17 − 4) → ★★★★★ iki 20 per dešimtį (8 + 5, 13 − 5). Tas pats ritmas kaip
   kitų skaičių įgūdžių (rask skaičių, palygink, kaimynai: 5 → 10 → 10 → 20 → 20). Sesijoje prie žvaigždučių
   parašyta „Sudėtis · iki 20“; tėvų zonoje — irgi.
2. **Pagal amžių** (tėvų zona, „Progresas“): 4–5 m. (★, iki 5) · 5–6 m. (★★, iki 10) · 6–7 m. (★★★) ·
   7 m./1 kl. (★★★★, iki 20) — nustato pradinį lygį visiems įgūdžiams; toliau kyla/krenta pats. Amžiaus
   nesaugom (`privacy.md`) — tik lygį. Kaip Dino (3–7 m. vienoje programoje su lygiais), ne atskiros programos.
3. **Kategorijos** temų ekrane — 5 skirtukai (kaip Dino „sritys“): 🔢 Skaičiai · ➕ Sudėtis ir atimtis ·
   🧩 Logika ir formos · 🛒 Iš gyvenimo · 🎨 Piešti ir kartoti. Paspaudus — balsas pasako pavadinimą;
   grįžus iš sesijos lieka tas pats skirtukas. Nauja kortelė → įrašyti į `CATEGORIES` (testas tikrina).

**Laukia founderio:** ar kategorijų sudėtis gera; ar amžiaus ribos (ypač 6–7 m. = ★★★) atitinka darželį.

## 🟡 Founderio pasirinkimas 2026-12-14 — daroma

| Darbas                                                                                                                                                                                                                                                                                                                                              | Būsena                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| **Švelnesni lygiai:** skaičiai ★★★ iki 12, ★★★★ iki 15, ★★★★★ iki 20 (sudėtis/atimtis: ★★★★ iki 15 be perėjimo, ★★★★★ pusė per dešimtį)                                                                                                                                                                                                             | ✅ 2026-12-15                                                    |
| **Greitesnis kritimas:** 2 klaidos iš eilės tame įgūdyje → likusi sesija vienu lygiu lengvesnė, pabaigoje −1 (nebent vis tiek ≥ 75 %)                                                                                                                                                                                                               | ✅ 2026-12-15                                                    |
| Sesijos pradžioje pavadinimas nebesakomas du kartus (atskiro tipo kortelėse — tik užduotis)                                                                                                                                                                                                                                                         | ✅ 2026-12-15                                                    |
| 🐜 **Raidžių labirintas** (Raidės skirtukas) — ★ 8 didžiosios → ★★★ + panašios (E/Ė) → ★★★★ mažosios → ★★★★★ b/d/p + aklavietės                                                                                                                                                                                                                     | ✅ 2026-12-15, garsai sugeneruoti                                |
| 🪑 **Kur padėti?** (Erdvė, Logika ir formos skirtukas): balsas „Padėk kamuolį po kėdute“ — vaikas tempia daiktą arba paspaudžia vietą (punktyrinis ratukas). ★ ant/po → ★★ + šalia → ★★★ kairėje/dešinėje → ★★★★ kėdutė ir lovytė + tarp → ★★★★★ du daiktai vienu sakiniu                                                                           | ✅ 2026-12-15, ~600 garsų sugeneruota                            |
| 💧 **Trūkstama raidė** (Raidės skirtukas, founderis 2026-12-15 „toliau“): paveikslėlis + žodis su □ (VIŠ□A), balsas pasako žodį, vaikas įtempia/paspaudžia raidę. ★ pirma raidė → ★★ bet kuri → ★★★ + panašios → ★★★★ mažosios → ★★★★★ ilgi žodžiai. Neslepiama raidė dvibalsyje (ŽI□MA), nosinės ne variantai (VĄSARA skamba kaip VASARA)          | ✅ 2026-12-15, garsai sugeneruoti, kortelės paveikslėlis — Codex |
| 🛏️ **Trumpi sakiniai** (Raidės skirtukas): parašyta „KATĖ ANT LOVOS“ — vaikas perskaito ir paspaudžia tinkamą sceną (balsas sakinio nesako). ★ skiriasi daiktas → ★★ + ANT/PO → ★★★ ANT/PO + baldas → ★★★★ 4 deriniai → ★★★★★ mažosiomis, daiktai ta pačia raide. Variantų požymiai subalansuoti — „panašiausias į kitus“ triukas neveikia (testas) | ✅ 2026-12-15, garsai sugeneruoti, kortelės paveikslėlis — Codex |
| **⏸ Stop — playtest su dukra** (founderis 2026-12-15 „ok“ po Codex audito): žiūrėti Kur padėti?, Raidžių labirintą, švelnesnius lygius, Perskaityk ir paspausk, Ką nupirksi?                                                                                                                                                                        | ⏳ dabar                                                         |
| ✅ 2026-12-18 Savaitės dienos, Atmintis „kas dingo?“, Simetrija + kubeliai, Tangramas (Dėlionė)                                                                                                                                                                                                                                                     | ✅ 2026-12-18, laukia playtest'o                                 |
| ✅ 2026-12-18 1 klasės modulis „Iš ko sudėtas skaičius?“ (skirtukas „Pirma klasė“)                                                                                                                                                                                                                                                                  | ✅ founderis 2026-12-18 „kitus lygius“                           |
| „Ką išrinko grupė?“ (balsavimas → diagrama) — idėja iš audito; „Kiek kaladėlių?“ ❌ (matavimas atmestas 2026-12-14)                                                                                                                                                                                                                                 | idėja                                                            |
| **Codex auditas** (`13-uzduoteliu-auditas.md`) 1–3: „Perskaityk ir paspausk“ — kita rūšis irgi ≥ n (gausiausia grupė nebeišduoda); „Ką nupirksi?“ — teisinga kaina pigiausia/vidurinė/brangiausia po ⅓; 🔁 Kartojimas — tik žaisti tipai (ir kai 1–2), prioritetas pagal tipo statistiką                                                            | ✅ 2026-12-15, su testais                                        |
| Toliau iš audito: mišriose sesijose kaupti rezultatus per kelias sesijas; tarpinė pagalba (dešimtukas) sudėčiai                                                                                                                                                                                                                                     | ✅ 2026-12-17, su testais                                        |
| Kortelių paveikslėliai naujoms užduotims                                                                                                                                                                                                                                                                                                            | ✅ 2026-12-18 abi importuotos, laukia peržiūros programėlėje     |
| 🎯 **Tikslų lenta** (founderis 2026-12-17) — `14-tikslai.md`                                                                                                                                                                                                                                                                                        | ✅ 2026-12-17, garsai sugeneruoti                                |

Atmesta (founderis 2026-12-14): matavimas, garso vieta žodyje, raidžių vedžiojimas.

## 2. Eiga — ką darom toliau (eilės tvarka)

| #    | Darbas                                                                                                               | Būsena                                    | Detalės                            |
| ---- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ---------------------------------- |
| 1    | Lygių kilimas greitesnis + „visiems įgūdžiams“                                                                       | ✅                                        | `05-task-expansion.md` A           |
| 2    | Esamų užduočių įvairinimas (7 generatoriai)                                                                          | ✅                                        | `05-task-expansion.md` C           |
| 3    | Nauji tipai be naujo UI: kuris skaičius didesnis, mini sudoku, rask tokį patį, kuris kitoks                          | ✅                                        | `05-task-expansion.md` D3          |
| 4    | Piešimas: lenta + spalvinimo knygelė (51 pav.)                                                                       | ✅                                        | šis failas, 4 skyrius              |
| 4b   | **Mobile sustiprinti + Playwright testai**                                                                           | ✅ `pnpm test:e2e`                        | `testing.md`                       |
| 5    | **Garsai — Seraphina DragonHD** (founderis 2026-12-13), visos frazės pergeneruotos                                   | ✅ 2026-12-13                             | `06-phrases.md`                    |
| 6    | Playtest su dukra (ypač: piešimas, „kuris kitoks“, mini sudoku)                                                      | ⏳                                        | `/playtest` → `04-playtest-log.md` |
| 7    | Nauji tipai su nauju UI: paspausk N obuolių, kelintas eilėje, kuris didžiausias, šešėliai                            | ✅ 2026-11-29                             | žemiau „Nauji tipai“               |
| 7b   | Sujunk taškus, surikiuok pagal dydį (□□□), įdėk tiek kiek ant stogo                                                  | ✅ 2026-11-29                             | žemiau „Nauji tipai“               |
| 7c   | Skaičių labirintas ✅ · toliau: spalvink pagal skaičių, `subitize` (laukia atsakymo)                                 | dalinai                                   | `05-task-expansion.md` B           |
| 8    | Piešimas + matematika: ~~sujunk taškus 1→N~~ ✅, ~~spalvink pagal skaičių~~ ✅ 2026-12-20                            | ✅ laukia playtest'o                      | 4 skyrius                          |
| 8a   | ✅ **Iš gyvenimo: Parduotuvė** (Svarstyklės ir Padalink išimtos 2026-11-30)                                          | ✅ 2026-11-29                             | `09-uzduociu-planas.md` G1         |
| 8a2  | ~~„Rask visus būdus“~~ — ❌ išimta 2026-11-30 (founderis: „nesąmonė“)                                                | ❌                                        | `04-playtest-log.md`               |
| 8a3  | **„Rask poras“** — dešimtukas (taškai → skaičiai), poros iki 5/7/10                                                  | ✅ 2026-11-30                             | `12-konkurentai-synthesis-dino.md` |
| 8a4  | **🔁 Kartojimas** — atskira kortelė: tik jau žaisti tipai, pirmiausia seniai žaisti ir su klaidomis                  | ✅ 2026-11-30                             | `12-konkurentai-synthesis-dino.md` |
| 8a5  | **🐸 Varlytė ant skaičių tiesės** (M4) — šuoliukai pirmyn/atgal, L5 iki 20                                           | ✅ 2026-12-08                             | `09-uzduociu-planas.md` M4         |
| 8a6  | **🕒 Laikrodis** (G5) ir **👛 Ką nupirksi?** (G2) — atskiros kortelės                                                | ✅ 2026-12-08                             | `09-uzduociu-planas.md` G2, G5     |
| 8a6b | **🐣 Kas po ko?** (G6 Dienos tvarka) — diena, viščiukas, žmogus, metų laikai, augalas, lietus, obuolys, duona        | ✅ 2026-12-10 · patikrinti playtest'e     | `09-uzduociu-planas.md` G6         |
| 8a7  | **Paveikslėlių sąrašas** — 78 objektų ir kortelių prompt'ai                                                          | ✅ sugeneruota 2026-12-14                 | `10-paveiksleliai.md`              |
| 8b   | **Sunkesnės + iš gyvenimo:** pradinis lygis, parduotuvė, svarstyklės, padalink, dienos tvarka, iki 20, skaičių tiesė | ⭐ toliau (founderis 2026-11-29: „VAROM“) | `09-uzduociu-planas.md`            |
| 8c   | **Paveikslėliai** (78: 50 objektų, 28 temų kortelės)                                                                 | 🟡 78/78; laukia Claude / founderio QA    | `10-paveiksleliai.md`              |
| 9    | **Raidės ir skaitymas** (nauja tema)                                                                                 | ✅ R1–R4 (2026-12-13)                     | 3 skyrius                          |
| 9b   | **Ką dar išmokti:** kūno dalys, jausmai, erdvė, priešingybės, metų laikai, atminties kortelės…                       | idėjos, laukia founderio                  | `08-ka-ismokti.md`                 |
| 10   | Pasauliai (🐱 Gyvūnai / 🦕 Dinozaurai) — vaikas renkasi objektus                                                     | po raidžių                                | `05-task-expansion.md` E           |
| 11   | v1.1: privatus URL, PWA (ikona iPad ekrane)                                                                          | po v1 signalo                             | `02-roadmap.md`                    |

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

**Founderio atsakymai (2026-12-13):** balsas sako **abu** — pavadinimą ir garsą (per žodį: „raidę em, kaip žodyje
mama“, nes pavienio priebalsio TTS neištaria); **didžiosios ir mažosios** (mažosios — ★★★★+); **dažniausios
pirmiausia** (A M O S T L I U E R K P…, Š Ž Č Ė Ū — vėliau); šriftas **Nunito**. Turinys — `src/content/letters.ts`.

**✅ Padaryta (2026-12-13)** — kategorija 🔤 Raidės (skirtukas temų ekrane):

Founderis 2026-12-13 (pamatęs „Perskaityk“ — ŠUO): „sudėtinga iškart; skaitymas nuo skiemenų prasideda, kai raides
žino“ → kortelės sunkumo tvarka: **raidės → skiemenys → žodis iš skiemenų → skaitymas**.

| Kortelė                   | Kaip                                                                                                                                                                              |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🔤 Raidės                 | visos raidžių užduotys kartu (įgūdžiai Raidės, Skiemenys, Skaitymas)                                                                                                              |
| 🅰️ Rask raidę             | ★ 8 raidės, 3 variantai → ★★★ visos + panašios (E/Ė, S/Š, I/Į/Y) → ★★★★–★★★★★ mažosios (b/d/p, m/n)                                                                               |
| 🐱 Kokia raide prasideda? | paveikslėlis → raidė; ★★★★ mažosios; ★★★★★ atvirkščiai: raidė → paveikslėlis                                                                                                      |
| 🔡 Skiemenys              | „Rask skiemenį ma“: ★ M S T L × A O U I (MA/MO/LA) → ★★★ + apversti (AM) → ★★★★★ mažosios, bu/ub/du/pu                                                                            |
| 🧱 Sudėk žodį             | paveikslėlis + skiemenų plytelės → spausk iš eilės (KA·TĖ); visada + klaidinantis skiemuo, tvarka atsitiktinė (ne iš kairės, ne iš dešinės); ★★ triskiemeniai → ★★★★★ sau·sai·nis |
| 📖 Perskaityk             | žodis → paveikslėlis (balsas žodžio nesako); ★–★★ suskaidyta (KA-TĖ), ★★★ visas žodis, ★★★★★ sausainis/saldainis                                                                  |
| 🍄 Perskaityk ir paspausk | frazė „DU GRYBAI“ → pažymėk tiek tų objektų (balsas nesako); ★ skaitmuo „2 GRYBAI“, ★★ žodžiu, ★★★ iki 5 + ta pačia raide (VIŠTOS / VIŠČIUKAI), ★★★★ mažosiomis, ★★★★★ ilgi       |

**Patikrinti playtest'e:** ar mažoji supranta „kaip žodyje mama“; ar „Perskaityk“ ★ ne per sunku (jei dar neskaito —
pradėti nuo „Rask raidę“). Toliau: R5 vedžiojimas pirštu; sakiniai iš 2–3 žodžių („MAMA ANT LOVOS“).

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

| Idėja                                                                                                        | Kam                | Darbo                                         |
| ------------------------------------------------------------------------------------------------------------ | ------------------ | --------------------------------------------- |
| Daugiau spalvinimo paveikslėlių (sezonai: Kalėdos, Velykos, ruduo; gyvūnai, dinozaurai)                      | įvairovė           | mažas — kiekvienas ~20 min                    |
| **Sujunk taškus** ★ 1→N · ★★★ nuo ne vieno + klaidinantis · ★★★★ atgal · ★★★★★ po du → piešinys su detalėmis | skaičių eilė       | vidutinis                                     |
| **Spalvink pagal skaičių** (1 — raudona, 2 — mėlyna)                                                         | skaičių pažinimas  | vidutinis (tie patys SVG + skaičiai plotuose) |
| Lipdukai ant lentos (⭐🐱🌸)                                                                                 | džiaugsmas         | mažas                                         |
| Vaivorykštės pieštukas, spalvų maišymas                                                                      | džiaugsmas         | mažas                                         |
| Simetrija: piešk vienoje pusėje — atsikartoja kitoje                                                         | logika             | mažas                                         |
| Kopijuok piešinį tinklelyje (pratybų pavyzdys 02)                                                            | erdvinis mąstymas  | vidutinis                                     |
| Vedžiojimas punktyru (figūros, skaičiai, raidės)                                                             | smulkioji motorika | didelis                                       |

---

## 5. Laukiama iš founderio

- [ ] **Frazės** `06-phrases.md` (garsai — tik kai produktas galutinis).
- [ ] Raidžių klausimai 1–4 (3 skyrius).
- [ ] Lygių rodymas sesijoje: palikti kaip yra (su įgūdžio pavadinimu) / temos lygis / nerodyti (1 skyrius).
- [ ] `subitize` („parodyti trumpam“) — ar tinka, nors taisyklė „nėra laikmačių“.
- [ ] Pasauliai: ar pasaulyje tik jo objektai.
- [ ] Playtest'o pastabos po šių pakeitimų.
- [ ] Pratybų nuotraukos, eiga ir centai/eurai — `09-uzduociu-planas.md` 6 skyrius.
- [ ] Sugeneruotų 78 paveikslėlių QA programėlėje pagal `10-paveiksleliai.md`.
- [x] Codex „Partija 2026-12-17“ (2 kortelės) — žr. viršuje „Kitą kartą — trumpai“.
- [ ] Tikslų lenta: išbandyti su dukra (vaikas klijuoja ir už vakar — founderis 2026-12-18).
