# UX 5–7 metų vaikui

## Ką žinome apie vartotoją

- Neskaito arba skaito skiemenimis → **viskas balsu**.
- Smulkioji motorika dar vystosi → **dideli taikiniai**, tempimas ne visada pavyksta → visada yra „paspausk-paspausk“ alternatyva.
- Dėmesys 5–10 min vienam dalykui → **trumpos sesijos** (8 užduotėlės ≈ 3–5 min), tada „dar!“.
- Labai jautriai reaguoja į nesėkmę → **nėra „neteisingai ✗“ ekranų**, tik švelnus „bandyk dar“.
- Mėgsta kartoti tai, kas sekasi → lygis kyla lėtai (3 teisingi iš eilės), krenta greitai (2 klaidos).
- Paspaudinėja viską → nėra pavojingų mygtukų vaiko kelyje (išėjimas, nustatymai — už tėvų vartų).

## Dydžiai

|                      | Telefonas | Planšetė / kompiuteris              |
| -------------------- | --------- | ----------------------------------- |
| Atsakymo variantas   | ≥ 72 px   | ≥ 96 px                             |
| Skaičius variante    | 40 px     | 56 px                               |
| Sprite'as grupėje    | 48–64 px  | 64–96 px (mažėja, kai objektų > 10) |
| Tarpai tarp taikinių | ≥ 16 px   | ≥ 24 px                             |
| 🔊 mygtukas          | 56 px     | 64 px, visada tame pačiame kampe    |

## Grįžtamasis ryšys

| Įvykis             | Vaizdas                                                         | Garsas             | Balsas                                            |
| ------------------ | --------------------------------------------------------------- | ------------------ | ------------------------------------------------- |
| Užduotis atsiranda | objektai „įšoka“ po vieną (stagger)                             | —                  | užduotis perskaitoma automatiškai                 |
| Paspaudimas        | variantas įsispaudžia (scale 0.95)                              | „tik“              | —                                                 |
| Teisingai          | „pop“ + žalias švytėjimas, žvaigždutė skrenda į progreso juostą | „ding“             | pagyrimas (atsitiktinis) + paaiškinimas (jei yra) |
| Neteisingai        | sudreba 300 ms, lieka pilkšvas                                  | švelnus „bum“      | „Pabandyk dar kartą.“                             |
| 2 klaidos          | teisingas variantas pulsuoja                                    | —                  | užduotis perskaitoma dar kartą                    |
| Sesija baigta      | konfeti, žvaigždutės į krepšelį                                 | fanfaros (trumpos) | „Valio! …“                                        |

## Spalvos ir tipografija

- Fonas šviesus, šiltas (ne grynai baltas). Kontrastas skaičiams ≥ 7:1.
- Šriftas: apvalus, aiškus, gerai atskiriami skaičiai 1/7, 6/9 (pvz. „Nunito“, „Baloo 2“ — self-hosted). Patikrinti LT raides ąčęėįšųūž.
- Spalva niekada nėra vienintelis signalas (spalvų aklumas) — teisinga = spalva + forma (varnelė/švytėjimas) + garsas.

## Ko vengti

- Teksto instrukcijų, mažų „×“ mygtukų, iššokančių langų, laikmačių, reklamų, nuorodų.
- Ilgų intarpų tarp užduočių (AdaptedMind pamoka).
- Per daug objektų ekrane (L5 skaičiavimas — max 20, išdėstyti grupėmis po 5).
- „Taškų praradimo“ — žvaigždutės tik renkamos, niekada neatimamos.
