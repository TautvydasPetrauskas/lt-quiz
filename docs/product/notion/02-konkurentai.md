# Konkurentų analizė (2026-11-25)

> [„Notion“ šaltinis](https://app.notion.com/p/423c567cfa30816c8b58e88f36577d00) · 2026-12-20 kopija. Istorinė analizė. Dabartiniai sprendimai ir darbai yra [bendrame plane](../07-kas-toliau.md).

> **Metodas:** desk research, konkurentų vieši puslapiai ir naujienos, patikrinta 2026-11-25. Produktų viduje nebandyta, todėl UX ir animacijų kokybė — UNKNOWN, kol neišbandyta rankomis.

## Suvestinė

| Konkurentas                                       | Klasės              | Dalykai                          | Spragos / diagnostika                                                                                               | Progresas, paskyros                                                                                                   | Kaina                                                                                       | Kanalas                                                              |
| ------------------------------------------------- | ------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [Elicėjus](https://www.elicejus.lt/kaina)         | 5–12                | Tik matematika                   | **Taip**: diagnostiniai testai → personalizuotos užduočių sekos; 1200+ video pamokų; turinys pagal 2026 m. programą | Mokinio, mokytojo, admin aplinkos                                                                                     | 17,50 €/mėn. mokant metams (\~20 €/mėn. mėnesinis); mokykloms/savivaldybėms \~25 €/m. + PVM | B2B (80+ įstaigų, 18 000+ mokinių; Kauno savivaldybė 9–12 kl.) + B2C |
| [Katestai](https://www.katestai.lt/lt/)           | 1–12 + iki mokyklos | Tik matematika                   | **Taip, mokamas „Kompasas“**: spragos → teorija → individualios užduotys. Kaina nenurodyta                          | Be registracijos; istorija localStorage; mokinys su slapyvardžiu; tėvų/mokytojų grupės, testai, prisijungimo kortelės | Testai nemokami, Kompasas mokamas                                                           | SEO, nemokami testai, spausdinami lapai                              |
| [Edukamentas](https://edukamentas.lt/)            | 7–12                | 14–16 dalykų                     | Klaidų kartojimas, adaptuojamos užduotys; formalios diagnostikos neminėta                                           | XP, lyderių lentelė, streaks, mokymosi žemėlapis, AI „robotas mokytojas“                                              | Flex 9,99 €/mėn. arba 99,99 €/m. (1 dalykas)                                                | B2C + mokyklos                                                       |
| [Skaitau Rašau](https://www.skaitaurasau.lt/)     | 5–8                 | Tik LT kalba                     | Temos kartojimui tėvų ataskaitoje                                                                                   | Mokinys + tėvų patvirtinimas; tėvų ataskaitos, savaitės santraukos el. paštu                                          | 6,99 €/mėn. … 49,99 €/m., be automatinio atnaujinimo                                        | B2C tėvams                                                           |
| [EDUKA klasė](https://eduka.lt/pradzia/licencija) | 1–12                | Pagal vadovėlius                 | Ne; mokytojas skiria užduotis                                                                                       | Mokytojas, mokinys, tėvai (iki 14 m.)                                                                                 | 19 €/m. mokiniui                                                                            | B2B per mokyklas, dažnai moka tėvai                                  |
| [Wordwall](https://wordwall.net/price-plans)      | Visos               | Bet kokie (bendruomenės turinys) | Ne                                                                                                                  | Mokytojo užduotys ir progresas                                                                                        | Mokytojui \~7–11 \$/mėn.                                                                    | Globalūs mokytojai                                                   |
| NŠA BETA                                          | 4, 8 kl. NMPP       | Matematika, LT skaitymas         | Ne                                                                                                                  | Ne                                                                                                                    | Nemokamai                                                                                   | Oficialus                                                            |
| ChatGPT / Gemini                                  | Visos               | Visi                             | Ne (be programos žemėlapio)                                                                                         | Ne                                                                                                                    | Nemokamai / 20 €                                                                            | Visur                                                                |
| Korepetitoriai                                    | 5–12                | Matematika ir kt.                | Žmogus                                                                                                              | —                                                                                                                     | 20–50 €/val.                                                                                | Pažįstami, skelbimai                                                 |

Eduten: LT rinkoje aktyvaus naudojimo įrodymų nerasta — UNKNOWN.

## Pagrindinės išvados

1. **Matematika 5–8 kl. jau užimta.** Elicėjus turi diagnostiką, video, mokyklas ir savivaldybes. Katestai turi nemokamus dinaminius testus visoms klasėms ir mokamą spragas randantį Kompasą. „Gražiau ir pagal programą“ čia nepakanka.
2. **LT kalba 5–8 kl. užimta Skaitau Rašau** (pigiai, su tėvų ataskaitomis).
3. **Multi-subject savarankiškas mokymasis yra tik nuo 7 kl. (Edukamentas).** 5–6 kl. ir 5–8 kl. gamtos mokslų, istorijos, geografijos, anglų ir informatikos savarankiškam pasitikrinimui su spragomis ir tėvų matomumu aiškaus lyderio neradau. EDUKA ten yra, bet kaip mokytojo skiriamos vadovėlių užduotys, ne kaip savarankiškas įrankis.
4. **Žaidimo formato įvairovė (Wordwall stiliaus) + programos žemėlapis + spragos** vienoje vietoje LT 5–8 kl. niekas nedaro. Wordwall turi formatus, bet ne programą ir ne spragas; Lietuvos platformos turi programą, bet formatai kuklesni (pagal viešus aprašus).
5. **Kainų inkarai:** 6,99 €/mėn. (1 dalykas, 5–8 kl.) → 9,99 € (1 dalykas, 7–12) → 17,50–20 € (visa matematika). Korepetitorius 20–50 €/val. Tėvai jau moka už skaitmenines priemones, nors kartais nenoriai (EDUKA licencijų kritika).

## Pataisymas 06b review

06b siūlė pivot į 8 kl. matematikos NMPP. Po šios analizės tai **silpnesnis variantas**, nei atrodė: ten tiesiogiai konkuruoja Elicėjus ir Katestai Kompasas. Pradinis plano kampas (keli dalykai, 5–6 kl.) yra **mažiau užimtas**, bet turi kitą problemą: mažesnė skuba ir didesnė turinio apimtis.

## Galimos pozicijos (hipotezės)

- **A. 5–8 kl. „ne matematika“:** gamtos mokslai, istorija, geografija, anglų. Mažiausiai konkurencijos, bet ir mažiausiai žinomas tėvų noras mokėti.
- **B. 5–6 kl. visi pagrindiniai dalykai viename:** perėjimas į pagrindinę mokyklą, Edukamentas čia dar nepradeda.
- **C. Matematika, bet kitas pažadas:** konkuruoti su nemokamu Katestai ir 17,50 € Elicėjumi. Rizikingiausia.

Pigiausias patikrinimas visoms: 5–8 pokalbiai su 5–8 kl. tėvais: kuris dalykas kelia daugiausiai streso, ką jau naudoja ir už ką moka.
