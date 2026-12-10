# Užduočių planas pagal amžių — sunkesnės ir „iš gyvenimo“

**Sukurta:** 2026-11-29. **Founderis:** „labai jau paprastos 5 metų vaikui… ypač užduotys su realiu panaudojimu bus gerai“.
Šis failas — **ką kurti toliau** (užduočių tipai, amžius, prioritetas). Paveikslėliai šioms užduotims — `10-paveiksleliai.md`.
Bendra eiga — `07-kas-toliau.md`. Senesnis idėjų bankas (ne tik matematika) — `08-ka-ismokti.md`.

---

## 1. Kodėl dabar per lengva

| Priežastis                                                                        | Kas daroma                                                                         |
| --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Kiekvienas įgūdis prasideda nuo **1 lygio** — 5-metei pirmos užduotys per lengvos | **„Pradinis lygis“** tėvų zonoje (lengvai / vidutiniškai / sunkiau) — žr. 4 skyrių |
| Net **5 lygis** daugumoje tipų — iki 10, vienas žingsnis                          | Naujas **6–7 lygis** esamiems tipams (iki 20, du žingsniai) — 3.B                  |
| Užduotys „sausos“: skaičiuok, palygink                                            | **Užduotys iš gyvenimo** (parduotuvė, laikrodis, svarstyklės, dalinimas) — 3.A     |

---

## 2. Ką moko Synthesis Tutor (founderio nuoroda, 5–11 m.)

Oficialūs Synthesis žinių bazės puslapiai neatsidarė (404), todėl remiamasi jų puslapiu ir apžvalgomis:

- **Temos:** sudėtis, atimtis, **skaičiaus sandara (vienetai, dešimtys, šimtai)**, daugyba, dalyba, trupmenos; dar tekstiniai uždaviniai, geometrijos ir tikimybių pradmenys. Tai JAV K–5 programa (≈ 1–5 kl.).
- **Amžius:** rašo „5–11“, bet tėvai apžvalgose sako, kad realiai **nuo 6–7 m.**: reikia skaityti ir rašyti klaviatūra. Founderio nuotraukoje rodomas „325 − 148“ stulpeliu, o tai jau **2–3 klasė**.
- **Ko iš jų verta pasimokyti:** skaitmenų spalvos pagal vietą (vienetai, dešimtys, šimtai), tuščios vietos atsakymui, viena aiški užduotis ekrane, „tutor“ balsas.
- **Kaip atrodo pamoka (iš apžvalgų):** balsas veda per uždavinį, vaikas atsako **tempdamas ekrane** kubelius, šokinėdamas skaičių tiese, dėliodamas trupmenų dalis, arba balsu. Ta pati idėja rodoma keliais būdais (kubeliai → tiesė → uždavinys). Viena tėvų pastaba: 6-metis išlaiko dėmesį ~15 min.
- **Ką kritikuoja:** įgūdis „įskaitomas“ po 1–2 teisingų ir prie jo **nebegrįžtama** (nėra kartojimo); kai kam per lengva; apžvalgose minima: „jei darželinukas dar mokosi skaičiuoti, bus sunku“.
- **Mums iš to:** (1) **kartojimas** — retkarčiais grąžinti jau išmoktus įgūdžius į sesiją; (2) **ta pati sąvoka keliais vaizdais** (objektai → skaičių tiesė → skaičiai), tai tinka M2, M4, M5; (3) sesija ~8 užduočių (~10 min.) — gerai.
- **Ko neradau:** viešo pamokų sąrašo po vieną nėra. Oficialūs mokymo programos puslapiai grąžina 404, o tikslų turinį matytų tik išbandžius programėlę (yra nemokamas bandymas).
- **Kuo mes kitokie:** lietuviškai, **be skaitymo** (viskas balsu), 5–7 m. pradžia, piešimas, užduotys iš gyvenimo (eurai, laikrodis), jokių paskyrų ir serverio.

**Išvada:** Synthesis prasideda ten, kur mes baigiam (≈ 7 m.). Nuoseklus kelias: **mes 5–7 m. → vėliau „vyresniems“ (7–9 m.) su skaičiaus sandara ir stulpeliais, kaip Synthesis.**

Šaltiniai: [synthesis.com/gift](https://synthesis.com/gift) · [homeschoolfox review](https://homeschoolfox.com/curriculum/synthesis-tutor) · [aitoolsforkids review](https://www.aitoolsforkids.com/blog/synthesis-tutor-review-ai-math-tutor-for-kids) · [brighterly review](https://brighterly.com/blog/synthesis-tutor-review) · [App Store](https://apps.apple.com/us/app/synthesis-math-tutor-for-kids/id6448335635) · [homeschoolclarity](https://homeschoolclarity.com/synthesis-tutor-review/) · [kritika (Medium)](https://medium.com/@mattdaw7/improving-synthesis-tutoring-a108c7d6fc4c) · [A. Matuschak užrašai](https://notes.andymatuschak.org/zN24T3P8FH7F73F6gBy4XCM)

---

## 3. Naujos užduotys

Žymėjimas: **Amžius** 🟢 5–6 m. (dabar) · 🟡 6–7 m. · 🟠 7–9 m. (vėliau) · **Prioritetas** ★★★ pirmiausia.
**UI:** „yra“ = tinka esama mechanika (`choice`, `multiSelect`, `dragToSlot`…), „naujas“ = reikia naujo komponento.
**Paveikslėliai:** id iš `10-paveiksleliai.md`. Skaičiai, monetos, laikrodis, svarstyklės, kubeliai ir figūros **piešiami SVG kodu** (`assets.md`: tikslumui), todėl jiems generuoti paveikslėlių nereikia.

### 3.A Iš gyvenimo (founderio prioritetas)

| #   | Užduotis                                                                                                                         | Amžius | Kaip atrodo                                                                                                                             | UI                                         | Paveikslėliai                 | Prior. |
| --- | -------------------------------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------- | ------ |
| G1  | **Parduotuvė: kiek kainuoja?** ✅ 2026-11-29                                                                                     | 🟢→🟡  | Prekė su kaina centais; vaikas spaudžia monetas (1, 2, 5 ct), kol suma lygi kainai, tada ✓. L1 kaina 1–5 ct, L5 iki 20 ct, vėliau eurai | naujas (`payCoins`, panašus į `makeCount`) | prekės `shop-*` (12)          | ★★★    |
| G2  | ✅ **Ką gali nusipirkti?** (2026-12-08, „Ką nupirksi?“: lygiai tiek, kiek monetų)                                                | 🟡     | Turi 🪙5 ct; iš 3 prekių su kainomis rink, kurią gali nusipirkti (L5: dvi kartu)                                                        | yra (`choice` / `multiSelect`)             | `shop-*`                      | ★★     |
| G3  | **Kiek grąžos?**                                                                                                                 | 🟠     | Moki 10 ct, kainuoja 7 ct — kiek gausi atgal?                                                                                           | yra (`choice`)                             | `shop-*`                      | ★      |
| G4  | ~~**Svarstyklės: kas sunkesnis?**~~ ❌ išimta 2026-11-30 (founderis: „nesąmoningas, labai lengvas, viskas aišku po kelių kartų“) | 🟢     | Dvi lėkštės su daiktais, viena nusvirusi; „Kuri pusė sunkesnė?“ L4–5: „Kiek 🍎 reikia, kad susilygintų?“                                | naujas (`Balance` SVG)                     | `weigh-*` (6) + esami vaisiai | ★★★    |
| G5  | ✅ **Laikrodis** (2026-12-08: pilnos, pusės, „po 2 valandų“; rodyklės sukimas — dar ne)                                          | 🟡     | Rodyklinis laikrodis (SVG): pilnos valandos, vėliau pusvalandžiai. „Kiek valandų?“ ir „Nustatyk 3 valandą“ (sukti rodyklę)              | yra `choice`; nustatymui — naujas          | — (SVG)                       | ★★     |
| G6  | ✅ **Dienos tvarka** (2026-12-10, „Kas po ko?“: 8 pasakojimai, L4–5 netinkantys)                                                 | 🟢     | 3–4 paveikslėliai (pusryčiai, darželis, vakarienė, miegas) — sudėk eilės tvarka                                                         | yra (`orderSlots`)                         | `day-*` (6)                   | ★★★    |
| G7  | ~~**Padalink po lygiai**~~ ❌ išimta 2026-11-30 (founderis: „visos tokios pat, po 2 reikia įdėti, nesąmoninga“)                  | 🟢→🟡  | 6 sausainiai, 2 meškiukai — tempk/spausk po vieną kiekvienam, kol visiems po lygiai. Dalybos pradžia                                    | yra (`sortToBins`)                         | `share-*` (5)                 | ★★★    |
| G8  | **Išmatuok kaladėlėmis**                                                                                                         | 🟢     | Daiktas ir kaladėlių eilė po juo — „Kiek kaladėlių ilgio pieštukas?“ L4–5: kuris ilgesnis ir per kiek                                   | yra (`choice`)                             | `measure-*` (6)               | ★★     |
| G9  | **Kalendorius: savaitės dienos**                                                                                                 | 🟡     | „Šiandien pirmadienis. Kokia diena rytoj?“ (7 spalvoti langeliai)                                                                       | yra (`choice`)                             | — (SVG)                       | ★      |
| G10 | **Stalo serviravimas: po vieną**                                                                                                 | 🟢     | 4 lėkštės, padėk prie kiekvienos šakutę (vienas su vienu — skaičiaus esmė)                                                              | yra (`dragToSlot`)                         | `table-*` (3)                 | ★★     |

### 3.B Sunkesnė matematika (tas pats tipas, nauji lygiai)

| #   | Užduotis                                                         | Amžius | Kaip atrodo                                                                      | UI                                   | Prior. |
| --- | ---------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------- | ------------------------------------ | ------ |
| M1  | ✅ **Pradinis lygis tėvų zonoje** („Visiems įgūdžiams“ 1–5)      | visi   | „Lengvai / Vidutiniškai / Sunkiau“ → visi įgūdžiai pradeda nuo L1 / L3 / L5      | yra                                  | ★★★    |
| M2  | **Skaičiai iki 20** (skaičiuoti, rasti, palyginti)               | 🟡     | L6–7 esamiems skaičių tipams; objektai dešimtukais (10 + 3)                      | yra                                  | ★★★    |
| M3  | **Dviejų žingsnių uždaviniai**                                   | 🟡     | „Turėjai 5, gavai 2, atidavei 3. Kiek liko?“ — paveikslėliai keičiasi po žingsnį | yra                                  | ★★     |
| M4  | ✅ **Skaičių tiesė: šuoliukai** (2026-12-08, „Varlytė šokinėja“) | 🟡     | Varlytė ant tiesės 0–10 (vėliau 20): „Iš 3 šokk +4 — kur nusileis?“              | naujas (`NumberLine`)                | ★★★    |
| M5  | **Dešimtys ir vienetai** (kaip Synthesis)                        | 🟡→🟠  | Dešimtukų strypai + vienetų kubeliai → skaičius; spalvos pagal vietą             | naujas (SVG)                         | ★★     |
| M6  | **Lyginiai / nelyginiai: poros**                                 | 🟡     | Sudėk kojines poromis — ar liko viena be poros?                                  | yra (`sortToBins`)                   | ★      |
| M7  | **Kiek kubelių?** (3D bokšteliai)                                | 🟡     | Izometriniai kubeliai (SVG), dalis paslėpta                                      | yra (`choice`)                       | ★★     |
| M8  | **Kiek trikampių paveikslėlyje?**                                | 🟡     | Paslėptos figūros namelyje ar rakete                                             | yra (`choice`)                       | ★      |
| M9  | **Logikos lentelė 3×3**                                          | 🟡     | Eilutė — spalva, stulpelis — forma; ko trūksta langelyje?                        | naujas (tinklelis — kaip labirintas) | ★★     |
| M10 | **Simetrija: užbaik pusę**                                       | 🟢     | Tinklelis, pusė nuspalvinta — nuspalvink kitą pusę veidrodžiu                    | naujas (tinklelis)                   | ★★     |
| M11 | **Sudėtis/atimtis stulpeliu** (kaip Synthesis 325 − 148)         | 🟠     | Iki 100, vėliau 1000; skaitmenys spalvomis pagal vietą                           | naujas                               | vėliau |
| M12 | **Daugyba kaip grupės**                                          | 🟠     | 3 krepšeliai po 4 obuolius — kiek iš viso?                                       | yra                                  | vėliau |
| M13 | **Pusė, ketvirtis** (pica, tortas)                               | 🟠     | Padalink picą per pusę — SVG dalys                                               | naujas                               | vėliau |

---

## 4. Grupavimas pagal amžių — kaip darom

**Siūlymas: amžius = pradinis lygis + rinkiniai, ne atskira programa.**

1. **Dabar (M1):** tėvų zonoje „Pradinis lygis: Lengvai / Vidutiniškai / Sunkiau“. Amžiaus nesaugom (`privacy.md`), bet efektas tas pats.
2. **Kai bus 🟠 užduočių (7–9 m.):** temų ekrane atsiranda **antras rinkinys „Vyresniems“** (ar tėvų zonoje „Rodyti: 5–7 m. / 7–9 m.“). Architektūra tam paruošta: `Topic.track` (`preschool`, vėliau `grade1`…), `curriculumRef`.
3. **Kortelės:** kiekviena nauja užduotis — **atskira kortelė** temų ekrane (founderis 2026-11-29). Kai kortelių bus per daug (> ~16), sugrupuosim į skirtukus: Skaičiai · Gyvenimas · Logika · Piešimas.

---

## 5. Siūloma eiga

| Žingsnis | Kas                                                                        | Kodėl pirmiausia                                                                                       |
| -------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 1        | **M1 Pradinis lygis**                                                      | 15 min. darbo — iškart sunkiau                                                                         |
| 2        | ✅ **G1 Parduotuvė** (2026-11-29); G4 Svarstyklės ir G7 Padalink — išimtos | iš gyvenimo, founderio prioritetas; reikia `shop-*`, `weigh-*`, `share-*` paveikslėlių (iki tol emoji) |
| 3        | **G6 Dienos tvarka + G8 Matavimas + G10 Serviravimas**                     | esamas UI, greita                                                                                      |
| 4        | **M2 Iki 20 + M4 Skaičių tiesė + M3 Du žingsniai**                         | sunkesnė matematika 6-mečiui                                                                           |
| 5        | **G5 Laikrodis + M5 Dešimtys ir vienetai + M7 Kubeliai**                   | 🟡 6–7 m.                                                                                              |
| 6        | Playtest → kas patiko, plečiam                                             | taisyklė: ko vaikas nežaidžia, to neplečiam                                                            |
| vėliau   | 🟠 „Vyresniems“: stulpeliu, daugyba, trupmenos (kaip Synthesis)            | kai 5–7 m. dalis bus užbaigta                                                                          |

**Paveikslėliai nestabdo darbo:** kol founderis negeneruoja, UI rodo emoji (`Sprite.tsx` fallback).

---

## 6. Laukiama iš founderio

- [ ] **Pratybų nuotraukos** → `docs/product/examples/` (ypač tai, kas mažajai **sunku**). Pagal jas tikslinsiu lygius ir lentelę.
- [ ] Ar sutinki su eiga (5 skyrius), ypač nuo ko pradėti: Parduotuvė / Svarstyklės / Padalink?
- [ ] Pinigai: pradėti nuo **centų** (1, 2, 5 ct) ar iš karto **eurų** (1 €, 2 €)?
- [ ] Paveikslėliai: sugeneruoti pagal `10-paveiksleliai.md` (pirmiausia P1 ir P2).
