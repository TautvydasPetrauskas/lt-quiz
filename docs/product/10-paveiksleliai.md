# Paveikslėliai — ką sugeneruoti

> **Šis failas sugeneruotas** (`pnpm images:prompts`) iš `src/content/card-images.ts` ir `src/content/sprites.ts`.
> Rankomis netaisyti — taisyti tuos failus ir paleisti skriptą iš naujo.

**Kam:** kad programėlė atrodytų gražiai ir vienodai — vietoj emoji visur vieno stiliaus paveikslėliai.
**Kas generuoja:** founderis per Codex (API raktų nereikia). **Stilius:** `style-v1` (`assets/prompts/style.json`).
**Būsena:** ⬜ reikia sugeneruoti · 🟡 failas yra, dar nepatvirtintas · ✅ patvirtintas.

| Grupė                | Iš viso | Liko sugeneruoti | Kur matosi                                     |
| -------------------- | ------- | ---------------- | ---------------------------------------------- |
| 1. Temų kortelės     | 82      | 1                | temų ekranas — pirmas, ką vaikas mato          |
| 2. Užduočių objektai | 267     | 0                | užduotyse (skaičiavimas, parduotuvė, varlytė…) |
| **Iš viso**          | **349** | **1**            |                                                |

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

### 1. Temų kortelės (82)

| #   |     | Failas                         | Kas                        |
| --- | --- | ------------------------------ | -------------------------- |
| 1   | 🟡  | `card-skaiciai.webp`           | Skaičiai                   |
| 2   | 🟡  | `card-sudetis-atimtis.webp`    | Sudėtis ir atimtis         |
| 3   | 🟡  | `card-formos-desningumai.webp` | Formos ir dėsningumai      |
| 4   | 🟡  | `card-misrus.webp`             | Visko po truputį           |
| 5   | 🟡  | `card-kartojimas.webp`         | Kartojimas                 |
| 6   | 🟡  | `card-piesti.webp`             | Piešti                     |
| 7   | 🟡  | `card-iskyla.webp`             | Iškyla                     |
| 8   | 🟡  | `card-kas-priekyje.webp`       | Kas priekyje?              |
| 9   | 🟡  | `card-uzdek.webp`              | Uždėk vieną ant kito       |
| 10  | 🟡  | `card-kuno-dalys.webp`         | Kūno dalys                 |
| 11  | 🟡  | `card-kas-cia.webp`            | Koks žvėris?               |
| 12  | 🟡  | `card-koks-paukstis.webp`      | Koks paukštis?             |
| 13  | 🟡  | `card-vandens-gyvunai.webp`    | Kas gyvena vandenyje?      |
| 14  | 🟡  | `card-vabzdziai.webp`          | Vabzdžiai ir mažyliai      |
| 15  | 🟡  | `card-kur-gyvena.webp`         | Kur gyvena?                |
| 16  | 🟡  | `card-kaip-ziemoja.webp`       | Kaip žiemoja?              |
| 17  | 🟡  | `card-kieno-vaikas.webp`       | Kieno vaikas?              |
| 18  | 🟡  | `card-koks-medis.webp`         | Koks medis?                |
| 19  | 🟡  | `card-kuo-keliausi.webp`       | Kuo keliausi?              |
| 20  | 🟡  | `card-gyva-negyva.webp`        | Gyva ar negyva?            |
| 21  | 🟡  | `card-metu-laikai.webp`        | Koks metų laikas?          |
| 22  | 🟡  | `card-kopijuok.webp`           | Kopijuok tinklelyje        |
| 23  | 🟡  | `card-jausmai.webp`            | Kaip jaučiasi?             |
| 24  | 🟡  | `card-priesingybes.webp`       | Priešingybės               |
| 25  | 🟡  | `card-skesta.webp`             | Skęsta ar plūduriuoja?     |
| 26  | 🟡  | `card-kur-ismesti.webp`        | Kur išmesti?               |
| 27  | 🟡  | `card-kubas-rutulys.webp`      | Kubas ar rutulys?          |
| 28  | 🟡  | `card-kas-ka-dirba.webp`       | Kas ką dirba?              |
| 29  | 🟡  | `card-diena-naktis.webp`       | Diena ir naktis            |
| 30  | 🟡  | `card-misles.webp`             | Mįslės                     |
| 31  | 🟡  | `card-iskylautojai.webp`       | Ką rinkosi iškylautojai?   |
| 32  | 🟡  | `card-sveika.webp`             | Sveika ar tik kartais?     |
| 33  | 🟡  | `card-klausyk.webp`            | Klausyk ir atsakyk         |
| 34  | 🟡  | `card-robotukas.webp`          | Nuvesk robotuką            |
| 35  | 🟡  | `card-sniego-seniai.webp`      | Sniego seniai              |
| 36  | 🟡  | `card-spalvink.webp`           | Spalvink pagal skaičių     |
| 37  | 🟡  | `card-lobis.webp`              | Meškiuko lobis             |
| 38  | 🟡  | `card-raides.webp`             | Raidės                     |
| 39  | 🟡  | `card-pasaulis.webp`           | Pasaulis                   |
| 40  | 🟡  | `card-rask-raide.webp`         | Rask raidę                 |
| 41  | 🟡  | `card-raidziu-labirintas.webp` | Raidžių labirintas         |
| 42  | 🟡  | `card-pirmoji-raide.webp`      | Kokia raide prasideda?     |
| 43  | 🟡  | `card-trukstama-raide.webp`    | Trūkstama raidė            |
| 44  | 🟡  | `card-skiemenys.webp`          | Skiemenys                  |
| 45  | 🟡  | `card-sudek-zodi.webp`         | Sudėk žodį                 |
| 46  | 🟡  | `card-perskaityk.webp`         | Perskaityk                 |
| 47  | 🟡  | `card-taskas-klaustukas.webp`  | Taškas ar klaustukas?      |
| 48  | 🟡  | `card-iki-simto.webp`          | Sudėtis ir atimtis iki 100 |
| 49  | 🟡  | `card-du-budai.webp`           | Sumokėk dviem būdais       |
| 50  | 🟡  | `card-kur-vardas.webp`         | Kur vardas?                |
| 51  | 🟡  | `card-laikas.webp`             | Laikas                     |
| 52  | 🟡  | `card-zenklai.webp`            | Daugiau, mažiau ar lygu?   |
| 53  | 🟡  | `card-sudeliok-sakini.webp`    | Sudėliok sakinį            |
| 54  | 🟡  | `card-uzdavinys.webp`          | Uždavinys                  |
| 55  | 🟡  | `card-balses.webp`             | Balsės ir priebalsės       |
| 56  | ⬜  | `card-seka.webp`               | Skaičių seka               |
| 57  | 🟡  | `card-simtalente.webp`         | Skaičių lentelė            |
| 58  | 🟡  | `card-trumpi-sakiniai.webp`    | Trumpi sakiniai            |
| 59  | 🟡  | `card-kas-turi-kamuoli.webp`   | Kas turi kamuolį?          |
| 60  | 🟡  | `card-skaityk-paspausk.webp`   | Perskaityk ir paspausk     |
| 61  | 🟡  | `card-kur-padeti.webp`         | Kur padėti?                |
| 62  | 🟡  | `card-simetrija.webp`          | Simetrija                  |
| 63  | 🟡  | `card-delione.webp`            | Dėlionė iš figūrų          |
| 64  | 🟡  | `card-kur-suklydo.webp`        | Kur suklydo?               |
| 65  | 🟡  | `card-kas-po-ko.webp`          | Kas po ko?                 |
| 66  | 🟡  | `card-laikrodis.webp`          | Laikrodis                  |
| 67  | 🟡  | `card-savaites-dienos.webp`    | Savaitės dienos            |
| 68  | 🟡  | `card-kas-dingo.webp`          | Kas dingo?                 |
| 69  | 🟡  | `card-varlyte.webp`            | Varlytė šokinėja           |
| 70  | 🟡  | `card-poros.webp`              | Rask poras                 |
| 71  | 🟡  | `card-parduotuve.webp`         | Parduotuvė                 |
| 72  | 🟡  | `card-ka-nupirksi.webp`        | Ką nupirksi?               |
| 73  | 🟡  | `card-sujunk-taskus.webp`      | Sujunk taškus              |
| 74  | 🟡  | `card-labirintas.webp`         | Skaičių labirintas         |
| 75  | 🟡  | `card-idek-tiek.webp`          | Įdėk tiek, kiek reikia     |
| 76  | 🟡  | `card-kelintas.webp`           | Kelintas eilėje?           |
| 77  | 🟡  | `card-meskiukai.webp`          | Kam kuris tinka?           |
| 78  | 🟡  | `card-seselis.webp`            | Kieno šešėlis?             |
| 79  | 🟡  | `card-uzdaviniai.webp`         | Uždaviniai                 |
| 80  | 🟡  | `card-kiek-bus.webp`           | Kiek bus?                  |
| 81  | 🟡  | `card-kur-tieseje.webp`        | Kur skaičius tiesėje?      |
| 82  | 🟡  | `ill-kuno-dalys.webp`          | Iliustracija: Kūno dalys   |

### 2. Užduočių objektai (267)

| #   |     | Failas               | Kas                   |
| --- | --- | -------------------- | --------------------- |
| 1   | 🟡  | `apple.webp`         | obuolys               |
| 2   | 🟡  | `pear.webp`          | kriaušė               |
| 3   | 🟡  | `banana.webp`        | bananas               |
| 4   | 🟡  | `strawberry.webp`    | braškė                |
| 5   | 🟡  | `cat.webp`           | katinas               |
| 6   | 🟡  | `dog.webp`           | šuo                   |
| 7   | 🟡  | `duck.webp`          | antis                 |
| 8   | 🟡  | `fish.webp`          | žuvytė                |
| 9   | 🟡  | `ladybug.webp`       | boružė                |
| 10  | 🟡  | `ball.webp`          | kamuolys              |
| 11  | 🟡  | `balloon.webp`       | balionas              |
| 12  | 🟡  | `car.webp`           | mašinėlė              |
| 13  | 🟡  | `star.webp`          | žvaigždutė            |
| 14  | 🟡  | `flower.webp`        | gėlytė                |
| 15  | 🟡  | `mushroom.webp`      | grybas                |
| 16  | 🟡  | `leaf.webp`          | lapas                 |
| 17  | 🟡  | `lollipop.webp`      | ledinukas             |
| 18  | 🟡  | `cupcake.webp`       | keksiukas             |
| 19  | 🟡  | `cookie.webp`        | sausainis             |
| 20  | 🟡  | `candy.webp`         | saldainis             |
| 21  | 🟡  | `croissant.webp`     | ragelis               |
| 22  | 🟡  | `teddy.webp`         | meškiukas             |
| 23  | 🟡  | `bed.webp`           | lovytė                |
| 24  | 🟡  | `chair.webp`         | kėdutė                |
| 25  | 🟡  | `bowl.webp`          | dubenėlis             |
| 26  | 🟡  | `frog.webp`          | varlytė               |
| 27  | 🟡  | `alarm.webp`         | žadintuvas            |
| 28  | 🟡  | `kindergarten.webp`  | darželis              |
| 29  | 🟡  | `egg.webp`           | kiaušinis             |
| 30  | 🟡  | `hatchling.webp`     | išsiritęs viščiukas   |
| 31  | 🟡  | `chick.webp`         | viščiukas             |
| 32  | 🟡  | `hen.webp`           | višta                 |
| 33  | 🟡  | `baby.webp`          | kūdikis               |
| 34  | 🟡  | `girl.webp`          | mergaitė              |
| 35  | 🟡  | `mom.webp`           | mama                  |
| 36  | 🟡  | `grandma.webp`       | močiutė               |
| 37  | 🟡  | `spring.webp`        | pavasaris             |
| 38  | 🟡  | `summer.webp`        | vasara                |
| 39  | 🟡  | `autumn.webp`        | ruduo                 |
| 40  | 🟡  | `winter.webp`        | žiema                 |
| 41  | 🟡  | `seed.webp`          | sėkla                 |
| 42  | 🟡  | `sprout.webp`        | daigas                |
| 43  | 🟡  | `sunflower.webp`     | saulėgrąža            |
| 44  | 🟡  | `cloud.webp`         | debesis               |
| 45  | 🟡  | `rain.webp`          | lietus                |
| 46  | 🟡  | `rainbow.webp`       | vaivorykštė           |
| 47  | 🟡  | `pie.webp`           | pyragas               |
| 48  | 🟡  | `wheat.webp`         | varpa                 |
| 49  | 🟡  | `bread.webp`         | duona                 |
| 50  | 🟡  | `sandwich.webp`      | sumuštinis            |
| 51  | 🟡  | `cow.webp`           | karvė                 |
| 52  | 🟡  | `horse.webp`         | arklys                |
| 53  | 🟡  | `pig.webp`           | kiaulė                |
| 54  | 🟡  | `sheep.webp`         | avis                  |
| 55  | 🟡  | `goat.webp`          | ožka                  |
| 56  | 🟡  | `rabbit.webp`        | triušis               |
| 57  | 🟡  | `fox.webp`           | lapė                  |
| 58  | 🟡  | `wolf.webp`          | vilkas                |
| 59  | 🟡  | `hare.webp`          | kiškis                |
| 60  | 🟡  | `hedgehog.webp`      | ežys                  |
| 61  | 🟡  | `squirrel.webp`      | voverė                |
| 62  | 🟡  | `deer.webp`          | stirna                |
| 63  | 🟡  | `boar.webp`          | šernas                |
| 64  | 🟡  | `bear.webp`          | meška                 |
| 65  | 🟡  | `stork.webp`         | gandras               |
| 66  | 🟡  | `tit.webp`           | zylė                  |
| 67  | 🟡  | `calf.webp`          | veršelis              |
| 68  | 🟡  | `foal.webp`          | kumeliukas            |
| 69  | 🟡  | `piglet.webp`        | paršelis              |
| 70  | 🟡  | `lamb.webp`          | ėriukas               |
| 71  | 🟡  | `foxcub.webp`        | lapiukas              |
| 72  | 🟡  | `kid.webp`           | ožiukas               |
| 73  | 🟡  | `maple.webp`         | klevas                |
| 74  | 🟡  | `oak.webp`           | ąžuolas               |
| 75  | 🟡  | `birch.webp`         | beržas                |
| 76  | 🟡  | `spruce.webp`        | eglė                  |
| 77  | 🟡  | `pine.webp`          | pušis                 |
| 78  | 🟡  | `linden.webp`        | liepa                 |
| 79  | 🟡  | `chestnut.webp`      | kaštonas              |
| 80  | 🟡  | `rowan.webp`         | šermukšnis            |
| 81  | 🟡  | `appletree.webp`     | obelis                |
| 82  | 🟡  | `oakleaf.webp`       | ąžuolo lapas          |
| 83  | 🟡  | `mapleleaf.webp`     | klevo lapas           |
| 84  | 🟡  | `acorn.webp`         | gilė                  |
| 85  | 🟡  | `cone.webp`          | eglės kankorėžis      |
| 86  | 🟡  | `conker.webp`        | kaštonas              |
| 87  | 🟡  | `mapleseed.webp`     | klevo sparnavaisis    |
| 88  | 🟡  | `badger.webp`        | barsukas              |
| 89  | 🟡  | `marten.webp`        | kiaunė                |
| 90  | 🟡  | `otter.webp`         | ūdra                  |
| 91  | 🟡  | `beaver.webp`        | bebras                |
| 92  | 🟡  | `elk.webp`           | briedis               |
| 93  | 🟡  | `lynx.webp`          | lūšis                 |
| 94  | 🟡  | `bat.webp`           | šikšnosparnis         |
| 95  | 🟡  | `mouse.webp`         | pelė                  |
| 96  | 🟡  | `mole.webp`          | kurmis                |
| 97  | 🟡  | `cuckoo.webp`        | gegutė                |
| 98  | 🟡  | `woodpecker.webp`    | genys                 |
| 99  | 🟡  | `owl.webp`           | pelėda                |
| 100 | 🟡  | `swallow.webp`       | kregždė               |
| 101 | 🟡  | `starling.webp`      | varnėnas              |
| 102 | 🟡  | `sparrow.webp`       | žvirblis              |
| 103 | 🟡  | `crow.webp`          | varna                 |
| 104 | 🟡  | `swan.webp`          | gulbė                 |
| 105 | 🟡  | `goose.webp`         | žąsis                 |
| 106 | 🟡  | `rooster.webp`       | gaidys                |
| 107 | 🟡  | `bee.webp`           | bitė                  |
| 108 | 🟡  | `wasp.webp`          | vapsva                |
| 109 | 🟡  | `bumblebee.webp`     | kamanė                |
| 110 | 🟡  | `butterfly.webp`     | drugelis              |
| 111 | 🟡  | `dragonfly.webp`     | laumžirgis            |
| 112 | 🟡  | `ant.webp`           | skruzdėlė             |
| 113 | 🟡  | `grasshopper.webp`   | žiogas                |
| 114 | 🟡  | `caterpillar.webp`   | vikšras               |
| 115 | 🟡  | `lizard.webp`        | driežas               |
| 116 | 🟡  | `grasssnake.webp`    | žaltys                |
| 117 | 🟡  | `adder.webp`         | angis                 |
| 118 | 🟡  | `tadpole.webp`       | buožgalvis            |
| 119 | 🟡  | `pike.webp`          | lydeka                |
| 120 | 🟡  | `perch.webp`         | ešerys                |
| 121 | 🟡  | `elephant.webp`      | dramblys              |
| 122 | 🟡  | `giraffe.webp`       | žirafa                |
| 123 | 🟡  | `lion.webp`          | liūtas                |
| 124 | 🟡  | `monkey.webp`        | beždžionė             |
| 125 | 🟡  | `penguin.webp`       | pingvinas             |
| 126 | 🟡  | `kangaroo.webp`      | kengūra               |
| 127 | 🟡  | `zebra.webp`         | zebras                |
| 128 | 🟡  | `polarbear.webp`     | baltasis lokys        |
| 129 | 🟡  | `camel.webp`         | kupranugaris          |
| 130 | 🟡  | `seal.webp`          | ruonis                |
| 131 | 🟡  | `crocodile.webp`     | krokodilas            |
| 132 | 🟡  | `tiger.webp`         | tigras                |
| 133 | 🟡  | `pigeon.webp`        | balandis              |
| 134 | 🟡  | `magpie.webp`        | šarka                 |
| 135 | 🟡  | `bullfinch.webp`     | sniegena              |
| 136 | 🟡  | `chaffinch.webp`     | kikilis               |
| 137 | 🟡  | `lark.webp`          | vyturys               |
| 138 | 🟡  | `heron.webp`         | garnys                |
| 139 | 🟡  | `crane.webp`         | gervė                 |
| 140 | 🟡  | `eagle.webp`         | erelis                |
| 141 | 🟡  | `ostrich.webp`       | strutis               |
| 142 | 🟡  | `parrot.webp`        | papūga                |
| 143 | 🟡  | `flamingo.webp`      | flamingas             |
| 144 | 🟡  | `peacock.webp`       | povas                 |
| 145 | 🟡  | `pelican.webp`       | pelikanas             |
| 146 | 🟡  | `crab.webp`          | krabas                |
| 147 | 🟡  | `carp.webp`          | karpis                |
| 148 | 🟡  | `catfish.webp`       | šamas                 |
| 149 | 🟡  | `crayfish.webp`      | vėžys                 |
| 150 | 🟡  | `whale.webp`         | banginis              |
| 151 | 🟡  | `dolphin.webp`       | delfinas              |
| 152 | 🟡  | `shark.webp`         | ryklys                |
| 153 | 🟡  | `octopus.webp`       | aštuonkojis           |
| 154 | 🟡  | `jellyfish.webp`     | medūza                |
| 155 | 🟡  | `starfish.webp`      | jūrų žvaigždė         |
| 156 | 🟡  | `seahorse.webp`      | jūrų arkliukas        |
| 157 | 🟡  | `turtle.webp`        | vėžlys                |
| 158 | 🟡  | `snail.webp`         | sraigė                |
| 159 | 🟡  | `spider.webp`        | voras                 |
| 160 | 🟡  | `worm.webp`          | sliekas               |
| 161 | 🟡  | `mosquito.webp`      | uodas                 |
| 162 | 🟡  | `fly.webp`           | musė                  |
| 163 | 🟡  | `stagbeetle.webp`    | elniavabalis          |
| 164 | 🟡  | `potatobeetle.webp`  | Kolorado vabalas      |
| 165 | 🟡  | `tick.webp`          | erkė                  |
| 166 | 🟡  | `hippo.webp`         | begemotas             |
| 167 | 🟡  | `rhino.webp`         | raganosis             |
| 168 | 🟡  | `panda.webp`         | panda                 |
| 169 | 🟡  | `koala.webp`         | koala                 |
| 170 | 🟡  | `puppy.webp`         | šuniukas              |
| 171 | 🟡  | `kitten.webp`        | kačiukas              |
| 172 | 🟡  | `wolfcub.webp`       | vilkiukas             |
| 173 | 🟡  | `bearcub.webp`       | meškiukas             |
| 174 | 🟡  | `leveret.webp`       | kiškiukas             |
| 175 | 🟡  | `fawn.webp`          | stirniukas            |
| 176 | 🟡  | `boarlet.webp`       | šerniukas             |
| 177 | 🟡  | `duckling.webp`      | ančiukas              |
| 178 | 🟡  | `gosling.webp`       | žąsiukas              |
| 179 | 🟡  | `pinecone.webp`      | pušies kankorėžis     |
| 180 | 🟡  | `rowanberry.webp`    | šermukšnio uoga       |
| 181 | 🟡  | `catkin.webp`        | beržo kačiukas        |
| 182 | 🟡  | `lindenflower.webp`  | liepos žiedas         |
| 183 | 🟡  | `hazel.webp`         | lazdynas              |
| 184 | 🟡  | `lilac.webp`         | alyva                 |
| 185 | 🟡  | `birdcherry.webp`    | ieva                  |
| 186 | 🟡  | `dandelion.webp`     | kiaulpienė            |
| 187 | 🟡  | `clover.webp`        | dobilas               |
| 188 | 🟡  | `hepatica.webp`      | žibuoklė              |
| 189 | 🟡  | `tulip.webp`         | tulpė                 |
| 190 | 🟡  | `hazelnut.webp`      | riešutas              |
| 191 | 🟡  | `barn.webp`          | tvartas               |
| 192 | 🟡  | `forest.webp`        | miškas                |
| 193 | 🟡  | `pond.webp`          | tvenkinys             |
| 194 | 🟡  | `globe.webp`         | gaublys               |
| 195 | 🟡  | `iceberg.webp`       | ledkalnis             |
| 196 | 🟡  | `desert.webp`        | dykuma                |
| 197 | 🟡  | `den.webp`           | urvas                 |
| 198 | 🟡  | `feeder.webp`        | lesykla               |
| 199 | 🟡  | `flock.webp`         | paukščių pulkas       |
| 200 | 🟡  | `airplane.webp`      | lėktuvas              |
| 201 | 🟡  | `helicopter.webp`    | sraigtasparnis        |
| 202 | 🟡  | `hotairballoon.webp` | oro balionas          |
| 203 | 🟡  | `automobile.webp`    | automobilis           |
| 204 | 🟡  | `bus.webp`           | autobusas             |
| 205 | 🟡  | `bicycle.webp`       | dviratis              |
| 206 | 🟡  | `train.webp`         | traukinys             |
| 207 | 🟡  | `motorcycle.webp`    | motociklas            |
| 208 | 🟡  | `tractor.webp`       | traktorius            |
| 209 | 🟡  | `ship.webp`          | laivas                |
| 210 | 🟡  | `boat.webp`          | valtis                |
| 211 | 🟡  | `sailboat.webp`      | burlaivis             |
| 212 | 🟡  | `road.webp`          | kelias                |
| 213 | 🟡  | `sea.webp`           | jūra                  |
| 214 | 🟡  | `stone.webp`         | akmuo                 |
| 215 | 🟡  | `snowflake.webp`     | snaigė                |
| 216 | 🟡  | `hammer.webp`        | plaktukas             |
| 217 | 🟡  | `key.webp`           | raktas                |
| 218 | 🟡  | `coin.webp`          | moneta                |
| 219 | 🟡  | `spoon.webp`         | šaukštas              |
| 220 | 🟡  | `anchor.webp`        | inkaras               |
| 221 | 🟡  | `feather.webp`       | plunksna              |
| 222 | 🟡  | `stick.webp`         | pagaliukas            |
| 223 | 🟡  | `nail.webp`          | vinis                 |
| 224 | 🟡  | `paperclip.webp`     | sąvaržėlė             |
| 225 | 🟡  | `magnet.webp`        | magnetas              |
| 226 | 🟡  | `newspaper.webp`     | laikraštis            |
| 227 | 🟡  | `cardboard.webp`     | kartoninė dėžė        |
| 228 | 🟡  | `notebook.webp`      | sąsiuvinis            |
| 229 | 🟡  | `plasticbottle.webp` | plastikinis butelis   |
| 230 | 🟡  | `yogurt.webp`        | jogurto indelis       |
| 231 | 🟡  | `plasticbag.webp`    | plastikinis maišelis  |
| 232 | 🟡  | `glassbottle.webp`   | stiklinis butelis     |
| 233 | 🟡  | `jar.webp`           | stiklainis            |
| 234 | 🟡  | `bananapeel.webp`    | banano žievė          |
| 235 | 🟡  | `applecore.webp`     | obuolio graužtukas    |
| 236 | 🟡  | `eggshell.webp`      | kiaušinio lukštas     |
| 237 | 🟡  | `dice.webp`          | kauliukas             |
| 238 | 🟡  | `toyblock.webp`      | kaladėlė              |
| 239 | 🟡  | `giftbox.webp`       | dovanų dėžutė         |
| 240 | 🟡  | `orange.webp`        | apelsinas             |
| 241 | 🟡  | `icecube.webp`       | ledo kubelis          |
| 242 | 🟡  | `snowball.webp`      | sniego gniūžtė        |
| 243 | 🟡  | `firefighter.webp`   | gaisrininkas          |
| 244 | 🟡  | `doctor.webp`        | gydytoja              |
| 245 | 🟡  | `chef.webp`          | virėjas               |
| 246 | 🟡  | `builder.webp`       | statybininkas         |
| 247 | 🟡  | `gardener.webp`      | sodininkė             |
| 248 | 🟡  | `police.webp`        | policininkas          |
| 249 | 🟡  | `extinguisher.webp`  | gesintuvas            |
| 250 | 🟡  | `firetruck.webp`     | gaisrinė mašina       |
| 251 | 🟡  | `stethoscope.webp`   | stetoskopas           |
| 252 | 🟡  | `thermometer.webp`   | termometras           |
| 253 | 🟡  | `pot.webp`           | puodas                |
| 254 | 🟡  | `fryingpan.webp`     | keptuvė               |
| 255 | 🟡  | `brick.webp`         | plyta                 |
| 256 | 🟡  | `wateringcan.webp`   | laistytuvas           |
| 257 | 🟡  | `shovel.webp`        | kastuvas              |
| 258 | 🟡  | `policecar.webp`     | policijos automobilis |
| 259 | 🟡  | `whistle.webp`       | švilpukas             |
| 260 | 🟡  | `carrot.webp`        | morka                 |
| 261 | 🟡  | `cucumber.webp`      | agurkas               |
| 262 | 🟡  | `donut.webp`         | spurga                |
| 263 | 🟡  | `chocolate.webp`     | šokoladas             |
| 264 | 🟡  | `lemonade.webp`      | limonadas             |
| 265 | 🟡  | `tap.webp`           | čiaupas               |
| 266 | 🟡  | `soap.webp`          | muilas                |
| 267 | 🟡  | `towel.webp`         | rankšluostis          |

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

### 11. 🟡 `card-kas-cia` — Koks žvėris?

Failas: `public/sprites/card-kas-cia.webp`

```
a cute hedgehog, an owl and a fox peeking out from behind a tree in a forest. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 12. 🟡 `card-koks-paukstis` — Koks paukštis?

Failas: `public/sprites/card-koks-paukstis.webp`

```
three different birds sitting on one branch: a red-breasted bullfinch, a yellow-black tit and a black-white magpie. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 13. 🟡 `card-vandens-gyvunai` — Kas gyvena vandenyje?

Failas: `public/sprites/card-vandens-gyvunai.webp`

```
under water: a friendly fish, an orange octopus and a red crab on the sandy bottom with seaweed. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 14. 🟡 `card-vabzdziai` — Vabzdžiai ir mažyliai

Failas: `public/sprites/card-vabzdziai.webp`

```
a ladybug, a bee and a butterfly around a big daisy flower, a snail on a leaf below. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 15. 🟡 `card-kur-gyvena` — Kur gyvena?

Failas: `public/sprites/card-kur-gyvena.webp`

```
a red farm barn on the left and a green forest on the right with a small pond between them. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 16. 🟡 `card-kaip-ziemoja` — Kaip žiemoja?

Failas: `public/sprites/card-kaip-ziemoja.webp`

```
a sleeping bear in a snowy den and a little bird at a bird feeder in the snow, storks flying away in the sky. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 17. 🟡 `card-kieno-vaikas` — Kieno vaikas?

Failas: `public/sprites/card-kieno-vaikas.webp`

```
a cow with a small calf standing next to each other on green grass. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 18. 🟡 `card-koks-medis` — Koks medis?

Failas: `public/sprites/card-koks-medis.webp`

```
three different trees side by side: a spruce, a white birch and an apple tree with red apples. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 19. 🟡 `card-kuo-keliausi` — Kuo keliausi?

Failas: `public/sprites/card-kuo-keliausi.webp`

```
a red airplane in the sky, a yellow bus on a road and a white sailboat on blue water. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 20. 🟡 `card-gyva-negyva` — Gyva ar negyva?

Failas: `public/sprites/card-gyva-negyva.webp`

```
a small green sprout growing next to a grey stone and a red toy ball. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 21. 🟡 `card-metu-laikai` — Koks metų laikas?

Failas: `public/sprites/card-metu-laikai.webp`

```
one tree shown in four parts: spring blossoms, green summer leaves, orange autumn leaves and snowy winter branches. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 22. 🟡 `card-kopijuok` — Kopijuok tinklelyje

Failas: `public/sprites/card-kopijuok.webp`

```
two small square grids side by side, the left one with a few colored squares and the right one being colored the same way with a crayon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 23. 🟡 `card-jausmai` — Kaip jaučiasi?

Failas: `public/sprites/card-jausmai.webp`

```
four small round cartoon faces in a two by two grid: a happy smiling one, a sad one with a tear, an angry one with frowning brows and a surprised one with an open round mouth. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 24. 🟡 `card-priesingybes` — Priešingybės

Failas: `public/sprites/card-priesingybes.webp`

```
a big friendly elephant standing next to a tiny cute mouse, both smiling, showing big versus small. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 25. 🟡 `card-skesta` — Skęsta ar plūduriuoja?

Failas: `public/sprites/card-skesta.webp`

```
a clear glass bowl of water with a small toy boat and a leaf floating on top and a grey stone lying on the bottom. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 26. 🟡 `card-kur-ismesti` — Kur išmesti?

Failas: `public/sprites/card-kur-ismesti.webp`

```
four small colorful recycling bins in a row, blue, yellow, green and brown, with a newspaper, a plastic bottle and a glass jar next to them. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 27. 🟡 `card-kubas-rutulys` — Kubas ar rutulys?

Failas: `public/sprites/card-kubas-rutulys.webp`

```
a colorful toy cube block and a shiny round ball side by side, simple and bold. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 28. 🟡 `card-kas-ka-dirba` — Kas ką dirba?

Failas: `public/sprites/card-kas-ka-dirba.webp`

```
a friendly firefighter, a woman doctor and a chef standing side by side and smiling, simple and bold. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 29. 🟡 `card-diena-naktis` — Diena ir naktis

Failas: `public/sprites/card-diena-naktis.webp`

```
a round picture split in half: left half a sunny blue day sky with a smiling sun, right half a dark night sky with a crescent moon and stars. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 30. 🟡 `card-misles` — Mįslės

Failas: `public/sprites/card-misles.webp`

```
a curious child with a finger on the chin thinking, a big question mark cloud above with a hidden animal silhouette. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 31. 🟡 `card-iskylautojai` — Ką rinkosi iškylautojai?

Failas: `public/sprites/card-iskylautojai.webp`

```
a simple picture chart: three columns of stacked fruit, apples, pears and bananas, of different heights standing on one line. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 32. 🟡 `card-sveika` — Sveika ar tik kartais?

Failas: `public/sprites/card-sveika.webp`

```
a basket of fresh apples, carrots and bananas next to a small cupcake, and a bar of soap with bubbles. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 33. 🟡 `card-klausyk` — Klausyk ir atsakyk

Failas: `public/sprites/card-klausyk.webp`

```
a happy hare with big ears listening carefully, holding an apple, with small sound waves near its ear. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 34. 🟡 `card-robotukas` — Nuvesk robotuką

Failas: `public/sprites/card-robotukas.webp`

```
a cute small friendly toy robot standing on a square board grid, with a golden star a few squares away and a row of chunky arrow cards below. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 35. 🟡 `card-sniego-seniai` — Sniego seniai

Failas: `public/sprites/card-sniego-seniai.webp`

```
three small cute snowmen standing in a row in the snow. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 36. 🟡 `card-spalvink` — Spalvink pagal skaičių

Failas: `public/sprites/card-spalvink.webp`

```
a coloring page of a simple apple half colored in red with a red crayon lying next to it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 37. 🟡 `card-lobis` — Meškiuko lobis

Failas: `public/sprites/card-lobis.webp`

```
a cute teddy bear holding a magnifying glass next to a small open wooden treasure chest with a golden star inside. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 38. 🟡 `card-raides` — Raidės

Failas: `public/sprites/card-raides.webp`

```
a stack of colorful wooden toy blocks next to an open picture book. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 39. 🟡 `card-pasaulis` — Pasaulis

Failas: `public/sprites/card-pasaulis.webp`

```
a cheerful globe of the Earth with a small fox, a tree and a Lithuanian flag around it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 40. 🟡 `card-rask-raide` — Rask raidę

Failas: `public/sprites/card-rask-raide.webp`

```
a magnifying glass over colorful wooden toy blocks. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 41. 🟡 `card-raidziu-labirintas` — Raidžių labirintas

Failas: `public/sprites/card-raidziu-labirintas.webp`

```
a cute ant walking along a path of colorful wooden toy blocks toward a picnic basket. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 42. 🟡 `card-pirmoji-raide` — Kokia raide prasideda?

Failas: `public/sprites/card-pirmoji-raide.webp`

```
a cute cat sitting next to colorful wooden toy blocks. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 43. 🟡 `card-trukstama-raide` — Trūkstama raidė

Failas: `public/sprites/card-trukstama-raide.webp`

```
a row of blank colorful wooden toy blocks with one block missing in the middle, a cute cat holding the missing block. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 44. 🟡 `card-skiemenys` — Skiemenys

Failas: `public/sprites/card-skiemenys.webp`

```
two colorful wooden toy blocks side by side, joined like train cars. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 45. 🟡 `card-sudek-zodi` — Sudėk žodį

Failas: `public/sprites/card-sudek-zodi.webp`

```
two colorful puzzle pieces joining together next to a cute cat. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 46. 🟡 `card-perskaityk` — Perskaityk

Failas: `public/sprites/card-perskaityk.webp`

```
an open colorful picture book with a cute cat on the page. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 47. 🟡 `card-taskas-klaustukas` — Taškas ar klaustukas?

Failas: `public/sprites/card-taskas-klaustukas.webp`

```
a cute puppy looking curiously at a big friendly question-mark-shaped balloon and a small round dot balloon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 48. 🟡 `card-iki-simto` — Sudėtis ir atimtis iki 100

Failas: `public/sprites/card-iki-simto.webp`

```
a cute smiling owl holding a small chalk slate board next to a stack of colorful wooden counting blocks. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 49. 🟡 `card-du-budai` — Sumokėk dviem būdais

Failas: `public/sprites/card-du-budai.webp`

```
a small red toy car with two neat piles of play money next to it: one big blank green banknote, and two small blank coins with a blank blue banknote. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 50. 🟡 `card-kur-vardas` — Kur vardas?

Failas: `public/sprites/card-kur-vardas.webp`

```
a cute puppy wearing a round blank name tag on its collar, sitting next to a small blank notebook. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 51. 🟡 `card-laikas` — Laikas

Failas: `public/sprites/card-laikas.webp`

```
a round red alarm clock with two bells standing next to a small blank digital clock, a tiny sun and moon above them. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 52. 🟡 `card-zenklai` — Daugiau, mažiau ar lygu?

Failas: `public/sprites/card-zenklai.webp`

```
a cute crocodile with its mouth wide open facing a big pile of red apples, next to a small pile of two apples. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 53. 🟡 `card-sudeliok-sakini` — Sudėliok sakinį

Failas: `public/sprites/card-sudeliok-sakini.webp`

```
a cute little bear stacking a row of colorful blank wooden blocks in a line, like a train of blocks. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 54. 🟡 `card-uzdavinys` — Uždavinys

Failas: `public/sprites/card-uzdavinys.webp`

```
a wicker basket full of red apples with a few apples next to it on the ground. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 55. 🟡 `card-balses` — Balsės ir priebalsės

Failas: `public/sprites/card-balses.webp`

```
a cute little bird singing happily with its beak open, sitting next to one red round box and one blue round box. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 56. ⬜ `card-seka` — Skaičių seka

Failas: `public/sprites/card-seka.webp`

```
a cute frog jumping along a row of round lily pads in a pond, each next pad a little further away. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 57. 🟡 `card-simtalente` — Skaičių lentelė

Failas: `public/sprites/card-simtalente.webp`

```
a small colorful square grid board of ten by ten blank tiles with one tile lifted up by a cute smiling owl. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 58. 🟡 `card-trumpi-sakiniai` — Trumpi sakiniai

Failas: `public/sprites/card-trumpi-sakiniai.webp`

```
a cute cat sleeping on top of a small wooden bed with a blue blanket. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 59. 🟡 `card-kas-turi-kamuoli` — Kas turi kamuolį?

Failas: `public/sprites/card-kas-turi-kamuoli.webp`

```
a cute cat handing a red ball to a happy puppy. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 60. 🟡 `card-skaityk-paspausk` — Perskaityk ir paspausk

Failas: `public/sprites/card-skaityk-paspausk.webp`

```
a small wooden sign with blank letters next to two cute red mushrooms. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 61. 🟡 `card-kur-padeti` — Kur padėti?

Failas: `public/sprites/card-kur-padeti.webp`

```
a small wooden chair with a red ball on the seat and a teddy bear under it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 62. 🟡 `card-simetrija` — Simetrija

Failas: `public/sprites/card-simetrija.webp`

```
a cute butterfly with perfectly matching left and right wings next to two small towers of colorful toy cubes. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 63. 🟡 `card-delione` — Dėlionė iš figūrų

Failas: `public/sprites/card-delione.webp`

```
a simple toy house built from flat colorful wooden shapes: a red triangle roof on a blue square, a green triangle lying next to it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 64. 🟡 `card-kur-suklydo` — Kur suklydo?

Failas: `public/sprites/card-kur-suklydo.webp`

```
a row of colorful toy blocks with a magnifying glass over one odd block. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 65. 🟡 `card-kas-po-ko` — Kas po ko?

Failas: `public/sprites/card-kas-po-ko.webp`

```
three little picture cards in a row: an egg, a hatching chick, a fluffy chick. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 66. 🟡 `card-laikrodis` — Laikrodis

Failas: `public/sprites/card-laikrodis.webp`

```
a cheerful round red alarm clock with two bells on top. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 67. 🟡 `card-savaites-dienos` — Savaitės dienos

Failas: `public/sprites/card-savaites-dienos.webp`

```
a cute toy train with seven small wagons in rainbow colors (red, orange, yellow, green, light blue, blue, purple), no numbers or letters. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 68. 🟡 `card-kas-dingo` — Kas dingo?

Failas: `public/sprites/card-kas-dingo.webp`

```
a cute cat lifting the corner of a blue blanket, peeking at a ball, an apple and a teddy bear underneath. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 69. 🟡 `card-varlyte` — Varlytė šokinėja

Failas: `public/sprites/card-varlyte.webp`

```
a cute green frog jumping in an arc over round stepping stones. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 70. 🟡 `card-poros` — Rask poras

Failas: `public/sprites/card-poros.webp`

```
two playing cards with dots leaning on each other like friends. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 71. 🟡 `card-parduotuve` — Parduotuvė

Failas: `public/sprites/card-parduotuve.webp`

```
a small friendly market stall with a striped awning, sweets and a few coins on the counter. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 72. 🟡 `card-ka-nupirksi` — Ką nupirksi?

Failas: `public/sprites/card-ka-nupirksi.webp`

```
an open red coin purse with a few copper coins and a lollipop next to it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 73. 🟡 `card-sujunk-taskus` — Sujunk taškus

Failas: `public/sprites/card-sujunk-taskus.webp`

```
a pencil drawing a star by connecting dots, no numbers. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 74. 🟡 `card-labirintas` — Skaičių labirintas

Failas: `public/sprites/card-labirintas.webp`

```
a cute ant walking through a simple maze toward a picnic basket. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 75. 🟡 `card-idek-tiek` — Įdėk tiek, kiek reikia

Failas: `public/sprites/card-idek-tiek.webp`

```
a small cute house with apples visible in its open windows. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 76. 🟡 `card-kelintas` — Kelintas eilėje?

Failas: `public/sprites/card-kelintas.webp`

```
a cute toy steam train with three colorful wagons, an animal in each wagon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 77. 🟡 `card-meskiukai` — Kam kuris tinka?

Failas: `public/sprites/card-meskiukai.webp`

```
three teddy bears of clearly different sizes standing in a row: small, medium and big. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 78. 🟡 `card-seselis` — Kieno šešėlis?

Failas: `public/sprites/card-seselis.webp`

```
a cute cat sitting next to its black silhouette shadow. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 79. 🟡 `card-uzdaviniai` — Uždaviniai

Failas: `public/sprites/card-uzdaviniai.webp`

```
a red toy car and a wrapped gift box. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 80. 🟡 `card-kiek-bus` — Kiek bus?

Failas: `public/sprites/card-kiek-bus.webp`

```
a hand putting one more apple into a small basket of apples. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 81. 🟡 `card-kur-tieseje` — Kur skaičius tiesėje?

Failas: `public/sprites/card-kur-tieseje.webp`

```
a cute green frog sitting on a simple ruler-like line with evenly spaced marks, no numbers. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 82. 🟡 `ill-kuno-dalys` — Iliustracija: Kūno dalys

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

### 88. 🟡 `badger` — barsukas

Failas: `public/sprites/badger.webp`

```
a European badger with a black-and-white striped face, walking, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 89. 🟡 `marten` — kiaunė

Failas: `public/sprites/marten.webp`

```
a pine marten climbing up a tree trunk: dark brown fur, big bright yellow-orange throat patch, very fluffy bushy tail, big round ears — must not look like an otter. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 90. 🟡 `otter` — ūdra

Failas: `public/sprites/otter.webp`

```
a Eurasian otter: long sleek brown body, long thick pointed tail, small ears, standing by water, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 91. 🟡 `beaver` — bebras

Failas: `public/sprites/beaver.webp`

```
a beaver: chunky brown body, big orange front teeth, flat wide scaly paddle tail, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 92. 🟡 `elk` — briedis

Failas: `public/sprites/elk.webp`

```
a big dark brown moose (elk) with wide flat palmate antlers, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 93. 🟡 `lynx` — lūšis

Failas: `public/sprites/lynx.webp`

```
a Eurasian lynx: spotted beige fur, black ear tufts, short black-tipped tail, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 94. 🟡 `bat` — šikšnosparnis

Failas: `public/sprites/bat.webp`

```
a small brown bat with open wings, front view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 95. 🟡 `mouse` — pelė

Failas: `public/sprites/mouse.webp`

```
a small grey field mouse sitting, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 96. 🟡 `mole` — kurmis

Failas: `public/sprites/mole.webp`

```
a black velvety mole with big pink digging front paws, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 97. 🟡 `cuckoo` — gegutė

Failas: `public/sprites/cuckoo.webp`

```
a common cuckoo bird: grey back, striped white belly, long tail, perched. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 98. 🟡 `woodpecker` — genys

Failas: `public/sprites/woodpecker.webp`

```
a great spotted woodpecker: black-and-white with a red patch, clinging to a tree trunk. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 99. 🟡 `owl` — pelėda

Failas: `public/sprites/owl.webp`

```
a brown tawny owl with big round dark eyes, perched, front view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 100. 🟡 `swallow` — kregždė

Failas: `public/sprites/swallow.webp`

```
a barn swallow in flight: dark blue back, red throat, long forked tail. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 101. 🟡 `starling` — varnėnas

Failas: `public/sprites/starling.webp`

```
a common starling: small glossy black bird with tiny white speckles and a yellow beak, perched. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 102. 🟡 `sparrow` — žvirblis

Failas: `public/sprites/sparrow.webp`

```
a small brown house sparrow, perched. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 103. 🟡 `crow` — varna

Failas: `public/sprites/crow.webp`

```
a hooded crow: big bird with grey body and black head and wings, standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 104. 🟡 `swan` — gulbė

Failas: `public/sprites/swan.webp`

```
a white mute swan with an orange beak swimming, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 105. 🟡 `goose` — žąsis

Failas: `public/sprites/goose.webp`

```
a white domestic goose standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 106. 🟡 `rooster` — gaidys

Failas: `public/sprites/rooster.webp`

```
a colourful rooster with a red comb standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 107. 🟡 `bee` — bitė

Failas: `public/sprites/bee.webp`

```
a honey bee: small, fuzzy golden-brown with brown stripes, clear wings, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 108. 🟡 `wasp` — vapsva

Failas: `public/sprites/wasp.webp`

```
a wasp: smooth shiny bright yellow and black stripes, thin waist, no fuzz, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 109. 🟡 `bumblebee` — kamanė

Failas: `public/sprites/bumblebee.webp`

```
a bumblebee: big round very fuzzy body, black with yellow bands and a white tail, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 110. 🟡 `butterfly` — drugelis

Failas: `public/sprites/butterfly.webp`

```
a peacock butterfly with red wings and blue eye spots, wings open, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 111. 🟡 `dragonfly` — laumžirgis

Failas: `public/sprites/dragonfly.webp`

```
a blue dragonfly with long thin body and four clear wings, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 112. 🟡 `ant` — skruzdėlė

Failas: `public/sprites/ant.webp`

```
a red-brown ant, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 113. 🟡 `grasshopper` — žiogas

Failas: `public/sprites/grasshopper.webp`

```
a green grasshopper with long jumping hind legs, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 114. 🟡 `caterpillar` — vikšras

Failas: `public/sprites/caterpillar.webp`

```
a green caterpillar on a leaf, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 115. 🟡 `lizard` — driežas

Failas: `public/sprites/lizard.webp`

```
a small brown-green sand lizard, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 116. 🟡 `grasssnake` — žaltys

Failas: `public/sprites/grasssnake.webp`

```
a grass snake: dark grey-green snake with two bright yellow patches behind the head, coiled. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 117. 🟡 `adder` — angis

Failas: `public/sprites/adder.webp`

```
a common adder (viper): grey-brown snake with a black zigzag stripe along its back, coiled. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 118. 🟡 `tadpole` — buožgalvis

Failas: `public/sprites/tadpole.webp`

```
a dark tadpole with a round head and a long tail, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 119. 🟡 `pike` — lydeka

Failas: `public/sprites/pike.webp`

```
a northern pike fish: long green body with light spots and a long flat snout, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 120. 🟡 `perch` — ešerys

Failas: `public/sprites/perch.webp`

```
a European perch fish: green-gold with dark vertical stripes and red-orange fins, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 121. 🟡 `elephant` — dramblys

Failas: `public/sprites/elephant.webp`

```
a grey elephant with a long trunk, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 122. 🟡 `giraffe` — žirafa

Failas: `public/sprites/giraffe.webp`

```
a giraffe with a long neck and brown patches, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 123. 🟡 `lion` — liūtas

Failas: `public/sprites/lion.webp`

```
a lion with a big golden mane, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 124. 🟡 `monkey` — beždžionė

Failas: `public/sprites/monkey.webp`

```
a brown monkey sitting, front view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 125. 🟡 `penguin` — pingvinas

Failas: `public/sprites/penguin.webp`

```
a black-and-white penguin standing, front view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 126. 🟡 `kangaroo` — kengūra

Failas: `public/sprites/kangaroo.webp`

```
a kangaroo standing on its hind legs, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 127. 🟡 `zebra` — zebras

Failas: `public/sprites/zebra.webp`

```
a zebra with black-and-white stripes, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 128. 🟡 `polarbear` — baltasis lokys

Failas: `public/sprites/polarbear.webp`

```
a white polar bear walking, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 129. 🟡 `camel` — kupranugaris

Failas: `public/sprites/camel.webp`

```
a camel with two humps, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 130. 🟡 `seal` — ruonis

Failas: `public/sprites/seal.webp`

```
a grey seal lying on a rock, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 131. 🟡 `crocodile` — krokodilas

Failas: `public/sprites/crocodile.webp`

```
a green crocodile, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 132. 🟡 `tiger` — tigras

Failas: `public/sprites/tiger.webp`

```
an orange tiger with black stripes walking, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 133. 🟡 `pigeon` — balandis

Failas: `public/sprites/pigeon.webp`

```
a grey city pigeon with a shiny green-purple neck, standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 134. 🟡 `magpie` — šarka

Failas: `public/sprites/magpie.webp`

```
a magpie: black and white bird with a very long black tail, standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 135. 🟡 `bullfinch` — sniegena

Failas: `public/sprites/bullfinch.webp`

```
a bullfinch: round bird with bright red-pink belly, black cap and grey back, sitting on a twig. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 136. 🟡 `chaffinch` — kikilis

Failas: `public/sprites/chaffinch.webp`

```
a chaffinch: small bird with rusty-pink chest, blue-grey head and white wing stripes, sitting on a twig. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 137. 🟡 `lark` — vyturys

Failas: `public/sprites/lark.webp`

```
a skylark: small streaky brown field bird with a little crest on its head, standing on the ground. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 138. 🟡 `heron` — garnys

Failas: `public/sprites/heron.webp`

```
a grey heron: tall grey bird with long neck, long yellow beak and a black stripe on its head, standing in shallow water. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 139. 🟡 `crane` — gervė

Failas: `public/sprites/crane.webp`

```
a common crane: tall grey bird with black and white neck and a small red patch on its head, standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 140. 🟡 `eagle` — erelis

Failas: `public/sprites/eagle.webp`

```
a brown eagle with a hooked yellow beak and big yellow claws, sitting on a rock. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 141. 🟡 `ostrich` — strutis

Failas: `public/sprites/ostrich.webp`

```
an ostrich: very big bird with black feathers, long bare pink neck and long legs, standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 142. 🟡 `parrot` — papūga

Failas: `public/sprites/parrot.webp`

```
a bright red, yellow and blue macaw parrot sitting on a branch. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 143. 🟡 `flamingo` — flamingas

Failas: `public/sprites/flamingo.webp`

```
a pink flamingo standing on one leg. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 144. 🟡 `peacock` — povas

Failas: `public/sprites/peacock.webp`

```
a blue peacock with its big green tail fan open. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 145. 🟡 `pelican` — pelikanas

Failas: `public/sprites/pelican.webp`

```
a white pelican with a big orange beak pouch, standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 146. 🟡 `crab` — krabas

Failas: `public/sprites/crab.webp`

```
a red crab with two big claws, front view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 147. 🟡 `carp` — karpis

Failas: `public/sprites/carp.webp`

```
a golden-brown carp fish with big scales and small whiskers, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 148. 🟡 `catfish` — šamas

Failas: `public/sprites/catfish.webp`

```
a big dark grey catfish with a wide mouth and long whiskers, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 149. 🟡 `crayfish` — vėžys

Failas: `public/sprites/crayfish.webp`

```
a brown-green river crayfish with two claws, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 150. 🟡 `whale` — banginis

Failas: `public/sprites/whale.webp`

```
a big blue whale with a water spout above its head. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 151. 🟡 `dolphin` — delfinas

Failas: `public/sprites/dolphin.webp`

```
a grey dolphin jumping, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 152. 🟡 `shark` — ryklys

Failas: `public/sprites/shark.webp`

```
a grey shark with a big fin on its back, friendly smile, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 153. 🟡 `octopus` — aštuonkojis

Failas: `public/sprites/octopus.webp`

```
an orange octopus with eight curly arms. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 154. 🟡 `jellyfish` — medūza

Failas: `public/sprites/jellyfish.webp`

```
a light purple see-through jellyfish with long wavy tentacles. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 155. 🟡 `starfish` — jūrų žvaigždė

Failas: `public/sprites/starfish.webp`

```
an orange starfish with five arms. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 156. 🟡 `seahorse` — jūrų arkliukas

Failas: `public/sprites/seahorse.webp`

```
a yellow seahorse with a curled tail, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 157. 🟡 `turtle` — vėžlys

Failas: `public/sprites/turtle.webp`

```
a green turtle with a brown patterned shell, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 158. 🟡 `snail` — sraigė

Failas: `public/sprites/snail.webp`

```
a garden snail with a brown spiral shell, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 159. 🟡 `spider` — voras

Failas: `public/sprites/spider.webp`

```
a friendly black spider with eight legs, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 160. 🟡 `worm` — sliekas

Failas: `public/sprites/worm.webp`

```
a pink earthworm on a little pile of soil. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 161. 🟡 `mosquito` — uodas

Failas: `public/sprites/mosquito.webp`

```
a mosquito with thin long legs, see-through wings and a long thin nose. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 162. 🟡 `fly` — musė

Failas: `public/sprites/fly.webp`

```
a housefly: dark grey fly with big red eyes and see-through wings. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 163. 🟡 `stagbeetle` — elniavabalis

Failas: `public/sprites/stagbeetle.webp`

```
a stag beetle: big dark brown beetle with huge antler-like jaws, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 164. 🟡 `potatobeetle` — Kolorado vabalas

Failas: `public/sprites/potatobeetle.webp`

```
a Colorado potato beetle: round yellow beetle with black stripes on its back, top view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 165. 🟡 `tick` — erkė

Failas: `public/sprites/tick.webp`

```
a tick: tiny round dark red-brown bug with eight short legs, top view, shown big. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 166. 🟡 `hippo` — begemotas

Failas: `public/sprites/hippo.webp`

```
a grey hippopotamus standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 167. 🟡 `rhino` — raganosis

Failas: `public/sprites/rhino.webp`

```
a grey rhinoceros with a big horn on its nose, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 168. 🟡 `panda` — panda

Failas: `public/sprites/panda.webp`

```
a black and white giant panda sitting and eating bamboo. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 169. 🟡 `koala` — koala

Failas: `public/sprites/koala.webp`

```
a grey koala hugging a eucalyptus branch. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 170. 🟡 `puppy` — šuniukas

Failas: `public/sprites/puppy.webp`

```
a tiny newborn puppy lying down. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 171. 🟡 `kitten` — kačiukas

Failas: `public/sprites/kitten.webp`

```
a tiny fluffy kitten sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 172. 🟡 `wolfcub` — vilkiukas

Failas: `public/sprites/wolfcub.webp`

```
a small fluffy grey wolf cub sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 173. 🟡 `bearcub` — meškiukas

Failas: `public/sprites/bearcub.webp`

```
a small real brown bear cub (wild animal, not a toy) sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 174. 🟡 `leveret` — kiškiukas

Failas: `public/sprites/leveret.webp`

```
a small baby brown hare (leveret) sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 175. 🟡 `fawn` — stirniukas

Failas: `public/sprites/fawn.webp`

```
a small roe deer fawn with white spots, standing. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 176. 🟡 `boarlet` — šerniukas

Failas: `public/sprites/boarlet.webp`

```
a small wild boar piglet with light and dark stripes along its back. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 177. 🟡 `duckling` — ančiukas

Failas: `public/sprites/duckling.webp`

```
a small fluffy yellow duckling with an orange flat beak. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 178. 🟡 `gosling` — žąsiukas

Failas: `public/sprites/gosling.webp`

```
a small fluffy grey-yellow gosling with a dark beak. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 179. 🟡 `pinecone` — pušies kankorėžis

Failas: `public/sprites/pinecone.webp`

```
a single short round-egg-shaped brown pine cone. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 180. 🟡 `rowanberry` — šermukšnio uoga

Failas: `public/sprites/rowanberry.webp`

```
a small cluster of red rowan berries with a few green leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 181. 🟡 `catkin` — beržo kačiukas

Failas: `public/sprites/catkin.webp`

```
a hanging yellow-brown birch catkin on a thin twig. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 182. 🟡 `lindenflower` — liepos žiedas

Failas: `public/sprites/lindenflower.webp`

```
pale yellow linden flowers hanging under a long light-green bract. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 183. 🟡 `hazel` — lazdynas

Failas: `public/sprites/hazel.webp`

```
a whole hazel bush with many thin stems from the ground and round leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 184. 🟡 `lilac` — alyva

Failas: `public/sprites/lilac.webp`

```
a lilac bush with purple flower clusters. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 185. 🟡 `birdcherry` — ieva

Failas: `public/sprites/birdcherry.webp`

```
a bird cherry bush covered in hanging white flower clusters. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 186. 🟡 `dandelion` — kiaulpienė

Failas: `public/sprites/dandelion.webp`

```
a yellow dandelion flower with jagged leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 187. 🟡 `clover` — dobilas

Failas: `public/sprites/clover.webp`

```
a pink-purple clover flower with three-part leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 188. 🟡 `hepatica` — žibuoklė

Failas: `public/sprites/hepatica.webp`

```
a small blue-violet liverwort (hepatica) flower with three-lobed leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 189. 🟡 `tulip` — tulpė

Failas: `public/sprites/tulip.webp`

```
a red tulip flower on a green stem. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 190. 🟡 `hazelnut` — riešutas

Failas: `public/sprites/hazelnut.webp`

```
a single brown hazelnut. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 191. 🟡 `barn` — tvartas

Failas: `public/sprites/barn.webp`

```
a red wooden farm barn with a white door. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 192. 🟡 `forest` — miškas

Failas: `public/sprites/forest.webp`

```
a small forest: three green trees together, a spruce, a pine and a round leafy tree. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 193. 🟡 `pond` — tvenkinys

Failas: `public/sprites/pond.webp`

```
a small round blue pond with reeds and a water lily. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 194. 🟡 `globe` — gaublys

Failas: `public/sprites/globe.webp`

```
a school globe of the Earth on a stand. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 195. 🟡 `iceberg` — ledkalnis

Failas: `public/sprites/iceberg.webp`

```
a white snowy iceberg with light blue ice in cold sea. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 196. 🟡 `desert` — dykuma

Failas: `public/sprites/desert.webp`

```
a hot yellow sand dune with a green cactus and a big bright sun. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 197. 🟡 `den` — urvas

Failas: `public/sprites/den.webp`

```
a cozy burrow den under tree roots covered with snow, a dark arched entrance with a soft golden straw bed inside. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 198. 🟡 `feeder` — lesykla

Failas: `public/sprites/feeder.webp`

```
a small wooden bird feeder with seeds inside and snow on its roof. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 199. 🟡 `flock` — paukščių pulkas

Failas: `public/sprites/flock.webp`

```
a flock of small dark birds flying in a V shape towards a warm yellow sun. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 200. 🟡 `airplane` — lėktuvas

Failas: `public/sprites/airplane.webp`

```
a white passenger airplane flying, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 201. 🟡 `helicopter` — sraigtasparnis

Failas: `public/sprites/helicopter.webp`

```
a red helicopter flying, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 202. 🟡 `hotairballoon` — oro balionas

Failas: `public/sprites/hotairballoon.webp`

```
a colorful striped hot air balloon with a wicker basket. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 203. 🟡 `automobile` — automobilis

Failas: `public/sprites/automobile.webp`

```
a red family car, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 204. 🟡 `bus` — autobusas

Failas: `public/sprites/bus.webp`

```
a yellow city bus, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 205. 🟡 `bicycle` — dviratis

Failas: `public/sprites/bicycle.webp`

```
a green bicycle, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 206. 🟡 `train` — traukinys

Failas: `public/sprites/train.webp`

```
a short blue passenger train on rails, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 207. 🟡 `motorcycle` — motociklas

Failas: `public/sprites/motorcycle.webp`

```
a black motorcycle, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 208. 🟡 `tractor` — traktorius

Failas: `public/sprites/tractor.webp`

```
a green farm tractor with big back wheels, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 209. 🟡 `ship` — laivas

Failas: `public/sprites/ship.webp`

```
a big white passenger ship on the sea, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 210. 🟡 `boat` — valtis

Failas: `public/sprites/boat.webp`

```
a small wooden rowing boat with two oars, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 211. 🟡 `sailboat` — burlaivis

Failas: `public/sprites/sailboat.webp`

```
a sailboat with a big white sail, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 212. 🟡 `road` — kelias

Failas: `public/sprites/road.webp`

```
a short grey asphalt road with white dashed lines, seen from the side going into the distance. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 213. 🟡 `sea` — jūra

Failas: `public/sprites/sea.webp`

```
blue sea waves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 214. 🟡 `stone` — akmuo

Failas: `public/sprites/stone.webp`

```
a smooth grey stone. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 215. 🟡 `snowflake` — snaigė

Failas: `public/sprites/snowflake.webp`

```
a light blue six-pointed snowflake. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 216. 🟡 `hammer` — plaktukas

Failas: `public/sprites/hammer.webp`

```
a hammer with a wooden handle. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 217. 🟡 `key` — raktas

Failas: `public/sprites/key.webp`

```
a small metal house key. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 218. 🟡 `coin` — moneta

Failas: `public/sprites/coin.webp`

```
a single shiny euro coin. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 219. 🟡 `spoon` — šaukštas

Failas: `public/sprites/spoon.webp`

```
a shiny metal spoon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 220. 🟡 `anchor` — inkaras

Failas: `public/sprites/anchor.webp`

```
a heavy dark grey ship anchor. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 221. 🟡 `feather` — plunksna

Failas: `public/sprites/feather.webp`

```
a single light white bird feather. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 222. 🟡 `stick` — pagaliukas

Failas: `public/sprites/stick.webp`

```
a short straight wooden stick. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 223. 🟡 `nail` — vinis

Failas: `public/sprites/nail.webp`

```
a single metal nail. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 224. 🟡 `paperclip` — sąvaržėlė

Failas: `public/sprites/paperclip.webp`

```
a single metal paper clip. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 225. 🟡 `magnet` — magnetas

Failas: `public/sprites/magnet.webp`

```
a red horseshoe magnet with silver tips. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 226. 🟡 `newspaper` — laikraštis

Failas: `public/sprites/newspaper.webp`

```
a folded newspaper. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 227. 🟡 `cardboard` — kartoninė dėžė

Failas: `public/sprites/cardboard.webp`

```
an empty flattened brown cardboard box. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 228. 🟡 `notebook` — sąsiuvinis

Failas: `public/sprites/notebook.webp`

```
an old paper school notebook. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 229. 🟡 `plasticbottle` — plastikinis butelis

Failas: `public/sprites/plasticbottle.webp`

```
an empty clear plastic water bottle with a blue cap. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 230. 🟡 `yogurt` — jogurto indelis

Failas: `public/sprites/yogurt.webp`

```
an empty plastic yogurt cup. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 231. 🟡 `plasticbag` — plastikinis maišelis

Failas: `public/sprites/plasticbag.webp`

```
a crumpled plastic shopping bag. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 232. 🟡 `glassbottle` — stiklinis butelis

Failas: `public/sprites/glassbottle.webp`

```
an empty green glass bottle. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 233. 🟡 `jar` — stiklainis

Failas: `public/sprites/jar.webp`

```
an empty glass jar without a lid. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 234. 🟡 `bananapeel` — banano žievė

Failas: `public/sprites/bananapeel.webp`

```
a yellow banana peel. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 235. 🟡 `applecore` — obuolio graužtukas

Failas: `public/sprites/applecore.webp`

```
an eaten apple core. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 236. 🟡 `eggshell` — kiaušinio lukštas

Failas: `public/sprites/eggshell.webp`

```
a broken white eggshell. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 237. 🟡 `dice` — kauliukas

Failas: `public/sprites/dice.webp`

```
a white game die with black dots. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 238. 🟡 `toyblock` — kaladėlė

Failas: `public/sprites/toyblock.webp`

```
a single wooden toy building block cube. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 239. 🟡 `giftbox` — dovanų dėžutė

Failas: `public/sprites/giftbox.webp`

```
a cube shaped gift box with a ribbon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 240. 🟡 `orange` — apelsinas

Failas: `public/sprites/orange.webp`

```
a round orange fruit. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 241. 🟡 `icecube` — ledo kubelis

Failas: `public/sprites/icecube.webp`

```
a single clear blue ice cube. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 242. 🟡 `snowball` — sniego gniūžtė

Failas: `public/sprites/snowball.webp`

```
a round white snowball. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 243. 🟡 `firefighter` — gaisrininkas

Failas: `public/sprites/firefighter.webp`

```
a friendly firefighter man in a red helmet and yellow-black uniform, full body. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 244. 🟡 `doctor` — gydytoja

Failas: `public/sprites/doctor.webp`

```
a friendly woman doctor in a white coat, full body, no tools in hands. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 245. 🟡 `chef` — virėjas

Failas: `public/sprites/chef.webp`

```
a friendly chef man in a tall white chef hat and white jacket, full body, no tools in hands. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 246. 🟡 `builder` — statybininkas

Failas: `public/sprites/builder.webp`

```
a friendly builder man in an orange hard hat and work overalls, full body, no tools in hands. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 247. 🟡 `gardener` — sodininkė

Failas: `public/sprites/gardener.webp`

```
a friendly gardener woman in a green apron and straw hat, full body, no tools in hands. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 248. 🟡 `police` — policininkas

Failas: `public/sprites/police.webp`

```
a friendly police officer man in a dark blue uniform and cap, full body, no tools in hands. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 249. 🟡 `extinguisher` — gesintuvas

Failas: `public/sprites/extinguisher.webp`

```
a red fire extinguisher. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 250. 🟡 `firetruck` — gaisrinė mašina

Failas: `public/sprites/firetruck.webp`

```
a red fire truck with a ladder, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 251. 🟡 `stethoscope` — stetoskopas

Failas: `public/sprites/stethoscope.webp`

```
a doctor stethoscope. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 252. 🟡 `thermometer` — termometras

Failas: `public/sprites/thermometer.webp`

```
a simple medical thermometer. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 253. 🟡 `pot` — puodas

Failas: `public/sprites/pot.webp`

```
a cooking pot with a lid and two handles. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 254. 🟡 `fryingpan` — keptuvė

Failas: `public/sprites/fryingpan.webp`

```
an empty black frying pan with a handle. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 255. 🟡 `brick` — plyta

Failas: `public/sprites/brick.webp`

```
a single red brick. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 256. 🟡 `wateringcan` — laistytuvas

Failas: `public/sprites/wateringcan.webp`

```
a green garden watering can. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 257. 🟡 `shovel` — kastuvas

Failas: `public/sprites/shovel.webp`

```
a garden shovel with a wooden handle. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 258. 🟡 `policecar` — policijos automobilis

Failas: `public/sprites/policecar.webp`

```
a blue and white police car with a light on top, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 259. 🟡 `whistle` — švilpukas

Failas: `public/sprites/whistle.webp`

```
a shiny silver whistle. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 260. 🟡 `carrot` — morka

Failas: `public/sprites/carrot.webp`

```
an orange carrot with green leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 261. 🟡 `cucumber` — agurkas

Failas: `public/sprites/cucumber.webp`

```
a green cucumber. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 262. 🟡 `donut` — spurga

Failas: `public/sprites/donut.webp`

```
a donut with pink icing and sprinkles. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 263. 🟡 `chocolate` — šokoladas

Failas: `public/sprites/chocolate.webp`

```
a bar of chocolate, partly unwrapped. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 264. 🟡 `lemonade` — limonadas

Failas: `public/sprites/lemonade.webp`

```
a bottle of bright orange fizzy lemonade. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 265. 🟡 `tap` — čiaupas

Failas: `public/sprites/tap.webp`

```
a bathroom water tap with water running. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 266. 🟡 `soap` — muilas

Failas: `public/sprites/soap.webp`

```
a bar of soap with bubbles. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 267. 🟡 `towel` — rankšluostis

Failas: `public/sprites/towel.webp`

```
a folded soft blue towel. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

## Vėliau (kai bus tos užduotys)

Paveikslėliai dar nepadarytoms užduotims (dienos tvarka, matavimas kaladėlėmis, serviravimas) ir pasauliams
(🐱 Gyvūnai, 🦕 Dinozaurai) — prompt'ai atsiras šiame faile, kai bus daroma užduotis. Planas: `09-uzduociu-planas.md`.
