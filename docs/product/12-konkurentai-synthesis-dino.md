# Konkurentai: Synthesis Tutor ir Dino Mokyklėlė — ką iš to imam

**Šaltinis:** founderio Notion tyrimas „Synthesis Tutor & Dino Mokyklėlė — UX, žaidimai, animacijos ir MVP įžvalgos“
(2026-11-30, tėvinis puslapis „LT Mokymosi Quiz — MVP planas“). Čia — santrauka ir **mūsų sprendimai projektui**.
Konkurentų skaičiai (pamokos, kainos, reitingai) tame tyrime nepatvirtinti — čia jų nekartojame.

---

## 1. Trumpai apie abu

|          | Synthesis Tutor                                                                               | Dino Mokyklėlė                                                                                |
| -------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Kas      | JAV K–5 matematika (~5–11 m.; realiai nuo 6–7)                                                | LT ikimokyklinis / priešmokyklinis lavinimas (~3–7 m.)                                        |
| Stiprybė | **Mokymasis manipuliuojant objektais**: kaladėlės, grupavimas, skaidymas; pagalba po klaidos  | Lietuviškas įgarsinimas, 8 sritys, daug minižaidimų, vaikas gali žaisti pats                  |
| Vaizdas  | Tamsus fonas, ryškūs matematiniai objektai — sąveika ir yra vaizdas                           | Spalvingos teminės scenos, dino personažas, žvaigždutės                                       |
| Mums     | Skolinamės **metodą** (manipuliacija, keli vaizdai tos pačios sąvokos), ne tamsų stilių ar AI | **Tiesioginis konkurentas** mūsų 5–7 m. segmentui — vien „lietuviški minižaidimai“ neišskiria |

Synthesis kritika (apžvalgos): įgūdis „įskaitomas“ po 1–2 teisingų ir prie jo **nebegrįžtama**, nėra kartojimo.
Dino turi ir svarstykles, laikrodį, skiemenų traukinuką, paveikslėlio atidengimą, vamzdelių dėlionę.

---

## 2. Principai, kuriuos priimam (įrašyta ir į `.claude/rules/generators.md`)

1. **Kiekviena užduotis turi reikalauti galvoti — kiekvieną kartą.** Jei po 2–3 kartų vaikas randa triuką ir
   toliau galvoti nebereikia — užduotis netinka (founderis 2026-11-30 išmetė „Svarstykles“ ir „Padalink po lygiai“
   būtent dėl to; „Kieno šešėlis“ ir „Parduotuvė“ perdaryti, kad nebūtų triuko).
2. **Manipuliacija > pasirinkimas.** Kur galima — vaikas pats dėlioja / skaido / sudeda kiekį, ne tik spaudžia
   vieną iš trijų atsakymų (Synthesis metodas).
3. **Ta pati sąvoka keliais vaizdais:** objektai → kaladėlės → skaičiai (sudėtis iki 10 — pirmoji tokia tema).
4. **Įvairovė užduotyje, ne tik tarp užduočių:** kiekviena užduotis turi daug skirtingų teisingų kelių / variantų
   (labirintas — ~470 kelių; „Rask visus būdus“ — vaikas pats ieško kitų sprendimų).
5. **Kartojimas:** retkarčiais grąžinti jau išmoktus įgūdžius (to Synthesis neturi). → planas, ne dar padaryta.
6. **Pagalba po klaidos — vizuali**, ne raudonas ✕ (jau yra: pagalba po 3 klaidų, dingsta po teisingo žingsnio).

**Animacijų gairės** iš tyrimo sutampa su mūsų `motion.md` (reakcija ≤ 150 ms, teigiamas grįžtamasis ryšys ≤ 500–700 ms,
klaida 200–300 ms, perėjimas 150–400 ms) — nieko keisti nereikia.

---

## 3. Ką tai reiškia darbams (eiga — `09-uzduociu-planas.md`)

| Prioritetas                | Darbas                                                                                                                                                    | Kodėl                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| ✅ **Padaryta 2026-11-30** | **„Rask visus būdus“** — bokštelis iš N kaladėlių, vaikas jį perskelia į dvi dalis (3 + 4); kiekvieną kartą — **kitaip**, kol randa reikiamą skaičių būdų | Manipuliacija + skaičiaus sudėtis (pagrindinis 5–7 m. įgūdis) + kiekvieną kartą reikia galvoti naujai |
| Toliau                     | Dešimtukas (10 langelių rėmelis): „Kiek trūksta iki 10?“ dėliojant                                                                                        | Antras sudėties iki 10 vaizdas                                                                        |
| Toliau                     | Kartojimas sesijose: 1–2 užduotys iš jau išmoktų įgūdžių                                                                                                  | Synthesis spraga                                                                                      |
| Vėliau                     | Raidės / garsai (laukia founderio atsakymų, `07` 3 skyrius)                                                                                               | Dino stipriausia sritis — ateiti su savo sprendimu                                                    |
| Netaikom                   | 78 žaidimų / 400 lygių, AI balsas, „fejerverkų“ animacijos                                                                                                | Tyrimo „Nevertėtų daryti iškart“                                                                      |

---

## 4. Atviri klausimai (iš tyrimo, founderiui)

- Web ar app planšetėje — pranašumas ar trūkumas? (patikrinti su tėvais)
- 5 tėvų pokalbiai ir 5 vaikų stebėjimai — prieš bet kokį MVP pakeitimą.
- Personažas (kaip Dino) — ar didina norą mokytis, ar blaško? Testuoti, ne spėti.
