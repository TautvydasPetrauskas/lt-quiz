# ADR 0003 — Balsas sugeneruojamas iš anksto

**Statusas:** priimta (2026-11-26)

**Kontekstas:** vaikas neskaito — viskas įgarsinta. Runtime TTS: raktai kliente arba serveris, vėlavimas, kaina už kiekvieną paspaudimą, nevienodas rezultatas.

**Sprendimas:** visos frazės enumeruojamos (`phrases()`), MP3 generuojami skriptu, commitinami. `audioKey` = hash nuo teksto.

**Pasekmės:** momentinis atkūrimas, offline, vienkartinė kaina. Generatoriaus tekstai privalo būti baigtiniai (testas tikrina). Balso keitimas = pergeneruoti viską (centai).
