# LT Mokymosi Quiz — Curriculum Learning & Knowledge Gaps | MVP planas

> [„Notion“ šaltinis](https://app.notion.com/p/420c567cfa308150b7f9ef9b84c2bbbc) · 2026-12-20 kopija. Dabartiniai sprendimai ir darbai yra [bendrame plane](../07-kas-toliau.md).

## Sprendimas dėl klasių · 2026-12-20

**Dabar vaikai renkasi veiklą pagal temą. Kiekvieną mokyklinę klasę kursime pagal oficialias Lietuvos bendrąsias programas ir tai, ko tos klasės vaikai mokosi.** Žvaigždutės rodo veiklos sunkumą. Jos nenustato vaiko klasės.

- „Kur skaičius tiesėje?“ priklauso „Skaičiams“, „Kopijuok tinklelyje“ – „Logikai ir formoms“. Šios dvi veiklos nesudaro pirmos klasės kurso.
- Planuojant klasę pirmiausia sudaryti dalykų ir mokymosi turinio žemėlapį. Prie kiekvieno gebėjimo nurodyti šaltinį, programos redakciją, klasę ar klasių koncentrą, pavyzdinę užduotį ir savarankiško atlikimo kriterijų. Atskirai žymėti, ko dar neturime. Jei programa nurodo tik koncentrą, konkrečios klasės paskirstymą tikslinti su mokytoju.
- [Matematikos bendroji programa](https://emokykla.lt/bendrosios-programos/pradinis-ugdymas/5) apima skaičių žymėjimą spindulyje. Esamos veiklos tinkamumą vertinsime pagal užduoties turinį ir skaičių ribas. [51 užduoties auditas](https://app.notion.com/p/43cc567cfa3081ec940dddc81699b43e).

---

## Būsena 2026-12-20 (repo `lt-quiz`, Claude)

**v1 veikia **[**localhost**](http://localhost)**, dukra žaidžia.** 5–7 m., lietuviškai, viskas įgarsinta. Detalus planas — repo `docs/product/07-kas-toliau.md`.

- **Užduotys:** 7 skirtukai (Skaičiai, Sudėtis, Logika, Iš gyvenimo, Raidės, Pirma klasė, Kita), 30+ kortelių, 5 lygiai, adaptyvus sunkumas. Patikra 12-19: be „atspėjimo“ triukų (teisingas ne visada vidurinis).
- **Nuotykiai (prototipai):** 🧺 Iškyla (pakviesk draugus → nupirk už visus pinigus → atvirukas); 🗝️ Meškiuko lobis — šio puslapio „Lobių paieška namuose“ (surask namuose → „Radau!“ → atsakyk paveikslėliu; skaičiai, raidė, vieta).
- **Tikslų lenta:** lipdukai, prizas, „Nepavyko – iš naujo“ su vaiko rekordu, žiedas iki prizo, atsirakinantys lipdukai.
- **Laukia founderio:** playtest (iškyla, lobis, lenta), Codex paveikslėlis `card-lobis`, naujų garsų perklausa.
- **Dar nedaryta iš šio puslapio:** bandymas su 5 kitomis šeimomis ir mokama versija (reikia viešo adreso — LATER).

## Lobių paieška namuose · 5–7 m. · 2026-12-19

**Siūlomas mokymosi režimas „Surask namuose“.** Vaikas išgirsta trumpą lietuvišką užduotį, ieško tikrų daiktų ir grįžęs pritaiko tą patį įgūdį. Pirmas bandymas be spausdintuvo, kameros ar siuntų.

Susijusi idėja [Kids Quest — Real-World Treasure Hunts](https://app.notion.com/p/3f5c567cfa308169ac31f950824a5678). Jos atskiro produkto sprendimas nesikeičia. Čia vertiname trumpą veiklą esamame mokymosi žaidime. Paklausa dar nepatvirtinta.

### Konkurentai ir pakaitalai

Vieši pasiūlymai ir pardavėjų kainos. Pardavimų apimtys nežinomos. Programėlių funkcijos vertintos pagal aprašymus.

- [Kids Toys – Dinozaurų lobio paieška](https://kidstoys.lt/preke/dinozauru-lobio-paieska-20-uzduociu-vaikams) · 9,99 € už PDF. 4–7 m., 20 užduočių, 26 lapai, diplomas, padeda suaugusysis. Tiesioginis konkurentas pagal amžių. Lyginti, per kiek laiko šeima gali pradėti žaisti.
- [Dovanų dėžutė](https://www.dovanudezute.lt/valentino-dienos-lobio-paieskos-zaidimo-korteles-spausdintos-6-12-m) · 7 € už 10 spausdintų užduočių. 6–12 m., reikia skaityti ir skaičiuoti iki 30. Galimybė aptarnauti dar neskaitančius vaikus.
- [ALPA Kids](https://alpakids.com/lt/) · 3–8 m., keturi sudėtingumo lygiai, kalba, matematika, logika. Konkurentas dėl kasdienio mokymosi laiko. Lietuvių kalbos ir lygių savaime nepakanka išsiskirti.
- [Picture Hunt](https://picturehunt.app/) · nuo 2 m., garsas dviem kalbomis, vaikas nufotografuoja radinį. Pradžia nemokama, visas turinys 24,99 USD vieną kartą. Artimiausias mokymosi per paiešką pavyzdys.
- [Treasure Hunt Creator](https://www.treasurehunt.co.nz/) · tėvai fotografuoja slėptuves, DI kuria pagal amžių pritaikytas įgarsinamas užuominas. Vien personalizavimą jau siūlo kiti.
- [SnapScout](https://apps.apple.com/us/app/snapscout-kids-scavenger-hunt/id6774196512) · 2,99 USD JAV parduotuvėje. Kamera atpažįsta daiktus pačiame įrenginyje be interneto. Pirmajam bandymui tokios funkcijos kurti neverta.

### Kaip panaudoti jau sukurtas užduotis

**Pavyzdys „Dingęs meškiuko lobis“ · 10 minučių.** Tėvai pasirenka turimus daiktus. Telefonas lieka ant stalo. Kiekvienas etapas atidengia dalį lobio paveikslėlio.

1. „Surask dvi kojines. Kiek jų bus, jei pridėsi dar vieną?“ Vaikas renkasi vieną iš trijų paveikslėlių.
2. „Surask daiktą, kurio pavadinimas prasideda garsu S.“ Tėvai patvirtina radinį. Programėlė pakartoja garsą ir pasiūlo pasirinkti tarp saulės ir katės.
3. „Padėk žaislą po kėde.“ Vaikas pasirenka tą patį santykį vaizduojantį paveikslėlį ir atveria lobį.

Jei vaikas supainiojo „po“ ir „ant“, kitoje misijoje kartoti su kitu daiktu. Paveikslėlio atsakymą ir realaus veiksmo patvirtinimą vertinti atskirai. Numatyti „Neturime šio daikto“ ir „Pakartoti“. Prieš bandymą perklausyti lietuviškus kirčius.

### Fizinė versija

Viena daugkartinė kortelių kaladė su simboliais ir sulankstomas žemėlapis. Tos pačios kortelės tinka skirtingoms misijoms. Pirmą maketą išbandyti ant popieriaus, stebėti, ar vaikas jo prašo ir antrą kartą. DI galima naudoti rengiant istorijų variantus, atsakymus patikrinti prieš publikavimą.

### Siūlomas bandymas per du savaitgalius

- [ ] Su dukra išbandyti vieną misiją ir pasižymėti, kada prireikė pagalbos.
- [ ] Penkioms kitoms šeimoms duoti dvi misijas. Užrašyti pasiruošimo minutes, pagalbos atvejus ir ar per savaitę pradėjo antrą misiją be priminimo.
- [ ] Jei bent 3 iš 5 grįžta, pasiūlyti dar 3 misijas už 4,99 € ir atskirai parodyti fizinį maketą. Tai siūloma bandymo kaina. Fiksuoti realius pirkimus.
- [ ] Jeigu šeimos žaidžia tik per šventes, tikrinti vienkartinį gimtadienio rinkinį. Jei vaikai grįžta, bet tėvai neperka, palikti kaip esamo produkto funkciją ir neskubėti gaminti atsargų.

---

> **Founder sprendimas 2026-11-26:** auditorija pakeista į **5–7 m. vaikus (ikimokyklinukai, priešmokyklinukai)**, ne 5–8 klases. Web (ALPA turi tik app). Pirmas vartotojas: founderio dukra (5 m.). Ankstesnis 5–8 kl. / NMPP scope'as NEaktualus. Next: v1 reikalavimų suderinimas.

> **Statusas:** 06b DONE (Claude, 2026-11-25) — GO DEEPER validation only + PIVOT wedge: 8 kl. matematikos NMPP spragų testas · **Rinka:** Lietuva · **Etapas:** 06b baigtas, 06c (Grok) pending · **Next action:** 06c Grok review → founder sprendimas → 07 eksperimentas (5 tėvų pokalbiai + landing su 1 diagnostiniu testu iki sausio pradžios). Repo starter paruoštas: `lt-quiz` (docs/product).

## 00 — Vieno sakinio idėja

Interaktyvi, Wordwall paprastumo mokymosi platforma Lietuvos 1–12 klasių mokiniams: **klasė → dalykas → oficialios programos tema → trumpi skirtingų tipų quizai → spragų nustatymas → tikslinis kartojimas → pažangos žemėlapis**.

**Trumpalaikis fokusas:** 5 klasė, šeši dalykai, mobilus žiniatinklio produktas. **Ilgalaikė vizija:** visos aktualios klasės, visi pagal klases dėstomi dalykai, individualizuotas mokymasis ir tėvų įžvalgos.

## 01 — Problema ir vartotojas

- Mokiniai ieško konkretaus dalyko ir temos užduočių, bet internete turinys fragmentuotas, nevienodos kokybės, ne visada atitinka naujausią LT programą.
- Vienas quizas paprastai nepasako, kokio konkretaus gebėjimo trūksta ir ką daryti toliau.
- Tėvams sunku greitai pamatyti tikrąsias vaiko žinių spragas.
- **Pirminis vartotojas:** 5 klasės mokinys; **pirkėjas:** tėvai. Mokytojai – galima atskira auditorija vėliau.
- **Hipotezė, ne faktas:** tėvai mokės už lengvai suprantamą spragų nustatymą ir kartojimą, nors nemokamų užduočių jau yra.

## 02 — Rinkos kontekstas ir konkurentai

| Sprendimas                                                 | Jau siūlo                                                                    | Iššūkis mums                                       |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------- |
| [Wordwall](https://wordwall.net/lt-lt/community/mokiniams) | didžiulis žaidimų katalogas, šablonai, bendruomenės turinys, paieška / žymos | „quizai pagal temas“ savaime nėra diferenciacija   |
| [EDUKA klasė](https://www.eduka.lt/)                       | vadovėliai, testai, mokyklinis naudojimas                                    | didelis rinkos dalyvis ir distribucijos pranašumas |
| [Edukamentas](https://edukamentas.lt/)                     | keli dalykai, konspektai, AI testai, progresas                               | artimas multi-subject konkurentas                  |
| [Elicėjus](https://www.elicejus.lt/)                       | matematika, diagnostika ir adaptacija                                        | spragų diagnostika nėra naujas išradimas           |
| [Katestai](https://www.katestai.lt/lt/)                    | matematika pagal klases ir temas, quizai                                     | nemokamų / pigių teminių užduočių pakaitalas       |
| [Skaitau Rašau](https://www.skaitaurasau.lt/)              | lietuvių kalbos užduotys ir pažanga                                          | nišinis kokybiškas konkurentas                     |
| Eduten                                                     | adaptuojama matematika, mokyklų kanalas                                      | institucinė konkurencija                           |

**Pozicionavimas:** ne „dar vienas Wordwall“, o **„Sužinok, ko nemoki, ir išmok per 10 minučių“**. Lengvesnis UX + patikrintas curriculum map + diagnostika per kelis dalykus. Ar to užtenka mokėti / pakeisti dabartinį sprendimą — dar nepatvirtinta.

## 03 — Programos ir teisinis pagrindas

- **Pagrindinis šaltinis:** [Emokykla: visos bendrosios programos](https://emokykla.lt/bendrosios-programos/visos-bendrosios-programos).
- Programas susieti su **klase, dalyku, sritimi, tema, poteme / gebėjimu**. Kai turinys pateiktas klasių koncentrais, nekurti fiktyvios tikslios vienos klasės sekos.
- Mokyklos ir mokytojai temas gali dėstyti kitokia tvarka. Nesakyti „šiandien mokykloje visi mokosi X“.
- Prieš turinio importą patikrinti 2026 m. programų pakeitimus ir versijuoti šaltinius: `curriculum_version`, `source_url`, `reviewed_at`.
- **Autorių teisės:** oficialią programą naudoti kaip taksonomijos pagrindą, bet nekopijuoti EDUKA / vadovėlių / egzaminų klausimų be leidimų. Kurti originalias užduotis; AI pasiūlymus tikrinti.
- **Vaikų privatumas:** minimalūs duomenys, be paskyros pradinė patirtis; prieš vaikų paskyras ir analitiką patikrinti BDAR, amžiaus/sutikimų, slapukų ir duomenų saugojimo reikalavimus.

## 04 — Produkto struktūra

**Vartotojo kelias:**

1. Pasirenka klasę → dalyką → temą.
2. Be registracijos pradeda „Quick test“ (\~10 klausimų, \~5 min.).
3. Mato atsakymų paaiškinimus ir preliminarias stipriąsias/silpnąsias potemes.
4. Paspaudžia „Kartoti spragą“ → trumpas paaiškinimas → 5 naujos tikslinės užduotys.
5. Matomas progresas; norint tęsti per įrenginius galima susikurti paskyrą.
6. Palaipsniui sistema sudaro žinių žemėlapį ir kartojimo rekomendacijas.

**Svarbi korekcija:** 10 klausimų nepakanka patikimai nustatyti visų spragų; rodyti „preliminarus vertinimas“, kaupti pakartotinių bandymų informaciją ir nežadėti tikslios diagnozės.

**Quiz tipai pirmam leidimui:** vieno atsakymo pasirinkimas, porų sujungimas, grupavimas, eiliškumo sudėjimas, trumpas skaitinis/tekstinis atsakymas. Vėliau: žemėlapių taškai, interaktyvios diagramos, vaizdo/garso užduotys, diktantai.

## 05 — Dalykų strategija

**Pirmosios 5 klasės kryptys (siūlymas, tikslūs pavadinimai ir temos peržiūrimi pagal BUP):**

- Matematika — skaičiai, dalumas, trupmenos, geometrija.
- Lietuvių kalba ir literatūra — rašyba, gramatika, teksto supratimas, literatūra (UX galima skaidyti).
- Anglų kalba — žodynas, gramatika, sakiniai.
- Istorija — šaltiniai, chronologija, laikotarpiai.
- Gamtos mokslai — medžiagos, organizmai, reiškiniai.
- Informatika — algoritmai, skaitmeninis raštingumas.

**Plėtra:** geografija, antroji užsienio kalba, atskiros biologijos/fizikos/chemijos kryptys, kai jos atitinka konkrečių klasių programas. Nesudėti vienodų dalykų visoms klasėms.

**MVP turinio siekis:** 6 dalykai × \~5 pradinės temos × \~10 originalių klausimų = **apie 30 temų ir 300 klausimų**. Tai pradinė aprėptis, ne „visa 5 klasės programa“. Visą oficialios programos temų medį galima indeksuoti, bet neparengtų temų nežymėti kaip prieinamų.

## 06 — MVP: būtiniausios funkcijos

- [ ] Klasės, dalykų, temų katalogas ir indeksuojami SEO puslapiai.
- [ ] Mobilus UX; quizai be registracijos.
- [ ] 4–5 pakartotinai naudojami klausimų komponentai.
- [ ] Tikrinimas, feedback ir paaiškinimas kiekvienam klausimui.
- [ ] Kiekvienas klausimas susietas su konkrečiu gebėjimu / poteme.
- [ ] Rezultatas + preliminarus spragų vaizdas.
- [ ] 5 klausimų targeted repair quiz su naujais klausimais.
- [ ] Pasirenkama paskyra pažangai išsaugoti.
- [ ] Įvykių analitika: start, completion, 2nd quiz, repair, return.
- [ ] Vidinis content admin ir publikavimo kokybės patikra.

**Ne MVP:** AI pokalbių mokytojas, mokyklų dashboardai, vartotojų kuriami vieši quizai, video kursai, native iOS/Android, sudėtingi XP / streaks, pilna 1–12 klasių aprėptis, tėvų automatinės savaitinės ataskaitos.

## 07 — Artimiausias planas (be tariamų terminų)

### Žingsnis A — Validacija prieš masinį kūrimą

- [ ] 10–15 pokalbių su 5–6 klasės vaikų tėvais ir keliais mokytojais: kaip dabar ieško užduočių, ką naudoja, kas erzina, ar mokėtų.
- [ ] 5–8 mokiniai atlieka konkurento ir mūsų koncepto užduočių scenarijus; stebėti, kur stringa.
- [ ] Patikrinti Wordwall/Edukamentas/Elicėjus/Katestai/Skaitau Rašau naudojimą, kainodarą ir tikrą skirtumą. Nespręsti iš vien landing page.
- [ ] Paprastas landing page su „5 klasės spragų testas“ + registracija laukiančiųjų sąrašui. Neprašyti vaikų asmens duomenų.

### Žingsnis B — Programos žemėlapis ir mini pilotas

- [ ] Pagal šiuo metu taikomas BUP užfiksuoti **visas 5 klasės dalykų temas** su šaltiniais ir versijomis.
- [ ] Pažymėti pirmas 2–3 prioritetines temas pilotui; joms parengti originalių klausimų banką.
- [ ] Užbaigti vieną pilną kelią: pasirinkimas → 10 klausimų → klaidos → repair quiz → pakartotinis rezultatas.
- [ ] Testuoti klausimų tikslumą su mokytoju arba dalyko specialistu.

### Žingsnis C — Ribotas viešas MVP

- [ ] Išplėsti iki šešių dalykų / \~30 temų / \~300 klausimų tik jei pilotas rodo naudojimą.
- [ ] SEO puslapiai: pvz. `/5-klase/matematika/trupmenos`, su naudingu originaliu turiniu, ne plonais šablonais.
- [ ] Supaprastintas paskyros / progreso išsaugojimas.
- [ ] Skelbti tėvų bendruomenėse, rinkti realų organinį ir tiesioginį srautą bei grįžimus.

### Žingsnis D — Go / no-go sprendimas

- [ ] Patikrinti išlaikymą, pasikartojantį naudojimą, spragų kartojimo naudą ir realias mokėjimo intencijas.
- [ ] Jei nėra vartotojų grįžimo — keisti segmentą / positioning, nestatyti dar 10 dalykų.
- [ ] Jei naudojasi, bet nemoka — testuoti tėvų ataskaitas / pažangos planą ir ribotą premium, ne automatiškai pradėti didžiulę plėtrą.

## 08 — Matavimo sistema ir hipotezės

| Rodiklis                                 | Pradinis sprendimo slenkstis (hipotezė) |
| ---------------------------------------- | --------------------------------------- |
| Pirmo quizo completion                   | ≥60 %                                   |
| Antro quizo pradėjimas                   | ≥30 %                                   |
| 7 d. grįžimas                            | ≥15 %                                   |
| Targeted repair bandymas                 | ≥20 %                                   |
| Tėvų sutikimas išbandyti mokamą produktą | ≥10 %                                   |

Tai **ne rinkos benchmarkai**. Papildomai matuoti: klaidų rodiklį klausimuose, laiką iki pirmo quizo, sprendimo kokybę, page→quiz conversion, tikrą pakartotinį to paties gebėjimo rezultatą. Nustatyti imties dydį prieš išvadas.

## 09 — Monetizacija ir distribucija

- Pradžioje B2C: vaikas naudoja, tėvas moka; free pagrindiniai quizai, premium — pilnas progresas, adaptuotas kartojimas, keli vaikai, tėvų suvestinė.
- Kainos **hipotezė**, ne sprendimas: patikrinti mažesnę nei viso turinio konkurentų platformų kainą (pvz., 4,99–9,99 €/mėn.) ir metinį planą per realius mokėjimo testus.
- Pagrindinis kanalas: LT SEO pagal „5 klasė + dalykas + tema + testas“, taip pat mokinių/tėvų rekomendacijos ir aktualios bendruomenės.
- Mokyklų B2B tik vėliau, kai turime vartojimo / efektyvumo duomenų; ilgi pardavimo ciklai.
- Konkurentų mokama paklausa neįrodo, kad mokės už mūsų produktą.

## 10 — Aukšto lygio techninė kryptis

- Next.js + React + TypeScript + Tailwind; PostgreSQL, Prisma/Drizzle (apsispręsti pilotuojant).
- Esminės esybės: `Grade`, `Subject`, `CurriculumVersion`, `Topic`, `Skill`, `Question`, `QuestionVariant`, `Attempt`, `SkillProgress`.
- Atsakymo tikrinimas turi būti deterministinis kai įmanoma; nepasitikėti LLM vieninteliu teisėju.
- Autorinė turinio pipeline: programa → tema → gebėjimai → klausimų variantai → patikra → publikuoti; peržiūros statusas ir klaidų taisymo istorija.
- Progreso saugojimas neprivalomas anonymous pilotui; paskyrų poreikis vertinamas pagal realius grįžimus.
- Tech architektūros / pilno backlog dar nefiksuoti, kol nepraeita produkto validacija.

## 11 — Galutinis produktas (north star)

- 1–12 klasių oficialios programos katalogas su versijomis ir skirtingomis dalykų struktūromis.
- Kiekvienai potemei pakankamai originalių, skirtingo sudėtingumo interaktyvių klausimų.
- Adaptuojamas kartojimo kelias, spaced repetition, mokinio žinių žemėlapis, sklandus tęstinumas tarp klasių.
- Tėvų profilis su kelių vaikų pažanga ir pagalbos pasiūlymais; mokytojų klasės ir užduočių priskyrimas tik atskirai validavus.
- Prieinamumas, mobilus UX, skaidrus mokinio duomenų valdymas, laikui bėgant įrodymais grįstas mokymo veiksmingumas.
- Aiški sąlyga plėtrai: retention + mokama vertė + tvarus turinio QA, o ne vien didelis klausimų skaičius.

## 12 — Svarbiausi rizikos klausimai

1. Ar kasdienio mokymosi problema pakankamai skaudi mokiniams ir mokantiems tėvams?
2. Ar kuo nors geresni už Wordwall / EDUKA / Edukamentas / Elicėjus / Katestai?
3. Ar 6 dalykai nėra per platus pradinis launch, dėl kurio nukenčia kokybė?
4. Kaip užtikrinti, kad AI nesukurtų neteisingų atsakymų ar klaidinančių paaiškinimų?
5. Kiek realiai kainuos turinio ekspertų tikrinimas ir įsigijimas vartotojų?
6. Ar diagnostika pagerins žinias, ar tėvai matys tik gražias spalvotas korteles?
7. Ar nemokamų sprendimų gausa neleis pasiekti mokančių vartotojų?

**Sprendimas dabar:** idėja verta mažo eksperimento, bet **dar nevaliduota**. Neplėsti iki visų dalykų / klasių, kol pilotas neparodo realios naudos.

## 13 — Nuorodos ir šaltiniai

- [Wordwall — mokiniams](https://wordwall.net/lt-lt/community/mokiniams)
- [Emokykla — bendrosios ugdymo programos](https://emokykla.lt/bendrosios-programos/visos-bendrosios-programos)
- [ŠMSM — programų pakeitimai](https://smsm.lrv.lt/)
- [Edukamentas](https://edukamentas.lt/)
- [Elicėjus](https://www.elicejus.lt/)
- [Katestai](https://www.katestai.lt/lt/)
- [Skaitau Rašau](https://www.skaitaurasau.lt/)
- [EDUKA](https://www.eduka.lt/)

**Pastaba:** konkurencijos išvados yra pirminė analizė iš šio pokalbio; kainos ir funkcijos turi būti pakartotinai patikrintos prieš komercinį sprendimą.

- [06b — Claude independent review (06b-REVIEW.md)](01-06b.md)

- [Konkurentų analizė (2026-11-25)](02-konkurentai.md)

- [Synthesis Tutor & Dino Mokyklėlė — UX, žaidimai, animacijos ir MVP įžvalgos](03-synthesis-dino.md)

- [Iškyla ir šeimos misijos · 5–7 m. bandymo planas](04-misijos.md)

- [51 užduoties auditas · sunkumas penkiamečiui ir spėjimo būdai · 2026-12-20](05-auditas.md)
