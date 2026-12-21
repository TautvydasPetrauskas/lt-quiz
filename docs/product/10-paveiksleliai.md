# Paveikslėliai — ką sugeneruoti

> **Šis failas sugeneruotas** (`pnpm images:prompts`) iš `src/content/card-images.ts` ir `src/content/sprites.ts`.
> Rankomis netaisyti — taisyti tuos failus ir paleisti skriptą iš naujo.

**Kam:** kad programėlė atrodytų gražiai ir vienodai — vietoj emoji visur vieno stiliaus paveikslėliai.
**Kas generuoja:** founderis per Codex (API raktų nereikia). **Stilius:** `style-v1` (`assets/prompts/style.json`).
**Būsena:** ⬜ reikia sugeneruoti · 🟡 failas yra, dar nepatvirtintas · ✅ patvirtintas.

| Grupė                | Iš viso | Liko sugeneruoti | Kur matosi                                     |
| -------------------- | ------- | ---------------- | ---------------------------------------------- |
| 1. Temų kortelės     | 56      | 10               | temų ekranas — pirmas, ką vaikas mato          |
| 2. Užduočių objektai | 179     | 92               | užduotyse (skaičiavimas, parduotuvė, varlytė…) |
| **Iš viso**          | **235** | **102**          |                                                |

## Kaip generuoti

**Paprasčiausia:** duok Codex'ui failą `assets/prompts/CODEX.md` — ten visa užduotis su sąrašu. Codex išsaugo
`assets/raw/<id>.png`, paleidžia `pnpm images:import` (apkerpa, centruoja, permatomas fonas → `public/sprites/`) ir
`pnpm images:check`. Tada Claude patikrina akimis, founderis — QA programėlėje.

Rankomis:

1. Kopijuok **prompt'ą** (jau su stiliumi) ir **Negative** (žemiau) į Codex. Dydis **1024×1024**, **permatomas fonas**.
2. Eksportuok **512×512 .webp** tiksliai tokiu vardu, kaip „Failas“ → `public/sprites/`.
3. Atidaryk programėlę — paveikslėlis **atsiranda pats** (kol failo nėra, rodomas emoji). Kodo keisti nereikia.
4. Palygink greta su 2–3 jau sugeneruotais: ar atrodo iš to paties rinkinio (vienodas kontūras, spalvos, šviesa).
5. Paleisk `pnpm images:prompts` — būsena pasikeis į 🟡. Patvirtintam `assets/prompts/sprites.json` įrašyk
   `"status": "approved"` ir `generation: { model, seed, date }`.

**Pirmiausia — 1 grupė (kortelės)**, tada objektai iš eilės (vaisiai ir gyvūnai matomi dažniausiai).
Pirmus 3 sugeneravus — parodyk man: jei stilius netinka, keisim `style.json` dabar, ne po 40 paveikslėlių.

**Negeneruojami** (piešiami kodu, kad būtų tikslūs): skaičiai, monetos, laikrodis, skaičių tiesė, figūros,
traukinukas, namelis, spalvinimo ir „sujunk taškus“ paveikslėliai.

**Negative — objektams:**

```
text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
```

**Negative — kortelėms** (gali būti keli daiktai scenoje):

```
text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
```

## Suvestinė

### 1. Temų kortelės (56)

| #   |     | Failas                         | Kas                      |
| --- | --- | ------------------------------ | ------------------------ |
| 1   | 🟡  | `card-skaiciai.webp`           | Skaičiai                 |
| 2   | 🟡  | `card-sudetis-atimtis.webp`    | Sudėtis ir atimtis       |
| 3   | 🟡  | `card-formos-desningumai.webp` | Formos ir dėsningumai    |
| 4   | 🟡  | `card-misrus.webp`             | Visko po truputį         |
| 5   | 🟡  | `card-kartojimas.webp`         | Kartojimas               |
| 6   | 🟡  | `card-piesti.webp`             | Piešti                   |
| 7   | 🟡  | `card-iskyla.webp`             | Iškyla                   |
| 8   | 🟡  | `card-kas-priekyje.webp`       | Kas priekyje?            |
| 9   | 🟡  | `card-uzdek.webp`              | Uždėk vieną ant kito     |
| 10  | 🟡  | `card-kuno-dalys.webp`         | Kūno dalys               |
| 11  | ⬜  | `card-kas-cia.webp`            | Kas čia?                 |
| 12  | ⬜  | `card-kur-gyvena.webp`         | Kur gyvena?              |
| 13  | ⬜  | `card-kaip-ziemoja.webp`       | Kaip žiemoja?            |
| 14  | ⬜  | `card-kieno-vaikas.webp`       | Kieno vaikas?            |
| 15  | ⬜  | `card-koks-medis.webp`         | Koks medis?              |
| 16  | ⬜  | `card-kuo-keliausi.webp`       | Kuo keliausi?            |
| 17  | ⬜  | `card-gyva-negyva.webp`        | Gyva ar negyva?          |
| 18  | ⬜  | `card-metu-laikai.webp`        | Koks metų laikas?        |
| 19  | ⬜  | `card-veliava.webp`            | Lietuvos vėliava         |
| 20  | 🟡  | `card-kopijuok.webp`           | Kopijuok tinklelyje      |
| 21  | 🟡  | `card-sniego-seniai.webp`      | Sniego seniai            |
| 22  | 🟡  | `card-spalvink.webp`           | Spalvink pagal skaičių   |
| 23  | 🟡  | `card-lobis.webp`              | Meškiuko lobis           |
| 24  | 🟡  | `card-raides.webp`             | Raidės                   |
| 25  | ⬜  | `card-pasaulis.webp`           | Pasaulis                 |
| 26  | 🟡  | `card-rask-raide.webp`         | Rask raidę               |
| 27  | 🟡  | `card-raidziu-labirintas.webp` | Raidžių labirintas       |
| 28  | 🟡  | `card-pirmoji-raide.webp`      | Kokia raide prasideda?   |
| 29  | 🟡  | `card-trukstama-raide.webp`    | Trūkstama raidė          |
| 30  | 🟡  | `card-skiemenys.webp`          | Skiemenys                |
| 31  | 🟡  | `card-sudek-zodi.webp`         | Sudėk žodį               |
| 32  | 🟡  | `card-perskaityk.webp`         | Perskaityk               |
| 33  | 🟡  | `card-trumpi-sakiniai.webp`    | Trumpi sakiniai          |
| 34  | 🟡  | `card-skaityk-paspausk.webp`   | Perskaityk ir paspausk   |
| 35  | 🟡  | `card-kur-padeti.webp`         | Kur padėti?              |
| 36  | 🟡  | `card-simetrija.webp`          | Simetrija                |
| 37  | 🟡  | `card-delione.webp`            | Dėlionė iš figūrų        |
| 38  | 🟡  | `card-kur-suklydo.webp`        | Kur suklydo?             |
| 39  | 🟡  | `card-kas-po-ko.webp`          | Kas po ko?               |
| 40  | 🟡  | `card-laikrodis.webp`          | Laikrodis                |
| 41  | 🟡  | `card-savaites-dienos.webp`    | Savaitės dienos          |
| 42  | 🟡  | `card-kas-dingo.webp`          | Kas dingo?               |
| 43  | 🟡  | `card-varlyte.webp`            | Varlytė šokinėja         |
| 44  | 🟡  | `card-poros.webp`              | Rask poras               |
| 45  | 🟡  | `card-parduotuve.webp`         | Parduotuvė               |
| 46  | 🟡  | `card-ka-nupirksi.webp`        | Ką nupirksi?             |
| 47  | 🟡  | `card-sujunk-taskus.webp`      | Sujunk taškus            |
| 48  | 🟡  | `card-labirintas.webp`         | Skaičių labirintas       |
| 49  | 🟡  | `card-idek-tiek.webp`          | Įdėk tiek, kiek reikia   |
| 50  | 🟡  | `card-kelintas.webp`           | Kelintas eilėje?         |
| 51  | 🟡  | `card-meskiukai.webp`          | Kam kuris tinka?         |
| 52  | 🟡  | `card-seselis.webp`            | Kieno šešėlis?           |
| 53  | 🟡  | `card-uzdaviniai.webp`         | Uždaviniai               |
| 54  | 🟡  | `card-kiek-bus.webp`           | Kiek bus?                |
| 55  | 🟡  | `card-kur-tieseje.webp`        | Kur skaičius tiesėje?    |
| 56  | 🟡  | `ill-kuno-dalys.webp`          | Iliustracija: Kūno dalys |

### 2. Užduočių objektai (179)

| #   |     | Failas               | Kas                 |
| --- | --- | -------------------- | ------------------- |
| 1   | 🟡  | `apple.webp`         | obuolys             |
| 2   | 🟡  | `pear.webp`          | kriaušė             |
| 3   | 🟡  | `banana.webp`        | bananas             |
| 4   | 🟡  | `strawberry.webp`    | braškė              |
| 5   | 🟡  | `cat.webp`           | katinas             |
| 6   | 🟡  | `dog.webp`           | šuo                 |
| 7   | 🟡  | `duck.webp`          | antis               |
| 8   | 🟡  | `fish.webp`          | žuvytė              |
| 9   | 🟡  | `ladybug.webp`       | boružė              |
| 10  | 🟡  | `ball.webp`          | kamuolys            |
| 11  | 🟡  | `balloon.webp`       | balionas            |
| 12  | 🟡  | `car.webp`           | mašinėlė            |
| 13  | 🟡  | `star.webp`          | žvaigždutė          |
| 14  | 🟡  | `flower.webp`        | gėlytė              |
| 15  | 🟡  | `mushroom.webp`      | grybas              |
| 16  | 🟡  | `leaf.webp`          | lapas               |
| 17  | 🟡  | `lollipop.webp`      | ledinukas           |
| 18  | 🟡  | `cupcake.webp`       | keksiukas           |
| 19  | 🟡  | `cookie.webp`        | sausainis           |
| 20  | 🟡  | `candy.webp`         | saldainis           |
| 21  | 🟡  | `croissant.webp`     | ragelis             |
| 22  | 🟡  | `teddy.webp`         | meškiukas           |
| 23  | 🟡  | `bed.webp`           | lovytė              |
| 24  | 🟡  | `chair.webp`         | kėdutė              |
| 25  | 🟡  | `bowl.webp`          | dubenėlis           |
| 26  | 🟡  | `frog.webp`          | varlytė             |
| 27  | 🟡  | `alarm.webp`         | žadintuvas          |
| 28  | 🟡  | `kindergarten.webp`  | darželis            |
| 29  | 🟡  | `egg.webp`           | kiaušinis           |
| 30  | 🟡  | `hatchling.webp`     | išsiritęs viščiukas |
| 31  | 🟡  | `chick.webp`         | viščiukas           |
| 32  | 🟡  | `hen.webp`           | višta               |
| 33  | 🟡  | `baby.webp`          | kūdikis             |
| 34  | 🟡  | `girl.webp`          | mergaitė            |
| 35  | 🟡  | `mom.webp`           | mama                |
| 36  | 🟡  | `grandma.webp`       | močiutė             |
| 37  | 🟡  | `spring.webp`        | pavasaris           |
| 38  | 🟡  | `summer.webp`        | vasara              |
| 39  | 🟡  | `autumn.webp`        | ruduo               |
| 40  | 🟡  | `winter.webp`        | žiema               |
| 41  | 🟡  | `seed.webp`          | sėkla               |
| 42  | 🟡  | `sprout.webp`        | daigas              |
| 43  | 🟡  | `sunflower.webp`     | saulėgrąža          |
| 44  | 🟡  | `cloud.webp`         | debesis             |
| 45  | 🟡  | `rain.webp`          | lietus              |
| 46  | 🟡  | `rainbow.webp`       | vaivorykštė         |
| 47  | 🟡  | `pie.webp`           | pyragas             |
| 48  | 🟡  | `wheat.webp`         | varpa               |
| 49  | 🟡  | `bread.webp`         | duona               |
| 50  | 🟡  | `sandwich.webp`      | sumuštinis          |
| 51  | 🟡  | `cow.webp`           | karvė               |
| 52  | 🟡  | `horse.webp`         | arklys              |
| 53  | 🟡  | `pig.webp`           | kiaulė              |
| 54  | 🟡  | `sheep.webp`         | avis                |
| 55  | 🟡  | `goat.webp`          | ožka                |
| 56  | 🟡  | `rabbit.webp`        | triušis             |
| 57  | 🟡  | `fox.webp`           | lapė                |
| 58  | 🟡  | `wolf.webp`          | vilkas              |
| 59  | 🟡  | `hare.webp`          | kiškis              |
| 60  | 🟡  | `hedgehog.webp`      | ežys                |
| 61  | 🟡  | `squirrel.webp`      | voverė              |
| 62  | 🟡  | `deer.webp`          | stirna              |
| 63  | 🟡  | `boar.webp`          | šernas              |
| 64  | 🟡  | `bear.webp`          | meška               |
| 65  | 🟡  | `stork.webp`         | gandras             |
| 66  | 🟡  | `tit.webp`           | zylė                |
| 67  | 🟡  | `calf.webp`          | veršelis            |
| 68  | 🟡  | `foal.webp`          | kumeliukas          |
| 69  | 🟡  | `piglet.webp`        | paršelis            |
| 70  | 🟡  | `lamb.webp`          | ėriukas             |
| 71  | 🟡  | `foxcub.webp`        | lapiukas            |
| 72  | 🟡  | `kid.webp`           | ožiukas             |
| 73  | 🟡  | `maple.webp`         | klevas              |
| 74  | 🟡  | `oak.webp`           | ąžuolas             |
| 75  | 🟡  | `birch.webp`         | beržas              |
| 76  | 🟡  | `spruce.webp`        | eglė                |
| 77  | 🟡  | `pine.webp`          | pušis               |
| 78  | 🟡  | `linden.webp`        | liepa               |
| 79  | 🟡  | `chestnut.webp`      | kaštonas            |
| 80  | 🟡  | `rowan.webp`         | šermukšnis          |
| 81  | 🟡  | `appletree.webp`     | obelis              |
| 82  | 🟡  | `oakleaf.webp`       | ąžuolo lapas        |
| 83  | 🟡  | `mapleleaf.webp`     | klevo lapas         |
| 84  | 🟡  | `acorn.webp`         | gilė                |
| 85  | 🟡  | `cone.webp`          | eglės kankorėžis    |
| 86  | 🟡  | `conker.webp`        | kaštonas            |
| 87  | 🟡  | `mapleseed.webp`     | klevo sparnavaisis  |
| 88  | ⬜  | `badger.webp`        | barsukas            |
| 89  | ⬜  | `marten.webp`        | kiaunė              |
| 90  | ⬜  | `otter.webp`         | ūdra                |
| 91  | ⬜  | `beaver.webp`        | bebras              |
| 92  | ⬜  | `elk.webp`           | briedis             |
| 93  | ⬜  | `lynx.webp`          | lūšis               |
| 94  | ⬜  | `bat.webp`           | šikšnosparnis       |
| 95  | ⬜  | `mouse.webp`         | pelė                |
| 96  | ⬜  | `mole.webp`          | kurmis              |
| 97  | ⬜  | `cuckoo.webp`        | gegutė              |
| 98  | ⬜  | `woodpecker.webp`    | genys               |
| 99  | ⬜  | `owl.webp`           | pelėda              |
| 100 | ⬜  | `swallow.webp`       | kregždė             |
| 101 | ⬜  | `starling.webp`      | varnėnas            |
| 102 | ⬜  | `sparrow.webp`       | žvirblis            |
| 103 | ⬜  | `crow.webp`          | varna               |
| 104 | ⬜  | `swan.webp`          | gulbė               |
| 105 | ⬜  | `goose.webp`         | žąsis               |
| 106 | ⬜  | `rooster.webp`       | gaidys              |
| 107 | ⬜  | `bee.webp`           | bitė                |
| 108 | ⬜  | `wasp.webp`          | vapsva              |
| 109 | ⬜  | `bumblebee.webp`     | kamanė              |
| 110 | ⬜  | `butterfly.webp`     | drugelis            |
| 111 | ⬜  | `dragonfly.webp`     | laumžirgis          |
| 112 | ⬜  | `ant.webp`           | skruzdėlė           |
| 113 | ⬜  | `grasshopper.webp`   | žiogas              |
| 114 | ⬜  | `caterpillar.webp`   | vikšras             |
| 115 | ⬜  | `lizard.webp`        | driežas             |
| 116 | ⬜  | `grasssnake.webp`    | žaltys              |
| 117 | ⬜  | `adder.webp`         | angis               |
| 118 | ⬜  | `tadpole.webp`       | buožgalvis          |
| 119 | ⬜  | `pike.webp`          | lydeka              |
| 120 | ⬜  | `perch.webp`         | ešerys              |
| 121 | ⬜  | `elephant.webp`      | dramblys            |
| 122 | ⬜  | `giraffe.webp`       | žirafa              |
| 123 | ⬜  | `lion.webp`          | liūtas              |
| 124 | ⬜  | `monkey.webp`        | beždžionė           |
| 125 | ⬜  | `penguin.webp`       | pingvinas           |
| 126 | ⬜  | `kangaroo.webp`      | kengūra             |
| 127 | ⬜  | `zebra.webp`         | zebras              |
| 128 | ⬜  | `polarbear.webp`     | baltasis lokys      |
| 129 | ⬜  | `camel.webp`         | kupranugaris        |
| 130 | ⬜  | `seal.webp`          | ruonis              |
| 131 | ⬜  | `crocodile.webp`     | krokodilas          |
| 132 | ⬜  | `tiger.webp`         | tigras              |
| 133 | ⬜  | `puppy.webp`         | šuniukas            |
| 134 | ⬜  | `kitten.webp`        | kačiukas            |
| 135 | ⬜  | `wolfcub.webp`       | vilkiukas           |
| 136 | ⬜  | `bearcub.webp`       | meškiukas           |
| 137 | ⬜  | `leveret.webp`       | kiškiukas           |
| 138 | ⬜  | `fawn.webp`          | stirniukas          |
| 139 | ⬜  | `boarlet.webp`       | šerniukas           |
| 140 | ⬜  | `duckling.webp`      | ančiukas            |
| 141 | ⬜  | `gosling.webp`       | žąsiukas            |
| 142 | ⬜  | `pinecone.webp`      | pušies kankorėžis   |
| 143 | ⬜  | `rowanberry.webp`    | šermukšnio uoga     |
| 144 | ⬜  | `catkin.webp`        | beržo kačiukas      |
| 145 | ⬜  | `lindenflower.webp`  | liepos žiedas       |
| 146 | ⬜  | `hazel.webp`         | lazdynas            |
| 147 | ⬜  | `lilac.webp`         | alyva               |
| 148 | ⬜  | `birdcherry.webp`    | ieva                |
| 149 | ⬜  | `dandelion.webp`     | kiaulpienė          |
| 150 | ⬜  | `clover.webp`        | dobilas             |
| 151 | ⬜  | `hepatica.webp`      | žibuoklė            |
| 152 | ⬜  | `tulip.webp`         | tulpė               |
| 153 | ⬜  | `hazelnut.webp`      | riešutas            |
| 154 | ⬜  | `barn.webp`          | tvartas             |
| 155 | ⬜  | `forest.webp`        | miškas              |
| 156 | ⬜  | `pond.webp`          | tvenkinys           |
| 157 | ⬜  | `globe.webp`         | gaublys             |
| 158 | ⬜  | `iceberg.webp`       | ledkalnis           |
| 159 | ⬜  | `desert.webp`        | dykuma              |
| 160 | ⬜  | `den.webp`           | urvas               |
| 161 | ⬜  | `feeder.webp`        | lesykla             |
| 162 | ⬜  | `flock.webp`         | paukščių pulkas     |
| 163 | ⬜  | `airplane.webp`      | lėktuvas            |
| 164 | ⬜  | `helicopter.webp`    | sraigtasparnis      |
| 165 | ⬜  | `hotairballoon.webp` | oro balionas        |
| 166 | ⬜  | `automobile.webp`    | automobilis         |
| 167 | ⬜  | `bus.webp`           | autobusas           |
| 168 | ⬜  | `bicycle.webp`       | dviratis            |
| 169 | ⬜  | `train.webp`         | traukinys           |
| 170 | ⬜  | `motorcycle.webp`    | motociklas          |
| 171 | ⬜  | `tractor.webp`       | traktorius          |
| 172 | ⬜  | `ship.webp`          | laivas              |
| 173 | ⬜  | `boat.webp`          | valtis              |
| 174 | ⬜  | `sailboat.webp`      | burlaivis           |
| 175 | ⬜  | `road.webp`          | kelias              |
| 176 | ⬜  | `sea.webp`           | jūra                |
| 177 | ⬜  | `stone.webp`         | akmuo               |
| 178 | ⬜  | `snowflake.webp`     | snaigė              |
| 179 | ⬜  | `hammer.webp`        | plaktukas           |

---

## 1. Temų kortelės — prompt'ai

### 1. 🟡 `card-skaiciai` — Skaičiai

Failas: `public/sprites/card-skaiciai.webp`

```
a colorful wooden toy abacus with round beads. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 2. 🟡 `card-sudetis-atimtis` — Sudėtis ir atimtis

Failas: `public/sprites/card-sudetis-atimtis.webp`

```
two small groups of red apples coming together on a table. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 3. 🟡 `card-formos-desningumai` — Formos ir dėsningumai

Failas: `public/sprites/card-formos-desningumai.webp`

```
a yellow triangle, a blue cube and a red ball toy blocks together. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 4. 🟡 `card-misrus` — Visko po truputį

Failas: `public/sprites/card-misrus.webp`

```
a toy box overflowing with a star, a heart, a ball and a toy car. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 5. 🟡 `card-kartojimas` — Kartojimas

Failas: `public/sprites/card-kartojimas.webp`

```
a cute owl wearing round glasses reading an open picture book. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 6. 🟡 `card-piesti` — Piešti

Failas: `public/sprites/card-piesti.webp`

```
a painter palette with a brush and colorful crayons. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 7. 🟡 `card-iskyla` — Iškyla

Failas: `public/sprites/card-iskyla.webp`

```
a picnic blanket on a green meadow with a wicker basket, apples and a cookie, a cute cat and a dog sitting on it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 8. 🟡 `card-kas-priekyje` — Kas priekyje?

Failas: `public/sprites/card-kas-priekyje.webp`

```
a red winter hat, a blue mitten and a striped scarf lying on top of each other, overlapping. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 9. 🟡 `card-uzdek` — Uždėk vieną ant kito

Failas: `public/sprites/card-uzdek.webp`

```
two transparent plastic cards stacked on top of each other, one with a red circle and one with a blue star. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 10. 🟡 `card-kuno-dalys` — Kūno dalys

Failas: `public/sprites/card-kuno-dalys.webp`

```
a cute smiling child waving, pointing at own nose. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 11. ⬜ `card-kas-cia` — Kas čia?

Failas: `public/sprites/card-kas-cia.webp`

```
a cute hedgehog, an owl and a fox peeking out from behind a tree in a forest. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 12. ⬜ `card-kur-gyvena` — Kur gyvena?

Failas: `public/sprites/card-kur-gyvena.webp`

```
a red farm barn on the left and a green forest on the right with a small pond between them. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 13. ⬜ `card-kaip-ziemoja` — Kaip žiemoja?

Failas: `public/sprites/card-kaip-ziemoja.webp`

```
a sleeping bear in a snowy den and a little bird at a bird feeder in the snow, storks flying away in the sky. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 14. ⬜ `card-kieno-vaikas` — Kieno vaikas?

Failas: `public/sprites/card-kieno-vaikas.webp`

```
a cow with a small calf standing next to each other on green grass. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 15. ⬜ `card-koks-medis` — Koks medis?

Failas: `public/sprites/card-koks-medis.webp`

```
three different trees side by side: a spruce, a white birch and an apple tree with red apples. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 16. ⬜ `card-kuo-keliausi` — Kuo keliausi?

Failas: `public/sprites/card-kuo-keliausi.webp`

```
a red airplane in the sky, a yellow bus on a road and a white sailboat on blue water. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 17. ⬜ `card-gyva-negyva` — Gyva ar negyva?

Failas: `public/sprites/card-gyva-negyva.webp`

```
a small green sprout growing next to a grey stone and a red toy ball. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 18. ⬜ `card-metu-laikai` — Koks metų laikas?

Failas: `public/sprites/card-metu-laikai.webp`

```
one tree shown in four parts: spring blossoms, green summer leaves, orange autumn leaves and snowy winter branches. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 19. ⬜ `card-veliava` — Lietuvos vėliava

Failas: `public/sprites/card-veliava.webp`

```
a cute child holding a small waving flag with three horizontal stripes: yellow on top, green in the middle, red at the bottom. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 20. 🟡 `card-kopijuok` — Kopijuok tinklelyje

Failas: `public/sprites/card-kopijuok.webp`

```
two small square grids side by side, the left one with a few colored squares and the right one being colored the same way with a crayon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 21. 🟡 `card-sniego-seniai` — Sniego seniai

Failas: `public/sprites/card-sniego-seniai.webp`

```
three small cute snowmen standing in a row in the snow. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 22. 🟡 `card-spalvink` — Spalvink pagal skaičių

Failas: `public/sprites/card-spalvink.webp`

```
a coloring page of a simple apple half colored in red with a red crayon lying next to it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 23. 🟡 `card-lobis` — Meškiuko lobis

Failas: `public/sprites/card-lobis.webp`

```
a cute teddy bear holding a magnifying glass next to a small open wooden treasure chest with a golden star inside. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 24. 🟡 `card-raides` — Raidės

Failas: `public/sprites/card-raides.webp`

```
a stack of colorful wooden toy blocks next to an open picture book. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 25. ⬜ `card-pasaulis` — Pasaulis

Failas: `public/sprites/card-pasaulis.webp`

```
a cheerful globe of the Earth with a small fox, a tree and a Lithuanian flag around it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 26. 🟡 `card-rask-raide` — Rask raidę

Failas: `public/sprites/card-rask-raide.webp`

```
a magnifying glass over colorful wooden toy blocks. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 27. 🟡 `card-raidziu-labirintas` — Raidžių labirintas

Failas: `public/sprites/card-raidziu-labirintas.webp`

```
a cute ant walking along a path of colorful wooden toy blocks toward a picnic basket. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 28. 🟡 `card-pirmoji-raide` — Kokia raide prasideda?

Failas: `public/sprites/card-pirmoji-raide.webp`

```
a cute cat sitting next to colorful wooden toy blocks. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 29. 🟡 `card-trukstama-raide` — Trūkstama raidė

Failas: `public/sprites/card-trukstama-raide.webp`

```
a row of blank colorful wooden toy blocks with one block missing in the middle, a cute cat holding the missing block. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 30. 🟡 `card-skiemenys` — Skiemenys

Failas: `public/sprites/card-skiemenys.webp`

```
two colorful wooden toy blocks side by side, joined like train cars. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 31. 🟡 `card-sudek-zodi` — Sudėk žodį

Failas: `public/sprites/card-sudek-zodi.webp`

```
two colorful puzzle pieces joining together next to a cute cat. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 32. 🟡 `card-perskaityk` — Perskaityk

Failas: `public/sprites/card-perskaityk.webp`

```
an open colorful picture book with a cute cat on the page. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 33. 🟡 `card-trumpi-sakiniai` — Trumpi sakiniai

Failas: `public/sprites/card-trumpi-sakiniai.webp`

```
a cute cat sleeping on top of a small wooden bed with a blue blanket. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 34. 🟡 `card-skaityk-paspausk` — Perskaityk ir paspausk

Failas: `public/sprites/card-skaityk-paspausk.webp`

```
a small wooden sign with blank letters next to two cute red mushrooms. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 35. 🟡 `card-kur-padeti` — Kur padėti?

Failas: `public/sprites/card-kur-padeti.webp`

```
a small wooden chair with a red ball on the seat and a teddy bear under it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 36. 🟡 `card-simetrija` — Simetrija

Failas: `public/sprites/card-simetrija.webp`

```
a cute butterfly with perfectly matching left and right wings next to two small towers of colorful toy cubes. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 37. 🟡 `card-delione` — Dėlionė iš figūrų

Failas: `public/sprites/card-delione.webp`

```
a simple toy house built from flat colorful wooden shapes: a red triangle roof on a blue square, a green triangle lying next to it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 38. 🟡 `card-kur-suklydo` — Kur suklydo?

Failas: `public/sprites/card-kur-suklydo.webp`

```
a row of colorful toy blocks with a magnifying glass over one odd block. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 39. 🟡 `card-kas-po-ko` — Kas po ko?

Failas: `public/sprites/card-kas-po-ko.webp`

```
three little picture cards in a row: an egg, a hatching chick, a fluffy chick. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 40. 🟡 `card-laikrodis` — Laikrodis

Failas: `public/sprites/card-laikrodis.webp`

```
a cheerful round red alarm clock with two bells on top. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 41. 🟡 `card-savaites-dienos` — Savaitės dienos

Failas: `public/sprites/card-savaites-dienos.webp`

```
a cute toy train with seven small wagons in rainbow colors (red, orange, yellow, green, light blue, blue, purple), no numbers or letters. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 42. 🟡 `card-kas-dingo` — Kas dingo?

Failas: `public/sprites/card-kas-dingo.webp`

```
a cute cat lifting the corner of a blue blanket, peeking at a ball, an apple and a teddy bear underneath. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 43. 🟡 `card-varlyte` — Varlytė šokinėja

Failas: `public/sprites/card-varlyte.webp`

```
a cute green frog jumping in an arc over round stepping stones. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 44. 🟡 `card-poros` — Rask poras

Failas: `public/sprites/card-poros.webp`

```
two playing cards with dots leaning on each other like friends. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 45. 🟡 `card-parduotuve` — Parduotuvė

Failas: `public/sprites/card-parduotuve.webp`

```
a small friendly market stall with a striped awning, sweets and a few coins on the counter. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 46. 🟡 `card-ka-nupirksi` — Ką nupirksi?

Failas: `public/sprites/card-ka-nupirksi.webp`

```
an open red coin purse with a few copper coins and a lollipop next to it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 47. 🟡 `card-sujunk-taskus` — Sujunk taškus

Failas: `public/sprites/card-sujunk-taskus.webp`

```
a pencil drawing a star by connecting dots, no numbers. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 48. 🟡 `card-labirintas` — Skaičių labirintas

Failas: `public/sprites/card-labirintas.webp`

```
a cute ant walking through a simple maze toward a picnic basket. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 49. 🟡 `card-idek-tiek` — Įdėk tiek, kiek reikia

Failas: `public/sprites/card-idek-tiek.webp`

```
a small cute house with apples visible in its open windows. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 50. 🟡 `card-kelintas` — Kelintas eilėje?

Failas: `public/sprites/card-kelintas.webp`

```
a cute toy steam train with three colorful wagons, an animal in each wagon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 51. 🟡 `card-meskiukai` — Kam kuris tinka?

Failas: `public/sprites/card-meskiukai.webp`

```
three teddy bears of clearly different sizes standing in a row: small, medium and big. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 52. 🟡 `card-seselis` — Kieno šešėlis?

Failas: `public/sprites/card-seselis.webp`

```
a cute cat sitting next to its black silhouette shadow. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 53. 🟡 `card-uzdaviniai` — Uždaviniai

Failas: `public/sprites/card-uzdaviniai.webp`

```
a red toy car and a wrapped gift box. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 54. 🟡 `card-kiek-bus` — Kiek bus?

Failas: `public/sprites/card-kiek-bus.webp`

```
a hand putting one more apple into a small basket of apples. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 55. 🟡 `card-kur-tieseje` — Kur skaičius tiesėje?

Failas: `public/sprites/card-kur-tieseje.webp`

```
a cute green frog sitting on a simple ruler-like line with evenly spaced marks, no numbers. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 56. 🟡 `ill-kuno-dalys` — Iliustracija: Kūno dalys

Failas: `public/sprites/ill-kuno-dalys.webp`

```
a cute smiling child standing straight and facing forward, full body from head to feet, arms held slightly away from the body with open palms facing forward, legs slightly apart, short brown hair, light blue short-sleeved t-shirt, blue trousers, red shoes; eyes, nose, mouth, ears, cheeks, neck, elbows, knees and feet clearly visible and separate. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

## 2. Užduočių objektai — prompt'ai

### 1. 🟡 `apple` — obuolys

Failas: `public/sprites/apple.webp`

```
a red apple. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 2. 🟡 `pear` — kriaušė

Failas: `public/sprites/pear.webp`

```
a green pear. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 3. 🟡 `banana` — bananas

Failas: `public/sprites/banana.webp`

```
a yellow banana. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 4. 🟡 `strawberry` — braškė

Failas: `public/sprites/strawberry.webp`

```
a strawberry. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 5. 🟡 `cat` — katinas

Failas: `public/sprites/cat.webp`

```
a sitting orange cat. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 6. 🟡 `dog` — šuo

Failas: `public/sprites/dog.webp`

```
a sitting brown puppy. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 7. 🟡 `duck` — antis

Failas: `public/sprites/duck.webp`

```
a white duck with an orange flat beak and orange webbed feet, standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 8. 🟡 `fish` — žuvytė

Failas: `public/sprites/fish.webp`

```
a small blue fish. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 9. 🟡 `ladybug` — boružė

Failas: `public/sprites/ladybug.webp`

```
a ladybug. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 10. 🟡 `ball` — kamuolys

Failas: `public/sprites/ball.webp`

```
a colorful beach ball. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 11. 🟡 `balloon` — balionas

Failas: `public/sprites/balloon.webp`

```
a red balloon with a string. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 12. 🟡 `car` — mašinėlė

Failas: `public/sprites/car.webp`

```
a small blue toy car. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 13. 🟡 `star` — žvaigždutė

Failas: `public/sprites/star.webp`

```
a yellow star. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 14. 🟡 `flower` — gėlytė

Failas: `public/sprites/flower.webp`

```
a pink daisy flower. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 15. 🟡 `mushroom` — grybas

Failas: `public/sprites/mushroom.webp`

```
a red fly agaric mushroom with white dots. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 16. 🟡 `leaf` — lapas

Failas: `public/sprites/leaf.webp`

```
an orange autumn maple leaf. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 17. 🟡 `lollipop` — ledinukas

Failas: `public/sprites/lollipop.webp`

```
a round swirly lollipop on a stick. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 18. 🟡 `cupcake` — keksiukas

Failas: `public/sprites/cupcake.webp`

```
a cupcake with pink frosting and a cherry. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 19. 🟡 `cookie` — sausainis

Failas: `public/sprites/cookie.webp`

```
a round chocolate chip cookie. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 20. 🟡 `candy` — saldainis

Failas: `public/sprites/candy.webp`

```
a wrapped candy with twisted ends. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 21. 🟡 `croissant` — ragelis

Failas: `public/sprites/croissant.webp`

```
a golden croissant. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 22. 🟡 `teddy` — meškiukas

Failas: `public/sprites/teddy.webp`

```
a friendly brown teddy bear sitting, facing front. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 23. 🟡 `bed` — lovytė

Failas: `public/sprites/bed.webp`

```
a small wooden bed with a pillow and blanket, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 24. 🟡 `chair` — kėdutė

Failas: `public/sprites/chair.webp`

```
a small wooden chair, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 25. 🟡 `bowl` — dubenėlis

Failas: `public/sprites/bowl.webp`

```
a round bowl of porridge with a spoon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 26. 🟡 `frog` — varlytė

Failas: `public/sprites/frog.webp`

```
a cheerful small green frog sitting, ready to jump, side view facing right. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 27. 🟡 `alarm` — žadintuvas

Failas: `public/sprites/alarm.webp`

```
a round red alarm clock ringing in the morning. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 28. 🟡 `kindergarten` — darželis

Failas: `public/sprites/kindergarten.webp`

```
a small colorful kindergarten building with a playground slide. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 29. 🟡 `egg` — kiaušinis

Failas: `public/sprites/egg.webp`

```
a white hen egg lying in straw. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 30. 🟡 `hatchling` — išsiritęs viščiukas

Failas: `public/sprites/hatchling.webp`

```
a tiny yellow chick hatching out of a cracked eggshell. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 31. 🟡 `chick` — viščiukas

Failas: `public/sprites/chick.webp`

```
a fluffy yellow chick standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 32. 🟡 `hen` — višta

Failas: `public/sprites/hen.webp`

```
a brown hen standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 33. 🟡 `baby` — kūdikis

Failas: `public/sprites/baby.webp`

```
a smiling baby sitting in a diaper. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 34. 🟡 `girl` — mergaitė

Failas: `public/sprites/girl.webp`

```
a smiling girl about six years old, full body. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 35. 🟡 `mom` — mama

Failas: `public/sprites/mom.webp`

```
a smiling young woman, full body. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 36. 🟡 `grandma` — močiutė

Failas: `public/sprites/grandma.webp`

```
a smiling grandmother with grey hair and glasses, full body. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 37. 🟡 `spring` — pavasaris

Failas: `public/sprites/spring.webp`

```
a young tree with pink blossoms and tulips in spring. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 38. 🟡 `summer` — vasara

Failas: `public/sprites/summer.webp`

```
a lush green tree under a bright sun in summer. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 39. 🟡 `autumn` — ruduo

Failas: `public/sprites/autumn.webp`

```
a tree with orange and yellow leaves falling in autumn. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 40. 🟡 `winter` — žiema

Failas: `public/sprites/winter.webp`

```
a bare tree covered with snow in winter. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 41. 🟡 `seed` — sėkla

Failas: `public/sprites/seed.webp`

```
a single sunflower seed in a small pile of soil. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 42. 🟡 `sprout` — daigas

Failas: `public/sprites/sprout.webp`

```
a small green sprout with two leaves growing from soil. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 43. 🟡 `sunflower` — saulėgrąža

Failas: `public/sprites/sunflower.webp`

```
a tall blooming sunflower. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 44. 🟡 `cloud` — debesis

Failas: `public/sprites/cloud.webp`

```
a grey cloud. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 45. 🟡 `rain` — lietus

Failas: `public/sprites/rain.webp`

```
a cloud with rain drops falling. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 46. 🟡 `rainbow` — vaivorykštė

Failas: `public/sprites/rainbow.webp`

```
a bright rainbow with small white clouds at both ends. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 47. 🟡 `pie` — pyragas

Failas: `public/sprites/pie.webp`

```
a golden apple pie. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 48. 🟡 `wheat` — varpa

Failas: `public/sprites/wheat.webp`

```
a golden ear of wheat. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 49. 🟡 `bread` — duona

Failas: `public/sprites/bread.webp`

```
a loaf of bread. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 50. 🟡 `sandwich` — sumuštinis

Failas: `public/sprites/sandwich.webp`

```
an open sandwich: a slice of bread with cheese and cucumber. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 51. 🟡 `cow` — karvė

Failas: `public/sprites/cow.webp`

```
a black-and-white dairy cow standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 52. 🟡 `horse` — arklys

Failas: `public/sprites/horse.webp`

```
a brown horse standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 53. 🟡 `pig` — kiaulė

Failas: `public/sprites/pig.webp`

```
a pink pig standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 54. 🟡 `sheep` — avis

Failas: `public/sprites/sheep.webp`

```
a fluffy white sheep standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 55. 🟡 `goat` — ožka

Failas: `public/sprites/goat.webp`

```
a white goat with small horns standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 56. 🟡 `rabbit` — triušis

Failas: `public/sprites/rabbit.webp`

```
a grey domestic rabbit sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 57. 🟡 `fox` — lapė

Failas: `public/sprites/fox.webp`

```
a red fox standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 58. 🟡 `wolf` — vilkas

Failas: `public/sprites/wolf.webp`

```
a grey wolf standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 59. 🟡 `hare` — kiškis

Failas: `public/sprites/hare.webp`

```
a brown wild hare with long ears sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 60. 🟡 `hedgehog` — ežys

Failas: `public/sprites/hedgehog.webp`

```
a hedgehog walking, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 61. 🟡 `squirrel` — voverė

Failas: `public/sprites/squirrel.webp`

```
a red squirrel sitting with a bushy tail. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 62. 🟡 `deer` — stirna

Failas: `public/sprites/deer.webp`

```
a roe deer standing, side view, no antlers. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 63. 🟡 `boar` — šernas

Failas: `public/sprites/boar.webp`

```
a dark brown wild boar standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 64. 🟡 `bear` — meška

Failas: `public/sprites/bear.webp`

```
a brown bear standing on four legs, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 65. 🟡 `stork` — gandras

Failas: `public/sprites/stork.webp`

```
a white stork with black wing tips and a red beak, standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 66. 🟡 `tit` — zylė

Failas: `public/sprites/tit.webp`

```
a great tit bird with a yellow belly and black head, perched. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 67. 🟡 `calf` — veršelis

Failas: `public/sprites/calf.webp`

```
a small black-and-white calf standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 68. 🟡 `foal` — kumeliukas

Failas: `public/sprites/foal.webp`

```
a small brown foal with long legs standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 69. 🟡 `piglet` — paršelis

Failas: `public/sprites/piglet.webp`

```
a small pink piglet standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 70. 🟡 `lamb` — ėriukas

Failas: `public/sprites/lamb.webp`

```
a small fluffy white lamb standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 71. 🟡 `foxcub` — lapiukas

Failas: `public/sprites/foxcub.webp`

```
a small fluffy red fox cub sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 72. 🟡 `kid` — ožiukas

Failas: `public/sprites/kid.webp`

```
a small white baby goat standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 73. 🟡 `maple` — klevas

Failas: `public/sprites/maple.webp`

```
a whole maple tree with a round crown of green five-pointed leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 74. 🟡 `oak` — ąžuolas

Failas: `public/sprites/oak.webp`

```
a whole big oak tree with a thick trunk and wide crown of lobed leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 75. 🟡 `birch` — beržas

Failas: `public/sprites/birch.webp`

```
a whole birch tree with a white trunk with black marks and small green leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 76. 🟡 `spruce` — eglė

Failas: `public/sprites/spruce.webp`

```
a whole spruce tree, cone-shaped, dark green. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 77. 🟡 `pine` — pušis

Failas: `public/sprites/pine.webp`

```
a whole Scots pine tree with a tall orange-brown trunk and green crown on top. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 78. 🟡 `linden` — liepa

Failas: `public/sprites/linden.webp`

```
a whole linden tree with heart-shaped green leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 79. 🟡 `chestnut` — kaštonas

Failas: `public/sprites/chestnut.webp`

```
a whole horse chestnut tree with big hand-shaped leaves and white flower spikes. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 80. 🟡 `rowan` — šermukšnis

Failas: `public/sprites/rowan.webp`

```
a whole rowan tree with clusters of red berries. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 81. 🟡 `appletree` — obelis

Failas: `public/sprites/appletree.webp`

```
a whole apple tree with red apples. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 82. 🟡 `oakleaf` — ąžuolo lapas

Failas: `public/sprites/oakleaf.webp`

```
a single green oak leaf with rounded lobes. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 83. 🟡 `mapleleaf` — klevo lapas

Failas: `public/sprites/mapleleaf.webp`

```
a single green five-pointed maple leaf. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 84. 🟡 `acorn` — gilė

Failas: `public/sprites/acorn.webp`

```
a single acorn with its cap. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 85. 🟡 `cone` — eglės kankorėžis

Failas: `public/sprites/cone.webp`

```
a single long narrow hanging brown spruce cone. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 86. 🟡 `conker` — kaštonas

Failas: `public/sprites/conker.webp`

```
a single shiny brown horse chestnut seed (conker). Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 87. 🟡 `mapleseed` — klevo sparnavaisis

Failas: `public/sprites/mapleseed.webp`

```
a single winged maple seed (helicopter seed). Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 88. ⬜ `badger` — barsukas

Failas: `public/sprites/badger.webp`

```
a European badger with a black-and-white striped face, walking, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 89. ⬜ `marten` — kiaunė

Failas: `public/sprites/marten.webp`

```
a pine marten: slim brown body, long bushy tail, cream-yellow throat patch, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 90. ⬜ `otter` — ūdra

Failas: `public/sprites/otter.webp`

```
a Eurasian otter: long sleek brown body, long thick pointed tail, small ears, standing by water, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 91. ⬜ `beaver` — bebras

Failas: `public/sprites/beaver.webp`

```
a beaver: chunky brown body, big orange front teeth, flat wide scaly paddle tail, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 92. ⬜ `elk` — briedis

Failas: `public/sprites/elk.webp`

```
a big dark brown moose (elk) with wide flat palmate antlers, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 93. ⬜ `lynx` — lūšis

Failas: `public/sprites/lynx.webp`

```
a Eurasian lynx: spotted beige fur, black ear tufts, short black-tipped tail, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 94. ⬜ `bat` — šikšnosparnis

Failas: `public/sprites/bat.webp`

```
a small brown bat with open wings, front view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 95. ⬜ `mouse` — pelė

Failas: `public/sprites/mouse.webp`

```
a small grey field mouse sitting, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 96. ⬜ `mole` — kurmis

Failas: `public/sprites/mole.webp`

```
a black velvety mole with big pink digging front paws, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 97. ⬜ `cuckoo` — gegutė

Failas: `public/sprites/cuckoo.webp`

```
a common cuckoo bird: grey back, striped white belly, long tail, perched. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 98. ⬜ `woodpecker` — genys

Failas: `public/sprites/woodpecker.webp`

```
a great spotted woodpecker: black-and-white with a red patch, clinging to a tree trunk. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 99. ⬜ `owl` — pelėda

Failas: `public/sprites/owl.webp`

```
a brown tawny owl with big round dark eyes, perched, front view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 100. ⬜ `swallow` — kregždė

Failas: `public/sprites/swallow.webp`

```
a barn swallow in flight: dark blue back, red throat, long forked tail. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 101. ⬜ `starling` — varnėnas

Failas: `public/sprites/starling.webp`

```
a common starling: small glossy black bird with tiny white speckles and a yellow beak, perched. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 102. ⬜ `sparrow` — žvirblis

Failas: `public/sprites/sparrow.webp`

```
a small brown house sparrow, perched. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 103. ⬜ `crow` — varna

Failas: `public/sprites/crow.webp`

```
a hooded crow: big bird with grey body and black head and wings, standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 104. ⬜ `swan` — gulbė

Failas: `public/sprites/swan.webp`

```
a white mute swan with an orange beak swimming, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 105. ⬜ `goose` — žąsis

Failas: `public/sprites/goose.webp`

```
a white domestic goose standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 106. ⬜ `rooster` — gaidys

Failas: `public/sprites/rooster.webp`

```
a colourful rooster with a red comb standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 107. ⬜ `bee` — bitė

Failas: `public/sprites/bee.webp`

```
a honey bee: small, fuzzy golden-brown with brown stripes, clear wings, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 108. ⬜ `wasp` — vapsva

Failas: `public/sprites/wasp.webp`

```
a wasp: smooth shiny bright yellow and black stripes, thin waist, no fuzz, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 109. ⬜ `bumblebee` — kamanė

Failas: `public/sprites/bumblebee.webp`

```
a bumblebee: big round very fuzzy body, black with yellow bands and a white tail, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 110. ⬜ `butterfly` — drugelis

Failas: `public/sprites/butterfly.webp`

```
a peacock butterfly with red wings and blue eye spots, wings open, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 111. ⬜ `dragonfly` — laumžirgis

Failas: `public/sprites/dragonfly.webp`

```
a blue dragonfly with long thin body and four clear wings, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 112. ⬜ `ant` — skruzdėlė

Failas: `public/sprites/ant.webp`

```
a red-brown ant, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 113. ⬜ `grasshopper` — žiogas

Failas: `public/sprites/grasshopper.webp`

```
a green grasshopper with long jumping hind legs, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 114. ⬜ `caterpillar` — vikšras

Failas: `public/sprites/caterpillar.webp`

```
a green caterpillar on a leaf, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 115. ⬜ `lizard` — driežas

Failas: `public/sprites/lizard.webp`

```
a small brown-green sand lizard, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 116. ⬜ `grasssnake` — žaltys

Failas: `public/sprites/grasssnake.webp`

```
a grass snake: dark grey-green snake with two bright yellow patches behind the head, coiled. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 117. ⬜ `adder` — angis

Failas: `public/sprites/adder.webp`

```
a common adder (viper): grey-brown snake with a black zigzag stripe along its back, coiled. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 118. ⬜ `tadpole` — buožgalvis

Failas: `public/sprites/tadpole.webp`

```
a dark tadpole with a round head and a long tail, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 119. ⬜ `pike` — lydeka

Failas: `public/sprites/pike.webp`

```
a northern pike fish: long green body with light spots and a long flat snout, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 120. ⬜ `perch` — ešerys

Failas: `public/sprites/perch.webp`

```
a European perch fish: green-gold with dark vertical stripes and red-orange fins, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 121. ⬜ `elephant` — dramblys

Failas: `public/sprites/elephant.webp`

```
a grey elephant with a long trunk, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 122. ⬜ `giraffe` — žirafa

Failas: `public/sprites/giraffe.webp`

```
a giraffe with a long neck and brown patches, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 123. ⬜ `lion` — liūtas

Failas: `public/sprites/lion.webp`

```
a lion with a big golden mane, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 124. ⬜ `monkey` — beždžionė

Failas: `public/sprites/monkey.webp`

```
a brown monkey sitting, front view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 125. ⬜ `penguin` — pingvinas

Failas: `public/sprites/penguin.webp`

```
a black-and-white penguin standing, front view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 126. ⬜ `kangaroo` — kengūra

Failas: `public/sprites/kangaroo.webp`

```
a kangaroo standing on its hind legs, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 127. ⬜ `zebra` — zebras

Failas: `public/sprites/zebra.webp`

```
a zebra with black-and-white stripes, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 128. ⬜ `polarbear` — baltasis lokys

Failas: `public/sprites/polarbear.webp`

```
a white polar bear walking, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 129. ⬜ `camel` — kupranugaris

Failas: `public/sprites/camel.webp`

```
a camel with two humps, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 130. ⬜ `seal` — ruonis

Failas: `public/sprites/seal.webp`

```
a grey seal lying on a rock, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 131. ⬜ `crocodile` — krokodilas

Failas: `public/sprites/crocodile.webp`

```
a green crocodile, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 132. ⬜ `tiger` — tigras

Failas: `public/sprites/tiger.webp`

```
an orange tiger with black stripes walking, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 133. ⬜ `puppy` — šuniukas

Failas: `public/sprites/puppy.webp`

```
a tiny newborn puppy lying down. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 134. ⬜ `kitten` — kačiukas

Failas: `public/sprites/kitten.webp`

```
a tiny fluffy kitten sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 135. ⬜ `wolfcub` — vilkiukas

Failas: `public/sprites/wolfcub.webp`

```
a small fluffy grey wolf cub sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 136. ⬜ `bearcub` — meškiukas

Failas: `public/sprites/bearcub.webp`

```
a small real brown bear cub (wild animal, not a toy) sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 137. ⬜ `leveret` — kiškiukas

Failas: `public/sprites/leveret.webp`

```
a small baby brown hare (leveret) sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 138. ⬜ `fawn` — stirniukas

Failas: `public/sprites/fawn.webp`

```
a small roe deer fawn with white spots, standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 139. ⬜ `boarlet` — šerniukas

Failas: `public/sprites/boarlet.webp`

```
a small wild boar piglet with light and dark stripes along its back. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 140. ⬜ `duckling` — ančiukas

Failas: `public/sprites/duckling.webp`

```
a small fluffy yellow duckling with an orange flat beak. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 141. ⬜ `gosling` — žąsiukas

Failas: `public/sprites/gosling.webp`

```
a small fluffy grey-yellow gosling with a dark beak. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 142. ⬜ `pinecone` — pušies kankorėžis

Failas: `public/sprites/pinecone.webp`

```
a single short round-egg-shaped brown pine cone. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 143. ⬜ `rowanberry` — šermukšnio uoga

Failas: `public/sprites/rowanberry.webp`

```
a small cluster of red rowan berries with a few green leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 144. ⬜ `catkin` — beržo kačiukas

Failas: `public/sprites/catkin.webp`

```
a hanging yellow-brown birch catkin on a thin twig. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 145. ⬜ `lindenflower` — liepos žiedas

Failas: `public/sprites/lindenflower.webp`

```
pale yellow linden flowers hanging under a long light-green bract. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 146. ⬜ `hazel` — lazdynas

Failas: `public/sprites/hazel.webp`

```
a whole hazel bush with many thin stems from the ground and round leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 147. ⬜ `lilac` — alyva

Failas: `public/sprites/lilac.webp`

```
a lilac bush with purple flower clusters. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 148. ⬜ `birdcherry` — ieva

Failas: `public/sprites/birdcherry.webp`

```
a bird cherry bush covered in hanging white flower clusters. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 149. ⬜ `dandelion` — kiaulpienė

Failas: `public/sprites/dandelion.webp`

```
a yellow dandelion flower with jagged leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 150. ⬜ `clover` — dobilas

Failas: `public/sprites/clover.webp`

```
a pink-purple clover flower with three-part leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 151. ⬜ `hepatica` — žibuoklė

Failas: `public/sprites/hepatica.webp`

```
a small blue-violet liverwort (hepatica) flower with three-lobed leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 152. ⬜ `tulip` — tulpė

Failas: `public/sprites/tulip.webp`

```
a red tulip flower on a green stem. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 153. ⬜ `hazelnut` — riešutas

Failas: `public/sprites/hazelnut.webp`

```
a single brown hazelnut. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 154. ⬜ `barn` — tvartas

Failas: `public/sprites/barn.webp`

```
a red wooden farm barn with a white door. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 155. ⬜ `forest` — miškas

Failas: `public/sprites/forest.webp`

```
a small forest: three green trees together, a spruce, a pine and a round leafy tree. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 156. ⬜ `pond` — tvenkinys

Failas: `public/sprites/pond.webp`

```
a small round blue pond with reeds and a water lily. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 157. ⬜ `globe` — gaublys

Failas: `public/sprites/globe.webp`

```
a school globe of the Earth on a stand. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 158. ⬜ `iceberg` — ledkalnis

Failas: `public/sprites/iceberg.webp`

```
a white snowy iceberg with light blue ice in cold sea. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 159. ⬜ `desert` — dykuma

Failas: `public/sprites/desert.webp`

```
a hot yellow sand dune with a green cactus and a big bright sun. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 160. ⬜ `den` — urvas

Failas: `public/sprites/den.webp`

```
a cozy burrow den under tree roots covered with snow, with small zzz above it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 161. ⬜ `feeder` — lesykla

Failas: `public/sprites/feeder.webp`

```
a small wooden bird feeder with seeds inside and snow on its roof. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 162. ⬜ `flock` — paukščių pulkas

Failas: `public/sprites/flock.webp`

```
a flock of small dark birds flying in a V shape towards a warm yellow sun. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 163. ⬜ `airplane` — lėktuvas

Failas: `public/sprites/airplane.webp`

```
a white passenger airplane flying, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 164. ⬜ `helicopter` — sraigtasparnis

Failas: `public/sprites/helicopter.webp`

```
a red helicopter flying, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 165. ⬜ `hotairballoon` — oro balionas

Failas: `public/sprites/hotairballoon.webp`

```
a colorful striped hot air balloon with a wicker basket. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 166. ⬜ `automobile` — automobilis

Failas: `public/sprites/automobile.webp`

```
a red family car, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 167. ⬜ `bus` — autobusas

Failas: `public/sprites/bus.webp`

```
a yellow city bus, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 168. ⬜ `bicycle` — dviratis

Failas: `public/sprites/bicycle.webp`

```
a green bicycle, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 169. ⬜ `train` — traukinys

Failas: `public/sprites/train.webp`

```
a short blue passenger train on rails, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 170. ⬜ `motorcycle` — motociklas

Failas: `public/sprites/motorcycle.webp`

```
a black motorcycle, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 171. ⬜ `tractor` — traktorius

Failas: `public/sprites/tractor.webp`

```
a green farm tractor with big back wheels, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 172. ⬜ `ship` — laivas

Failas: `public/sprites/ship.webp`

```
a big white passenger ship on the sea, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 173. ⬜ `boat` — valtis

Failas: `public/sprites/boat.webp`

```
a small wooden rowing boat with two oars, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 174. ⬜ `sailboat` — burlaivis

Failas: `public/sprites/sailboat.webp`

```
a sailboat with a big white sail, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 175. ⬜ `road` — kelias

Failas: `public/sprites/road.webp`

```
a short grey asphalt road with white dashed lines, seen from the side going into the distance. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 176. ⬜ `sea` — jūra

Failas: `public/sprites/sea.webp`

```
blue sea waves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 177. ⬜ `stone` — akmuo

Failas: `public/sprites/stone.webp`

```
a smooth grey stone. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 178. ⬜ `snowflake` — snaigė

Failas: `public/sprites/snowflake.webp`

```
a light blue six-pointed snowflake. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 179. ⬜ `hammer` — plaktukas

Failas: `public/sprites/hammer.webp`

```
a hammer with a wooden handle. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

## Vėliau (kai bus tos užduotys)

Paveikslėliai dar nepadarytoms užduotims (dienos tvarka, matavimas kaladėlėmis, serviravimas) ir pasauliams
(🐱 Gyvūnai, 🦕 Dinozaurai) — prompt'ai atsiras šiame faile, kai bus daroma užduotis. Planas: `09-uzduociu-planas.md`.
