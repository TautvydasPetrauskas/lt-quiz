# Generatoriai

## Kontraktas

```ts
type Generator = {
  id: string;
  skillId: string;
  title: string;
  levels: Level[];
  generate(seed: number, level: Level): Task; // grynas, deterministinis
  phrases(): string[]; // visos įmanomos frazės → audio
};
```

`Task` = `prompt` (Speech) + `visual` (ką rodyti) + `interaction` (kaip atsakyti) + `solution` + `explain?`. Tipai: `src/engine/types.ts`.

## Kodėl generatoriai, o ne klausimų bankas

- Begalė užduočių be rankinio darbo (dukra nori „daug“).
- Matematika 5–7 m. puikiai parametrizuojama: skaičiai, objektai, figūros.
- Atsakymas apskaičiuojamas kodu → klaidų nėra (testai tikrina 300 seed'ų × lygiai).
- Lygis = parametrų lentelė, lengva derinti po playtest'o.

## Esami generatoriai (v1)

| id                 | Įgūdis             | Visual                     | Interaction                            | L1 → L5                                                               |
| ------------------ | ------------------ | -------------------------- | -------------------------------------- | --------------------------------------------------------------------- |
| `count-objects`    | skaičiavimas       | group                      | choice                                 | 1–5 eilė → 10–20 išbarstyti                                           |
| `find-number`      | skaičių pažinimas  | none                       | choice                                 | 1–5 iš 3 → 0–20 iš 5                                                  |
| `compare-groups`   | daugiau/mažiau     | compare                    | choice (grupės)                        | didelis skirtumas, „daugiau“ → skirtingi objektai, iki 20             |
| `number-neighbors` | skaičių eilė       | numberLine                 | dragToSlot                             | vidurys iš 3 → bet kuris iš 5, iki 20                                 |
| `addition`         | sudėtis            | equation                   | dragToSlot                             | ≤5 su objektais → ≤20 skaičiais, □ ir antrame dėmenyje                |
| `subtraction`      | atimtis            | equation (+animateRemoval) | dragToSlot                             | ≤5 su objektais → ≤20 skaičiais                                       |
| `number-bonds`     | kiek trūksta       | equation (hidden right)    | dragToSlot                             | iki 3–5 → iki 10                                                      |
| `patterns`         | dėsningumai        | sequence                   | dragToSlot                             | AB spalvos → ABAC, trūksta viduryje                                   |
| `find-shapes`      | figūros            | scatter                    | multiSelect                            | 3 figūros, viena spalva → kvadratas vs stačiakampis                   |
| `sort-by-color`    | rūšiavimas         | scatter                    | sortToBins                             | 2 spalvos, 4 obj. → 4 spalvos, 9 obj.                                 |
| `sort-by-shape`    | rūšiavimas         | scatter                    | sortToBins                             | 2 formos vienos spalvos → 4 formos, spalvos maišosi, □ vs ▭           |
| `sort-by-category` | rūšiavimas         | scatter (sprite)           | sortToBins                             | 2 kategorijos, 4 obj. → 4 kategorijos, 9 obj.                         |
| `compare-numbers`  | daugiau/mažiau     | none                       | choice                                 | 2 skaičiai iki 5 → 4 artimi skaičiai 10–20                            |
| `missing-in-set`   | skaičių eilė       | sequence                   | dragToSlot                             | 1–3 iš eilės → 1–6 sumaišyti                                          |
| `match-same`       | logika             | group (1)                  | choice                                 | viskas skiriasi → artimi distraktoriai, apverstas                     |
| `odd-one-out`      | logika             | none                       | choice                                 | spalva → forma → kategorija → apverstas                               |
| `tap-n-objects`    | skaičiavimas       | scatter                    | selectCount (✓)                        | 1–3 iš 5 vienodų → 5–9 tarp tos pačios kategorijos                    |
| `ordinal-position` | skaičių eilė       | none                       | choice (queue)                         | 3 obj., pirmas/antras → 5 obj., paskutinis/priešpaskutinis            |
| `size-order`       | dydžiai            | none                       | choice / orderSlots                    | 2 dydžiai ×2 → L4–5 surikiuok 3–4 (□□□)                               |
| `connect-dots`     | skaičių eilė       | none                       | connectDots                            | 4–5 taškai nuo 1 → 9–12 taškų nuo 2–9 (≤ 20)                          |
| `make-count`       | skaičiavimas       | none                       | makeCount (✓)                          | 1–3 į 5 vietas → 8–12 į 12 vietų                                      |
| `shadow-match`     | logika             | group (silhouette)         | choice                                 | 3 skirtingų kategorijų → 5 tos pačios kategorijos                     |
| `mirror`           | simetrija          | none                       | mirror (langeliai / kubeliai)          | 4×4 viena spalva → 6×4 dvi spalvos → kubelių bokštai, viršus ↔ apačia |
| `weekdays`         | savaitės dienos    | none                       | choice `week` + ✓                      | rodyklė, po/prieš → be skaičių, poryt/užvakar/tarp                    |
| `what-missing`     | atmintis           | none                       | memory (antklodė)                      | 3 daiktai, tuščia vieta → 6 panašūs, „Kas atsirado?“                  |
| `tangram`          | dėlionės           | none                       | tangram                                | 2–3 dalys su kontūrais → 5–7 be kontūrų, 🔄, + 1 nereikalinga         |
| `feelings`         | jausmai            | none / group (veidukas)    | choice (veidukai SVG)                  | „Kuris liūdnas?“ iš 3 → situacija → tas pats jausmas kitame veide     |
| `opposites`        | priešingybės       | group (daiktas) / none     | choice                                 | „O kas mažas?“ → „Rask priešingą“ → „Kas priešinga žodžiui …?“        |
| `sink-float`       | daiktai, medžiagos | none / scatter             | choice / sortToBins                    | „Kas nuskęs?“ → rūšiuok → netikėti → magnetas → viskas                |
| `waste-sort`       | rūšiavimas         | scatter / group            | sortToBins / choice (SVG konteineriai) | 2 konteineriai, 4 šiukšlės → 4 konteineriai, 8 šiukšlės               |
| `solids`           | erdvės figūros     | none / group / scatter     | choice / multiSelect / sortToBins      | kubas ar rutulys (+ plokščias giminaitis) → daiktai → rūšiuok         |
| `jobs`             | profesijos         | none / group / scatter     | choice / sortToBins                    | kas ką veikia → daiktas ↔ žmogus → rūšiuok 3 žmonėms                  |
| `daytime`          | paros dalys        | none                       | choice (SVG dangus)                    | diena/naktis → 4 dalys → po/prieš                                     |
| `riddles`          | mįslės             | none                       | choice                                 | skirtingos grupės → ta pati grupė → 5 variantai                       |
| `chart`            | diagrama           | chart                      | choice                                 | daugiausia/mažiausiai → kiek → kiek daugiau → iš viso                 |
| `healthy`          | sveikata           | none / scatter             | choice / sortToBins / orderSlots       | sveikas užkandis → rūšiuok → + rankų plovimo eilė                     |
| `listen`           | klausymas          | none                       | choice                                 | 1 sakinys → 2 veikėjai → pirma/paskui → 3 daiktai                     |
| `robot-path`       | erdvė              | none                       | program (rodyklės + ▶)                 | 3×3 tiesiai 2 → 4×4 su akmenimis 5–6 → pataisyk vieną rodyklę         |

**1 klasė** (`track: grade1`, įgūdis `place-value`, BP 1 kl. 1.1 — skaičiaus sandara; `place-value.ts`):

| id           | Ką daro                 | Interaction                   | L1 → L5                                                     |
| ------------ | ----------------------- | ----------------------------- | ----------------------------------------------------------- |
| `line-place` | pažymėk skaičių tiesėje | markLine (✓, `hop` atsakymas) | 10–20 su 15 → tik vienas galas parašytas; 0–100 kas 10 (L4) |

## Kaip rašyti naują

1. `src/engine/generators/<id>.ts` — `LEVELS` lentelė viršuje su komentarais.
2. Tik `createRng(seed)`; jokių `Math.random`, `Date`.
3. Tekstai — per `speak()`, skaičiai žodžiais, gramatika pagal `.claude/rules/lt-language.md`.
4. `phrases()` — sugeneruok VISAS kombinacijas (testas patikrins, kad nieko netrūksta).
5. Klaidingi variantai — `numberOptions()` (±1, ±2) arba prasmingi distraktoriai.
6. Registruok `generators/index.ts`; įgūdis — `content/catalog.ts`.
7. `pnpm test`, `pnpm preview:tasks <id>`.

## Idėjos kitiems generatoriams (po playtest'o)

Patvirtinti nauji tipai ir esamų įvairinimas — `docs/product/05-task-expansion.md`. Žemiau — dar nepatvirtintos idėjos.

- Skaičiuok ir parašyk (skaitmenų klaviatūra 0–9 — vaikas „rašo“ skaičių).
- Daugiau/mažiau su ženklais < > = (L4–5).
- Laikrodis (pilnos valandos), pinigai (monetos 1, 2 €), ilgesnis/trumpesnis, aukštesnis/žemesnis.
- Tekstiniai uždaviniai balsu („Turėjai 3 saldainius, gavai dar 2…“).
- Lyginiai/nelyginiai, dvejetais skaičiavimas.
  | `hundred-chart` | Skaičių lentelė (1 kl.) | šimtalentės dalis, `visual: hundred`, choice | ±1 / ±10 / ±9 / ±11 |
  | `read-story` | Kas turi kamuolį? (1 kl.) | istorija `visual: story`, choice / orderSlots | duoda vs rodo, dabar / pradžioje |
  | `sentence-end` | Taškas ar klaustukas? (1 kl.) | sakinys `visual: word`, choice „.“ / „?“ + `wrongHints` | Kasdien / Arklys — ne klausimai |
  | `arith-100` | Sudėtis ir atimtis iki 100 (1 kl.) | `visual: equation` > 20, dragToSlot; pagalba `hundredPath` | ±10, ±1, pamiršo dešimtį |
  | `pay-twice` | Sumokėk dviem būdais (1 kl.) | `interaction: payTwice` (eurai), `payStep` / `payWay` | antras būdas ≠ pirmas (multiset) |
  | `find-name` | Kur vardas? (1 kl.) | sakinys `visual: word`, choice iš `word` plytelių | sakinio pradžia nerodoma; ★★★★★ rūta / Rūta |
  | `time-24` | Laikas (1 kl.) | `digital` ↔ `clock`, choice | rytas/vakaras — visada 12 val. spąstai; ne abu ±1 |
  | `compare-100` | Daugiau, mažiau ar lygu? (1 kl.) | `visual: signGap`, dragToSlot iš >, <, = | pagalba — dešimtys / vienetai / suma |
  | `build-sentence` | Sudėliok sakinį (1 kl.) | orderSlots iš `word` plytelių | viena gera tvarka; ★★★★★ — žodis ne ta forma |
  | `problem-100` | Uždavinys (1 kl.) | `visual: story`, choice iš sprendimų (`word`) | balsas skaičių nesako; „Kiek daugiau?“ — atimtis |
  | `vowels` | Balsės ir priebalsės (1 kl.) | sortToBins (raudona / mėlyna), `scatter.read` — žodis | dėžių 2 — telefone platesnės |
  | `skip-count` | Skaičių seka (1 kl.) | `visual: sequence` + dragToSlot | ne abu kaimynai ±1; dviženkliai — `Sequence` wide |
