# Synthesis Tutor & Dino Mokyklėlė — UX, žaidimai, animacijos ir MVP įžvalgos

> [„Notion“ šaltinis](https://app.notion.com/p/428c567cfa3081eb8fb1c892d7d04635) · 2026-12-20 kopija. Dabartiniai sprendimai ir darbai yra [bendrame plane](../07-kas-toliau.md).

> **Konkurentų / UX tyrimas · 2026-11-30.** Ši analizė parengta iš mūsų ankstesnio pokalbio ir keturių vartotojo pateiktų reklaminių ekrano nuotraukų. Produkto funkcijų, apimties ir kainų viešus teiginius būtina peržiūrėti prieš priimant investicinį sprendimą. **Svarbu:** šio projekto dabartinis pagrindinis segmentas — **5–7 metų vaikai**, todėl anksčiau svarstytas 5 klasės turinys čia pateikiamas tik kaip ankstesnė idėja, o MVP rekomendacijos pritaikytos naujam segmentui.

## 00 — Santrauka

- **Synthesis Tutor** stipriausias kaip pedagoginio interaktyvumo pavyzdys: vaikas ne tik atsako, bet tiesiogiai manipuliuoja matematiniais objektais, gauna pagalbą ir mato skaičiaus reikšmę.
- **Dino Mokyklėlė** stipriausias kaip **vietinis tiesioginis ikimokyklinio / priešmokyklinio amžiaus konkurentas**: lietuviškas turinys, garsas, veikėjai, skirtingi minižaidimai ir galimybė veikti be nuolatinės tėvų pagalbos.
- **Mūsų galimas skirtumas:** web-first, greitas atsidarymas be diegimo, originalios trumpų veiklų sekos, matomas gebėjimų progresas tėvams, gerai patikrintas 5–7 m. LT ugdymo turinys. Tačiau šis skirtumas dar **nevaliduotas**; ypač reikia patikrinti, ar tėvams patogesnis web, o ne app.
- **Nepakanka:** vien nukopijuoti minižaidimus, dino personažą ar Synthesis tamsų foną.

## 01 — Synthesis Tutor: produktas ir turinys

**Puslapis:** [Synthesis Tutor](https://www.synthesis.com/tutor) · [Synthesis](https://www.synthesis.com)

**Auditorija:** JAV K–5 / maždaug 5–11 m.; matematika (nėra automatinio 1:1 atitikmens Lietuvos klasėms).

**Viešai pristatomos matematikos sritys:**

- Counting & Cardinality — skaičiai ir kiekiai.
- Addition — sudėtis.
- Subtraction — atimtis.
- Multiplication — daugyba.
- Division — dalyba.
- Fractions — trupmenos.
- Algebraic Thinking — algebrinis mąstymas.
- Papildomos skaičių supratimo ir matematinės logikos temos.

**Kiek siūlo:** pristato K–5 programos aprėptį, interaktyvias pamokas, flashcards / skirtingas veiklas ir adaptuojamą pagalbą. Ankstesnėje analizėje paminėtos reklaminės nuorodos į „50+ lessons“, tačiau **dabartinis tikslus aktyvių pamokų, užduočių ir žaidimo šablonų skaičius nepatvirtintas**. Nereikia skelbti spėjamo skaičiaus kaip fakto.

**Mokymo principas:** problema → bandymas su vizualiais objektais → pagalba → atnaujintas bandymas → supratimo patikrinimas; skiriasi nuo ABCD testo su galutiniu balu. AI ir adaptacijos teiginiai yra produkto kūrėjo deklaracijos, nepriklausomo efektyvumo įrodymo šiame tyrime nėra.

### Synthesis — vizualinis ir UX auditas iš vartotojo ekrano

- Tamsiai mėlynas / beveik juodas fonas, minimalus dekoras, aukštas matematikos objektų kontrastas.
- Didelės spalvotos kaladėlės: juodos, žalios, oranžinės, mėlynos ir kitos; geometriškai aiškūs vienetai / dydžiai.
- Planšetės horizontali sąsaja. Kairėje trumpa instrukcija / pagalbos tekstas; viršuje matematinė išraiška ir „Submit“; dešinėje spalvotų objektų rinkinys.
- Pavyzdys iš reklamos: trys nežinomi dėmenys ir suma 9; vaikas dėlioja blokų grupes, kad rastų tinkamą išraišką.
- Dizaino esmė: **mokomoji sąveika yra pagrindinis vizualus elementas**, o ne dekoratyvus žaidimas aplink standartinį klausimą.
- **Matoma statiniame kadre:** objektų pozicija, pasirinkimo sąsaja, ranka liečianti ekraną. **Nėra patvirtinta iš statinių kadrų:** tiksli objektų įsikabinimo, perėjimų, garso ar reakcijos animacijų seka / trukmės.

### Synthesis — funkcijos ir potencialiai naudingos mechanikos

| Funkcija                               | Ką duoda vaikui               | Pritaikymas mums                            |
| -------------------------------------- | ----------------------------- | ------------------------------------------- |
| Skaičių kaladėlės / virtualūs objektai | Pažinimas per veiksmą         | Pirmasis interaktyvus skaičiavimo žaidimas  |
| Objektų grupavimas / skaidymas         | Skaičiaus sudėties supratimas | Sudėties / atimties veiklos 5–7 m.          |
| Vizualus kontekstas                    | Sąvokos tampa konkrečios      | Animacijos kaip paaiškinimas, ne triukšmas  |
| Užduočių adaptacija                    | Pagalba po klaidos            | Iš anksto suprogramuotos pagalbos taisyklės |
| Progreso / temų būsena                 | Aiškus tęstinumas             | Paprasta vaikui ir tėvui suprantama pažanga |

### Synthesis — kaina ir monetizacija

Ankstesnėje paieškoje buvo matoma **\$29/mėn.**, **\$119/metus**, taip pat kituose kainodaros elementuose **\$239/metus** (Pro) ir brangesnis live mokymo variantas. Ten pat nustatyta, kad vieši planų aprašai gali būti nenuoseklūs; kainas ir planų sudėtį **privaloma patikrinti prieš lyginant ekonomiškai**, taip pat skiriasi pirkimas per App Store ir svetaine.

### Synthesis — vartotojų reakcijos

**Pirmesnėje analizėje aptartos viešų App Store / Trustpilot / Reddit reakcijų temos; tai ne reprezentatyvi apklausa.**

- **Giria:** matematikos supratimą per veiksmą, vaiko motyvaciją, savarankiškumą, padrąsinančią pagalbą, temų atrakinimą.
- **Kritikuoja / mini:** palyginti aukštą kainą, techninius garso / mikrofono trikdžius, kai kur kartojimą ar ribotą matomumą į progresą, turinio sudėtingumo ribas ir support problemas.
- Ankstesnėje analizėje minėtas JAV App Store **4,6/5**, bet reitingas dinamiškas, būtina pakartotinė patikra; kai kurie „Synthesis“ atsiliepimai apima ir kitus produktus, ne vien Tutor.
- Nereikėtų tvirtinti, kad platforma objektyviai pagerina pasiekimus, nepatikrinus nepriklausomų rezultatų.

**Mūsų išvada:** Synthesis geriausia skolintis metodą (mokytis manipuliuojant), o ne būtinai vizualinį tamsų stilių ar realaus laiko AI.

## 02 — Dino Mokyklėlė: produktas ir turinys

**Puslapis:** [Dino Mokyklėlė](https://dinomoki.com/lt) · [App Store paieška](https://apps.apple.com/lt/search?term=Dino%20Mokykl%C4%97l%C4%97)

**Auditorija:** maždaug 3–7 metų vaikai; tiesiogiai kertasi su mūsų dabar pasirinktu 5–7 m. segmentu. Lietuviškas produktas su įgarsinimu.

**Kūrėjo deklaruota apimtis ankstesnio tyrimo metu:** **78 žaidimai**, beveik **400 lygių / sudėtingumo variantų**, **18 nemokamų žaidimų**, likę \~60 mokami. „400 variantų“ nėra 400 skirtingų mechanikų. Patikrinti, ar šie skaičiai atnaujinti.

### Dino — ugdymo kategorijos

1. Raidės: abėcėlė, raidžių garsai, vedžiojimas.
2. Skaitymas: skiemenys, žodžiai, sakiniai.
3. Skaičiai: kiekiai, skaičių atpažinimas, sudėtis, atimtis.
4. Spalvos ir figūros: rūšiavimas, atpažinimas, formos.
5. Dėlionės ir galvosūkiai: atmintis, loginės sekos, labirintai.
6. Gamta ir dinozaurai: gyvūnai, augalai, dinozaurai.
7. Judesys ir muzika: garsai, instrumentai, ritmas.
8. Aš ir pasaulis: emocijos, mandagumas, kasdienis saugumas.

**Konkrečios veiklos, aptartos ankstesnėje analizėje:**

- „Burtų raidė“: keisti raidę žodyje ir gauti naują žodį.
- Skiemenų traukinukas, raidžių vedžiojimas.
- Skaičiavimo ir sudėties užduotys su paveikslėliais.
- Paveikslėlio atidengimas atsakinėjant.
- Vamzdelių / vandens kelio dėlionė.
- Svarstyklių palyginimas, laikrodžio nustatymas.
- Dinozaurų kaulų paieška ir surinkimas.
- Emocijų / elgesio situacijų žaidimai.

### Dino — vizualinis ir UX auditas iš dviejų vartotojo reklaminių kadrų

**„Burtų raidė“ ekranas:**

- Violetinis tamsus magiškas kambarys su lentynomis, lango arka, mėnuliu, žvakėmis, knygomis ir mažomis dekoracijomis.
- Užduoties zona centre: keturių raidžių žodis, didelės spalvotos perkeliamos raidžių kaladėlės, magnifying glass iliustracijos.
- Viršuje žaidimo pavadinimas, žvaigždučių progress ir garso / pagalbos valdikliai.
- Žalias dinozauriukas su kepure apačioje kairėje, iliustruotas scenos personažas, ne vien logo.
- Viena svarbi mechanika: vaikas gali keisti vieną raidę ir stebėti, kaip keičiasi žodis.

**„Mokosi skaičiuoti“ ekranas:**

- Šviesiai mėlynas dangus, debesys, pieva, pieštinė saulė ir augalai; labai skiriasi nuo violetinės raidžių temos.
- Centre aiški kortelė **2 + 3 = 5** su obuolių iliustracijomis, po ja trys dideli apvalūs spalvoti atsakymų mygtukai.
- Pabrėžtas ne vien tekstinis skaičius, o realių daiktų kiekis. Daug žvaigždučių ir džiugus žalias personažas.
- Tai rodo, kad skirtingos temos turi skirtingas vaizdines scenas, bet nuoseklią personažo, mygtukų ir atlygio kalbą.
- Statinis reklaminis kadras **neleidžia patvirtinti tikslaus animacijos scenarijaus** (pvz. kiek kartų personažas pašoka).

### Dino — animacijos / garso sistema

**Stebėta vizualiai:** žvaigždžių efektai, kelios dino emocinės pozos, ryškūs paspaudžiami atsakymo objektai, progreso žingsniai, didelės kilnojamos raidės, ikoninė pagalba ir garsiakalbio valdymas.

**Projektavimo rekomendacijos, NE patvirtintas Dino veikimo aprašas:**

- Personažas mirkteli / trumpai šokteli po sėkmės.
- Žvaigždutės trumpam išsiskleidžia po teisingo atsakymo.
- Drag-and-drop kortelės pritraukiamos prie taikinio.
- Atsakymo mygtukas švelniai susitraukia ir grįžta.
- Aiškus teisingo / klaidingo atsakymo garsas, atskirai galimybė išjungti garsą ir pakartoti įgarsinimą.
- Judesiai turi padėti suprasti veiksmą, neužtempti srauto ir neerzinti vaikų.

### Dino — monetizacija / privatumas

Ankstesnės analizės metu kūrėjas deklaravo **18 nemokamų žaidimų**, likusius per prenumeratą; neprivaloma registracija, lietuviški įgarsinimai, naudojimas neprisijungus, be reklamų pačioje programoje, įrenginyje saugomas progresas, tėvų apsaugoti pirkimai. Tiksli dabartinė kaina nepatvirtinta.

### Dino — vartotojų reakcijos ir ribos

**Nepakanka nepriklausomų viešų atsiliepimų**, kad sąžiningai įvardytume pagrindinius realių vartotojų pasitenkinimo ar nepasitenkinimo veiksnius. Kūrėjo komunikacijoje akcentuojama:

- gimtoji lietuvių kalba ir žmogaus įgarsinimas;
- savarankiškas vaiko naudojimas dar nemokant skaityti;
- reklamos nebuvimas;
- saugumas, paprastumas, daug veiklų;
- sunkumo lygių augimas.

Šie teiginiai yra **produktinė vertės hipotezė**, ne nepriklausomų klientų apklausos rezultatai.

**Mūsų išvada:** Dino yra stiprus tiesioginis konkurentas naujam 5–7 m. segmentui. Vien turėti lietuviškų žaidimų nepakanka; būtina patikrinti, kas paskatintų tėvus pereiti į mūsų web produktą.

## 03 — Palyginimas vienoje vietoje

| Kriterijus         | Synthesis Tutor                      | Dino Mokyklėlė                                 | Mūsų tikslas                                       |
| ------------------ | ------------------------------------ | ---------------------------------------------- | -------------------------------------------------- |
| Fokusas            | Matematikos supratimas               | Platus ikimokyklinis lavinimas                 | 5–7 m. LT ugdymo temos                             |
| Mokymosi būdas     | Vizualūs manipuliuojami objektai     | Trumpi įvairūs minižaidimai                    | Abi kryptys, mažas kokybiškas rinkinys             |
| Vizualai           | Tamsus, ryškūs matematiniai objektai | Spalvingos teminės iliustracijos ir personažas | Šviesus, nuoseklus, žaismingas web UI              |
| Adaptacija         | Deklaruojama AI / įterpta pagalba    | Sudėtingumo lygiai                             | Iš pradžių taisyklėmis grįsta                      |
| Turinys            | K–5 matematika                       | 8 ugdymo kategorijos                           | Pradžioje skaitymas / kalba / skaičiai / logika    |
| Stiprus pranašumas | Mokymas per veiksmą                  | Lietuviška aplinka + turinio plotis            | Web prieiga + tėvų matoma pažanga, jei validuosime |
| Didžiausia rizika  | Didelė techninė / turinio kaina      | Artima konkurencija mūsų segmentui             | Silpna diferenciacija ir įsigijimo kaštai          |

## 04 — Kaip konkrečiai pritaikyti dabartiniam 5–7 m. projektui

**Pagrindinis produktinis principas:** „**Išbandyk → suprask → pakartok → pasidžiauk progresu**“, o ne „dar viena 10 klausimų viktorina“.

**Siūlomi penki pradiniai žaidimų komponentai:**

1. **Pasirink vieną atsakymą:** 2+3 su daiktų vaizdais, balsu skaitoma instrukcija.
2. **Perkelk objektą:** raidė į žodį, daiktas į grupę.
3. **Sujunk poras:** raidė ↔ garsas, skaičius ↔ kiekis.
4. **Surikiuok:** skaičiai, skiemenys, įvykių ar veiksmų seka.
5. **Manipuliuok kiekiais:** dėliok 2+3 iš realiai matomų taškų / obuolių / kaladėlių.

**Pirmoji vertikalaus piloto tema:** sudėtis iki 10 su trimis būdais (pasirinkimas → kaladėlės → naujas patikrinimas). Kitas aukštos vertės variantas — raidžių / garsų susiejimas su lietuvišku įgarsinimu.

**Vartotojo kelias (be paskyros):**

- Tėvas atidaro nuorodą → pasirenka 5–7 m. lygį / veiklą.
- Vaikas girdi trumpą lietuvišką instrukciją ir atlieka 3–5 min. užduotį.
- Po klaidos iškart pasirodo vizualus pagalbos žingsnis, ne vien raudona X.
- Po kelių skirtingų klausimų rodomas nedidelis pasiekimas ir kita siūloma veikla.
- Tėvui paprastai paaiškinama, kokie gebėjimai praktikuoti, tačiau vienas bandymas nėra patikima diagnostika.

### Siūlomas vizualinis stilius

- Šviesūs pagrindiniai ekranai, aiškus kontrastas ir dideli lietimo taikiniai.
- Spalvos naudojamos funkciškai: vienas veiksmas, vienas akcentas; skirtingi dalykai gali turėti skirtingus fonus.
- Iliustracija turi sietis su užduotimi (obuoliai, kaladėlės, raidės), ne būti vien dekoracija.
- Personažas neprivalomas; testuoti su vaikais, ar jis didina norą mokytis, ar blaško.
- Garsinė instrukcija, aiškus pakartojimo mygtukas; tekstinė alternatyva.
- Efektams turėti reduced-motion ir mute nustatymus.

### Siūlomos mūsų animacijos, ne konkurentų matavimai

| Judesys                       | Pradinė gairė            |
| ----------------------------- | ------------------------ |
| Mygtuko reakcija              | 100–150 ms               |
| Perkelto objekto pritraukimas | 150–250 ms               |
| Teigiamas feedback            | 300–500 ms               |
| Klaidos signalas              | 200–300 ms, be gąsdinimo |
| Naujos veiklos atrakinimas    | 500–800 ms               |
| Naujos užduoties perėjimas    | 150–250 ms               |

## 05 — MVP pakeitimo pasiūlymas (dar nepatvirtintas sprendimas)

**P0 (pilotui):**

- [ ] Vienas web kelias be diegimo, registracija nebūtina.
- [ ] Sudėtis iki 10: 2–3 skirtingos mokymosi sąveikos.
- [ ] Lietuviškos įgarsintos instrukcijos.
- [ ] Aiškus feedback ir pagalba po klaidos.
- [ ] Nedidelis tėvų rezultatų paaiškinimas.
- [ ] Pakartotinio apsilankymo ir užduoties užbaigimo matavimas, vaikų privatumo patikra.
- [ ] 5 vaikų naudojimo stebėjimai su tėvais; bent kelios sąveikos su pakartotiniu naudojimu.

**P1 (tik po piloto):**

- [ ] 4–5 bendri žaidimų šablonai.
- [ ] Antra turinio sritis (raidės / garsai / skiemenys).
- [ ] Gebėjimų progreso istorija, taisyklių pagrindu parenkamas kartojimas.
- [ ] Paprastas turinio administravimas ir kokybės tikrinimas.
- [ ] Tikrinama galimybė tėvams mokėti už progresą / papildomas temas.

**P2 / vėliau:** personažai / teminiai pasauliai, išplėstinės animacijos, tėvų dashboard, mokėjimai, kuratorinis multi-domain turinys, AI pagalba (tik su pedagogine ir faktine kontrole), papildomi amžiaus lygiai.

**Nevertėtų daryti iškart:** 78 žaidimų, 400 lygių, sudėtingo AI voice tutor, visas 1–12 klases, nuolatinės animacijų „fejerverkų“ sistemos.

## 06 — Ką tikrinti toliau: vartotojai, o ne vien feature sąrašas

- [ ] Palyginti realiai naudojant Dino ir mūsų prototipą: ar 5–7 m. vaikas sugeba atlikti užduotį be suaugusiojo instrukcijų?
- [ ] Patikrinti, ar web prieš native app yra **pranašumas ar trūkumas**, ypač planšetėse.
- [ ] Įvertinti lietuviško garso įrašymo / priežiūros kainą.
- [ ] 5 tėvų pokalbiai: esamos apps, mokama suma, kas erzina, ko trūksta.
- [ ] 5 vaikai: 3–5 min. veikla, kur stringa, ar nori grįžti.
- [ ] Matavimai: pirmo žaidimo pradžia ir užbaigimas; ar prasideda antra veikla; ar vaikas pakartoja po kelių dienų; ar pagalba padeda išspręsti naują užduotį.
- [ ] Patikrinti Dino naujausią kainodarą, turinio skaičių ir parduotuvių atsiliepimus; Synthesis dabartines kainas ir atskirti produkto atsiliepimus nuo bendros Synthesis mokyklos.

## 07 — Nuorodos / įrodymai

- [Synthesis Tutor](https://www.synthesis.com/tutor)
- [Synthesis pagrindinis puslapis](https://www.synthesis.com/)
- [Dino Mokyklėlė](https://dinomoki.com/lt)
- [Dino Mokyklėlė – App Store paieška](https://apps.apple.com/lt/search?term=Dino%20Mokykl%C4%97l%C4%97)
- **Pirminiai vizualiniai šaltiniai:** 4 vartotojo pateikti 2026-11-29 reklaminiai ekranai (Synthesis žaidimas, Synthesis svetainė, Dino raidžių žaidimas, Dino skaičiavimo žaidimas). Vaizdai nėra automatiškai įkelti į Notion; jų aprašas išsaugotas šiame puslapyje.
- [LT Mokymosi Quiz — Curriculum Learning & Knowledge Gaps | MVP planas](https://app.notion.com/p/420c567cfa308150b7f9ef9b84c2bbbc)

**Sprendimo statusas:** tyrimas užfiksuotas, **MVP pakeitimai yra rekomendacijos, ne patvirtintas founder sprendimas**. Pagrindinio projekto 5–7 m. auditorijos krypties nekeisti be atskiro sprendimo.
