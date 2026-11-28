# ADR 0002 — Užduotys generuojamos kodu

**Statusas:** priimta (2026-11-26)

**Kontekstas:** vaikas nori „daug“ užduočių; rankomis rašomas bankas baigiasi ir reikalauja tikrinimo. 5–7 m. matematika gerai parametrizuojama.

**Sprendimas:** kiekvienas įgūdis — generatorius `generate(seed, level) → Task` su lygių lentele. Atsakymas skaičiuojamas kodu. Seed'as leidžia atkurti užduotį.

**Pasekmės:** begalė variantų, nulis turinio klaidų (testai), lengvas sunkumo derinimas. Minusas — tekstai ribojami šablonais (sprendžiama `phrases()` enumeracija). Statinis turinys (pvz. mokyklos programai) vėliau gali būti „generatorius“, kuris renkasi iš JSON banko — tas pats kontraktas.
