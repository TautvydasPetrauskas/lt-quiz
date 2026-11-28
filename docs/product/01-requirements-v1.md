# v1 reikalavimai

**Tikslas:** veikia localhost, founderio dukra žaidžia savarankiškai ≥ 10 min ir nori grįžti.
**Ne tikslas:** deploy, paskyros, mokėjimai, kiti dalykai.

## Vartotojo kelias

1. Atidaro → **Pradžia**: didelis „Žaisti ▶“ (šis paspaudimas atrakina garsą iOS).
2. **Temos**: 4 didelės kortelės su paveikslėliu; balsas pasako pavadinimą paspaudus/užvedus. Žvaigždučių skaičius kampe.
3. **Užduotis**: balsas perskaito užduotį automatiškai; 🔊 kartoja. Vaikas atsako.
   - Teisingai → animacija + garsas + pagyrimas (+ paaiškinimas, jei yra) → automatiškai kita (≤ 1,5 s).
   - Neteisingai → variantas sudreba, „Pabandyk dar kartą“, užduotis lieka.
   - 2 klaidos → paryškinamas teisingas variantas (pulsuoja), vaikas paspaudžia pats. Lygis mažėja.
   - Lygis rodomas prie užduoties ★★★☆☆ — visada, ir kylant, ir krentant (founderio sprendimas 2026-11-28).
   - Progreso juosta viršuje: 8 taškai (užduotys sesijoje).
4. **Sesijos pabaiga**: konfeti, „Valio!“, surinktos žvaigždutės skrenda į krepšelį. Mygtukai: „Dar!“ (ta pati tema) ir 🏠.
5. **Tėvų zona** (laikyti 🔒 3 s): sesijos ilgis (5/8/12), garsas on/off, balsas greitis (jei bus 2 variantai), lygių peržiūra pagal įgūdį, progreso išvalymas.

## Turinys v1

| Tema                  | Įgūdžiai (generatoriai)                                                                                                                  |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Skaičiai              | skaičiavimas (`count-objects`), skaičių pažinimas (`find-number`), daugiau/mažiau (`compare-groups`), kurio trūksta (`number-neighbors`) |
| Sudėtis ir atimtis    | sudėtis (`addition`), atimtis (`subtraction`), kiek trūksta (`number-bonds`)                                                             |
| Formos ir dėsningumai | dėsningumai (`patterns`), rask figūras (`find-shapes`), rūšiuok pagal spalvą (`sort-by-color`)                                           |
| Visko po truputį      | visi įgūdžiai pagal esamą lygį                                                                                                           |

5 lygiai kiekvienam (lygių lentelės generatorių failuose). Pradinis lygis 1.

## Sąveikos (interaction) — UI turi palaikyti

| `kind`        | Kaip                                                             | Alternatyva be tempimo                |
| ------------- | ---------------------------------------------------------------- | ------------------------------------- |
| `choice`      | paspausk variantą                                                | —                                     |
| `dragToSlot`  | tempk variantą į □                                               | paspausk variantą → jis nuskrenda į □ |
| `multiSelect` | spaudinėk objektus, teisingi lieka pažymėti, neteisingas sudreba | —                                     |
| `sortToBins`  | tempk objektą į krepšelį                                         | paspausk objektą → paspausk krepšelį  |

`multiSelect` ir `sortToBins` — grįžtamasis ryšys **kiekvienam žingsniui** (`isStepCorrect`), užduotis baigta, kai viskas teisingai.

## Vaizdai (visual) — UI turi palaikyti

`group` (eilė / kauliukas / išbarstyta) · `equation` (su objektais arba skaičiais, □ vietoje paslėpto) · `compare` (dvi grupės — patys yra mygtukai) · `sequence` · `numberLine` · `scatter` · `none`.

## Nefunkciniai

- Įrenginiai: iPad Safari (pagrindinis), Android Chrome, Mac Chrome/Safari, telefonas stačiai.
- Pirmas užduoties rodymas < 1 s po temos paspaudimo; sesijos asset'ai (sprite'ai + garsai) preload'inami.
- Veikia be interneto, kai jau užkrauta (localhost — savaime).
- Jokių išorinių užklausų.

## Priėmimo kriterijai (v1 baigta, kai)

- [ ] Visos 4 temos veikia, kiekvienas `Visual` ir `Interaction` tipas atvaizduojamas.
- [ ] Visos frazės įgarsintos (`audio:list` → 0 trūksta).
- [ ] Bent 16 sprite'ų sugeneruoti vienu stiliumi (arba placeholder'iai, jei generavimas užtruks).
- [ ] Lygis keičiasi pagal atsakymus (patikrinta tėvų zonoje).
- [ ] Progresas išlieka perkrovus puslapį.
- [ ] Dukra praėjo ≥ 3 sesijas be suaugusiojo pagalbos.
- [ ] Playtest įrašytas `04-playtest-log.md`.
