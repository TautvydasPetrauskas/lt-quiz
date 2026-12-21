# 🎯 Tikslų lenta (lipdukai)

**Founderis 2026-12-17:** „vaikui įrašyti tikslą, pasirinkti kiek dienų, nustatyti prizą (nebūtina); tą dieną, kai
įvykdo, vaikas uždeda širdelę / šypsenėlę… pvz. 5 dienos neprisišlapinti į lovą, 10 dienų eiti miegoti laiku.
Ant šaldytuvo nedėsim — bus online, kol kas IndexedDB.“

## Kaip veikia

| Kas                       | Kur                                                  | Kaip                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sukurti tikslą            | Tėvų zona → **🎯 Tikslų lenta** (`/tevams/tikslai`)  | 12 šablonų arba savas; kiek lipdukų (3/5/7/10/14/21); prizas: be prizo / 8 šablonų / savas tekstas + ikona                                                                                                                                                                                                                                                                                                          |
| Vaikas mato               | Pradžios ekranas — mygtukas „Tikslų lenta“           | **visada** (be tikslo — „Paprašyk mamos ar tėčio“ + tėvų vartai); oranžinis taškas — šiandien dar galima klijuoti                                                                                                                                                                                                                                                                                                   |
| Klijuoti                  | `/tikslai`                                           | **didelis „＋ Šiandien“** (ir „＋ Už vakar“, jei vakar tuščia), žemiau — mažų lipdukų kelias ir 🎁 su „2 iš 5“ (2026-12-18, buvo: kelias iš N vietų iki 🎁); paspaudi oranžinį ＋ → 12 lipdukų → priklijuota **šiandienai** (data po lipduku). **Ir už vakar** (founderis 2026-12-18): jei vakar tuščia — antras ＋ „vakar“, balsas „Lipdukas už vakar. Kokį nori?“                                                 |
| Antras kartą tą d.        | tas pats                                             | 🌙 „Šiandien lipdukas jau yra. Rytoj – kitas!“                                                                                                                                                                                                                                                                                                                                                                      |
| Pabaiga                   | tas pats                                             | konfeti + „Valio! Tikslas pasiektas!“ + „Prizas – ledai!“; 🎁 virsta prizo ikona                                                                                                                                                                                                                                                                                                                                    |
| Pamiršo / klaida          | tėvų zona, prie tikslo — dienų juosta                | paspaudus dieną — pridedamas / nuimamas lipdukas (vaiko kelyje lipdukų niekas neatima)                                                                                                                                                                                                                                                                                                                              |
| Įvykdytas                 | tėvų zona → „Prizas įteiktas — paslėpti“             | paslėpti matosi „Įvykdyti / paslėpti“, galima grąžinti arba ištrinti                                                                                                                                                                                                                                                                                                                                                |
| Pakartoti                 | tėvų zona → „🔁 Dar kartą“                           | įvykdytas paslepiamas, sukuriamas toks pat su tuščia lenta (2026-12-18)                                                                                                                                                                                                                                                                                                                                             |
| Keisti                    | tėvų zona → „✏️ Keisti“                              | pavadinimas, ikona, ilgis (ne trumpiau nei jau priklijuota), prizas; lipdukai lieka (2026-12-19). Vaiko lentoje prizas rodomas savo ikona (🍦), ne 🎁                                                                                                                                                                                                                                                               |
| Nepavyko                  | tėvų zona → **„↺ Nepavyko – iš naujo“** (2026-12-20) | founderis: „reikia nunulinti, nes nebuvo sausa“. Lipdukai nuimami, bandymas lieka (`tries`) → vaiko lentoje „🏅 Rekordas: 3“; balsas „Nieko tokio! Pradedam iš naujo. Tavo rekordas – trys lipdukai. Pabandyk daugiau!“, viršijus — „Naujas rekordas!“ + fanfara. Vaiko kelyje mygtuko nėra                                                                                                                         |
| Savas ilgis, pradžia      | tėvų zona → naujas / ✏️ Keisti (2026-12-21)          | founderis: „reikia savo skaičių įrašyti… pasirenku, kada pradėta, o ne pradedu nuo šiandien“. Laukelis „savas: _ iki 30“; „Pradėta“ — data (ne vėliau nei šiandien, ne vėliau nei pirmas lipdukas). Dienų juosta rodo dienas nuo pradžios — lipdukus galima priklijuoti už praėjusias dienas. Pradžią perkėlus prieš „iš naujo“ — tas bandymas sujungiamas su dabartiniu (tos pačios dienos neskaičiuojamos dukart) |
| Neįvykdyta diena          | tėvų zona, dienų juosta (2026-12-21)                 | founderis: „pažymėti, kad vieną dieną neįvykdžiau, ir toliau vykdyti“. Paspaudimai: tuščia → lipdukas → ✕ neįvykdyta → tuščia. ✕ — pilka, tik tėvų zonoje; lipdukų nenuima, nieko nenunulina; vaikas už tą dieną klijuoti negali. Vaiko lentoje ✕ nerodomas                                                                                                                                                         |
| Vaiko lenta = tėvų dienos | `/tikslai` (2026-12-21)                              | founderis: „kad vienodai būtų… kur sekmadienis?“. Lipdukų eilė — tos pačios dienos kaip tėvų zonoje: ❤️ / pilkas ✕ / tuščia diena, po kiekviena data („Kt 17“), po jų — likę tušti iki tikslo. Tuščios dienos prieš pirmą lipduką nerodomos. Daug dienų — mažesni apskritimai, tik skaičius; > 21 — likę vienu „+9“                                                                                                 |
| Neišsaugota               | lenta ir tėvų zona                                   | ⚠️ įspėjimas tėvams, jei IndexedDB įrašymas nepavyko; sukūrus tikslą prašoma `navigator.storage.persist()`                                                                                                                                                                                                                                                                                                          |

Balsas (Seraphina, sugeneruota): tikslo pavadinimas (šablonams), konkretus pagyrimas („Išsivalei dantukus! Šaunu!“),
„Iki prizo liko trys lipdukai.“ (skaičiavimas!), pusiaukelė, pabaiga, prizas. Savo tikslo tekstas neįgarsinamas
(runtime TTS nėra) — vaikas girdi „Tavo tikslas.“ ir atpažįsta iš ikonos.

## „Kad nebūtų taip sausa“ (founderis 2026-12-20)

- **Žiedas aplink prizą** pildosi su kiekvienu lipduku (matosi, kiek liko, be skaičių).
- **Prizas balse vardu:** „Iki ledų liko du lipdukai.“ (šablonų prizai; savas — „Iki prizo …“).
- **Rekordas** po „iš naujo“ (žr. lentelę).
- **Kolekcija:** už kiekvieną pasiektą tikslą atsirakina naujas lipdukas (🐉 🦁 🐬 🐼 🦊 🎈 🍭 🌟) — „Atsirakino naujas
  lipdukas! Drakonas!“; skaičiuojama iš pasiektų tikslų (ir paslėptų), atskiros saugyklos nereikia.

## Tyrimo išvados → sprendimai

Šaltiniai: CDC „Using rewards“, Raising Children Network (reward charts, 3–8 m.), NICE CG111 (šlapinimasis naktį),
NIDDK, ERIC, Kazdin; overjustification — Lepper, Greene, Nisbett 1973.

1. **N kartų, ne N dienų iš eilės** (2026-12-20 founderis norėjo ir nunulinimo — padaryta tėvų zonoje, su rekordu, ne automatiškai; 2026-12-21 — ir „neįvykdyta“ žymės tėvų zonoje, be nunulinimo). Serijos ir jų praradimas kelia nerimą (Duolingo streak kritika) → praleista
   diena nerodoma, nieko neatima. Jokių ✕ ir liūdnų veidukų.
2. **Lipdukų niekada neatimam** (CDC, NICE). Vaiko kelyje nuimti negalima; tėvai pataiso tik klaidas.
3. **Trumpai:** 4–5 m. ~5 lipdukai iki prizo → numatyta 5–7; ilgesni (10–21) — po pirmos sėkmės. Pusiaukelės
   šventimas, kai ≥ 6.
4. **1–3 tikslai vienu metu** (`MAX_ACTIVE = 3`), geriausia 1.
5. **Iškart + konkretus pagyrimas** (Kazdin): balsas pasako, ką būtent padarė.
6. **Vaikas renkasi lipduką** — „mano“ lenta.
7. **Šlapinimasis naktį — ne „sausa naktis“.** NICE CG111 1.7: apdovanoti sutartą elgesį, ne sausas naktis (vaikas
   jų nevaldo) — gerti pakankamai dieną, prieš miegą į tualetą. Todėl šablonai „Prieš miegą – į tualetą“ ir „Gerti
   vandenį dieną“; „Sausa naktis“ šablono nėra, tėvų zonoje paaiškinta (savo tikslą susikurti galima).
8. **Overjustification:** nedėti lipdukų tam, ką vaikas ir taip mėgsta (piešti, skaityti, matematika app'e!) —
   tėvų zonoje įspėjimas. Prizas — geriau kartu praleistas laikas.

## Technika

- Logika: `src/engine/goals.ts` (gryna, testai `tests/goals.test.ts`); turinys ir frazės: `src/content/goals.ts`.
- Saugykla: **IndexedDB** `uzduoteles` → `goals` (raktas `id`, vienas įrašas = vienas tikslas — paruošta būsimai
  sinchronizacijai po vieną). `src/lib/goalsDb.ts`; nėra IndexedDB → veikia atmintyje. Įrašai tikrinami `sanitizeGoal`.
- Datos — vietinės (`YYYY-MM-DD`), ne UTC.
- UI: `src/features/goals/` (`GoalsScreen` vaikui, `GoalsChip` pradžioje, `GoalsAdmin` tėvams). E2E `tests/e2e/goals.spec.ts`.

## Vėliau (LATER — kai bus online)

- Sinchronizacija tarp įrenginių (tėvų telefonas ↔ vaiko planšetė) — reikės paskyrų (scope.md MVP).
- Lipdukai — sugeneruoti paveikslėliai vietoj emoji (vienas stilius); savo tikslo balsas.
- Pakopiniai prizai (mažas po 5, didesnis po 15).
- Priminimas tėvams vakare (push) — tik su paskyra.

## Founderiui patikrinti

- Ar mygtukas pradžios ekrane aiškus ir netrukdo „Žaisti“?
- Ar dukrai patinka klijuoti (ar nori tempti lipduką, ne spausti)?
