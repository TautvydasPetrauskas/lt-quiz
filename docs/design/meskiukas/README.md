# Meškiuko gestai ir žaidimų patikra

2026-12-20 · Vietinis bandymas 5–7 m. vaikams. Atidarykite [demo.html](demo.html) iš projekto aplanko. Paveikslėlis ir keturi balso įrašai įkeliami iš `public`. Pirmąją frazę paleidžia „Klausyti“.

## Ką stebėti

Meškiukas pasisveikina, laukia, klausosi, susimąsto, padrąsina ir džiaugiasi. Paspaudus „Radau!“ skamba klausimas apie papildomą obuolį. Pasirinkus du galima bandyti dar kartą. Pasirinkus tris galima pradėti iš naujo. Atsakymų vietos keičiamos atsitiktinai.

Stebėkite, ar vaikas po „Radau!“ be suaugusiojo nurodymo paliečia paveikslėlį. Pakartokite su sumažintu judesiu. Užrašykite, ar vaikas skaičiuoja obuolius, ar žiūri tik į meškiuką. Tikro radinio prototipas netikrina.

## „Claude“ perduodamos pastabos

### 1. Iškyla · atkartota Chromium, 375 × 667

Atverti `/iskyla` su nauju profiliu. Paspausti pirmą draugą, antrą ir per 700 ms vėl antrą. Turgus atsidaro su vienu draugu ant patiesalo, o krepšeliui vis dar reikia dviejų prekių.

[PicnicScreen.tsx](../../../src/features/picnic/PicnicScreen.tsx) funkcija `toggleFriend` suplanuoja perėjimą. Pasirinkimo atšaukimas laikmačio nesustabdo. Siūlau perėjimą susieti su pilnu draugų sąrašu ir laikmatį išvalyti pasikeitus sąrašui. E2E patikroje po atšaukimo ir 800 ms turi likti draugų pasirinkimas. Pasirinkus antrą draugą dar kartą turi atsidaryti turgus su dviem draugais.

### 2. Meškiuko lobis · atkartota Chromium, 375 × 667

Atverti `/lobis`, pereiti skaičių ir raidės etapus. Trečiame etape nėra „Neturime“. Jei netinka nurodytas baldas, vaikas gali tik patvirtinti veiksmą arba išeiti. Matomas užrašas „Padėjau!“, prieinamas pavadinimas „Radau“.

[TreasureScreen.tsx](../../../src/features/treasure/TreasureScreen.tsx) rodyti keitimo mygtuką ir vietos etape, suderinti pavadinimus. [treasure.ts](../../../src/engine/treasure.ts) funkcijoje `placeStage` atmesti ankstesnį baldą abiem padėtims. Dabar atmetama tik viena baldo ir padėties pora. Teste tikrinti, kad pasikeistų baldas ir išliktų tas pats etapas.

### 3. Balso sekos · kodo peržiūra, dar reikia perklausyti

Abiejuose ekranuose po teisingo atsakymo paleidžiama `sayAll`, o pakeitus etapą efektas kviečia `say`. [AudioManager](../../../src/lib/audio/AudioManager.ts) prieš kitą frazę sustabdo ankstesnę. Patikrinti, ar girdėti visas pagyrimas ir nauja instrukcija. Jei pradžia nukertama, sujungti frazes į vieną seką ir palikti galimybę ją nutraukti nauju veiksmu.
