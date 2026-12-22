# Codex: sugeneruok programėlės paveikslėlius

> Sugeneruota `pnpm images:prompts` — netaisyti rankomis. Stilius: `style-v1` (`assets/prompts/style.json`).

## Partija 2026-12-22 (60)

Šioje partijoje: `card-skesta` (Skęsta ar plūduriuoja?), `card-kur-ismesti` (Kur išmesti?), `card-kubas-rutulys` (Kubas ar rutulys?), `card-kas-ka-dirba` (Kas ką dirba?), `card-diena-naktis` (Diena ir naktis), `card-misles` (Mįslės), `card-iskylautojai` (Ką rinkosi iškylautojai?), `card-sveika` (Sveika ar tik kartais?), `card-klausyk` (Klausyk ir atsakyk), `key` (raktas), `coin` (moneta), `spoon` (šaukštas), `anchor` (inkaras), `feather` (plunksna), `stick` (pagaliukas), `nail` (vinis), `paperclip` (sąvaržėlė), `magnet` (magnetas), `newspaper` (laikraštis), `cardboard` (kartoninė dėžė), `notebook` (sąsiuvinis), `plasticbottle` (plastikinis butelis), `yogurt` (jogurto indelis), `plasticbag` (plastikinis maišelis), `glassbottle` (stiklinis butelis), `jar` (stiklainis), `bananapeel` (banano žievė), `applecore` (obuolio graužtukas), `eggshell` (kiaušinio lukštas), `dice` (kauliukas), `toyblock` (kaladėlė), `giftbox` (dovanų dėžutė), `orange` (apelsinas), `icecube` (ledo kubelis), `snowball` (sniego gniūžtė), `firefighter` (gaisrininkas), `doctor` (gydytoja), `chef` (virėjas), `builder` (statybininkas), `gardener` (sodininkė), `police` (policininkas), `extinguisher` (gesintuvas), `firetruck` (gaisrinė mašina), `stethoscope` (stetoskopas), `thermometer` (termometras), `pot` (puodas), `fryingpan` (keptuvė), `brick` (plyta), `wateringcan` (laistytuvas), `shovel` (kastuvas), `policecar` (policijos automobilis), `whistle` (švilpukas), `carrot` (morka), `cucumber` (agurkas), `donut` (spurga), `chocolate` (šokoladas), `lemonade` (limonadas), `tap` (čiaupas), `soap` (muilas), `towel` (rankšluostis). Prompt'ai — skyriuje „Sąrašas“ žemiau.

Programėlė 5–7 m. vaikams. Dabar vietoj paveikslėlių rodomi emoji. Reikia **60** paveikslėlių **vieno stiliaus**:
vaikiškos knygelės iliustracija, plokščia, stori tamsūs kontūrai, ryškios spalvos.

## Kaip daryti

1. Kiekvienam sąrašo punktui sugeneruok paveikslėlį: **1024×1024, permatomas fonas (PNG su alfa)**, promptas — tiksliai
   kaip parašyta (stilius jau įrašytas), negative — irgi. Jei įrankis turi `background: transparent` — naudok.
2. Išsaugok **`assets/raw/<id>.png`** (vardas = id iš sąrašo, mažosiomis, be tarpų).
3. Po kiekvienų ~10 paleisk:
   ```
   pnpm images:import     # apkerpa, centruoja ~80 %, pašalina vientisą foną, → public/sprites/<id>.webp
   pnpm images:check      # dydis, permatomumas, centras; visi greta → .cache/sprites-sheet.png
   ```
   `images:check` klaidą rodo → pergeneruok tą paveikslėlį. Pažiūrėk `.cache/sprites-sheet.png`: ar visi atrodo iš vieno
   rinkinio (vienodas kontūras, spalvos, šviesa iš viršaus kairės). Kitoks — pergeneruok.
4. Pažymėk `[x]` šiame faile. **Necommitink** — patikrins Claude ir founderis.

## Taisyklės (svarbu vaikui)

- **Vienas objektas** (kortelėse — maža scena), centre, visas matomas, nenukirptas.
- **Jokio teksto, raidžių, skaičių** paveikslėlyje.
- Turi būti **atpažįstamas 64×64 px** — paprastas siluetas, be smulkmenų.
- Gyvūnai draugiški, akys atviros, be dantų.
- **Neturi būti panašus į kitą sąrašo objektą** (vaikas painioja): antis ≠ viščiukas (antis — suaugusi, balta,
  oranžinis plokščias snapas), višta ≠ viščiukas, mama ≠ mergaitė, sausainis ≠ saldainis.
- Daiktas, ne veidas: katė, šuo — visas kūnas, ne tik galva.

## Sąrašas (60)

## Temų kortelės

- [ ] `card-skesta` (Skęsta ar plūduriuoja?) → `assets/raw/card-skesta.png`
  - prompt: a clear glass bowl of water with a small toy boat and a leaf floating on top and a grey stone lying on the bottom. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-kur-ismesti` (Kur išmesti?) → `assets/raw/card-kur-ismesti.png`
  - prompt: four small colorful recycling bins in a row, blue, yellow, green and brown, with a newspaper, a plastic bottle and a glass jar next to them. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-kubas-rutulys` (Kubas ar rutulys?) → `assets/raw/card-kubas-rutulys.png`
  - prompt: a colorful toy cube block and a shiny round ball side by side, simple and bold. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-kas-ka-dirba` (Kas ką dirba?) → `assets/raw/card-kas-ka-dirba.png`
  - prompt: a friendly firefighter, a woman doctor and a chef standing side by side and smiling, simple and bold. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-diena-naktis` (Diena ir naktis) → `assets/raw/card-diena-naktis.png`
  - prompt: a round picture split in half: left half a sunny blue day sky with a smiling sun, right half a dark night sky with a crescent moon and stars. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-misles` (Mįslės) → `assets/raw/card-misles.png`
  - prompt: a curious child with a finger on the chin thinking, a big question mark cloud above with a hidden animal silhouette. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-iskylautojai` (Ką rinkosi iškylautojai?) → `assets/raw/card-iskylautojai.png`
  - prompt: a simple picture chart: three columns of stacked fruit, apples, pears and bananas, of different heights standing on one line. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-sveika` (Sveika ar tik kartais?) → `assets/raw/card-sveika.png`
  - prompt: a basket of fresh apples, carrots and bananas next to a small cupcake, and a bar of soap with bubbles. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-klausyk` (Klausyk ir atsakyk) → `assets/raw/card-klausyk.png`
  - prompt: a happy hare with big ears listening carefully, holding an apple, with small sound waves near its ear. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped

## Kiti objektai

- [ ] `key` (raktas) → `assets/raw/key.png`
  - prompt: a small metal house key. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `coin` (moneta) → `assets/raw/coin.png`
  - prompt: a single shiny euro coin. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `spoon` (šaukštas) → `assets/raw/spoon.png`
  - prompt: a shiny metal spoon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `anchor` (inkaras) → `assets/raw/anchor.png`
  - prompt: a heavy dark grey ship anchor. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `feather` (plunksna) → `assets/raw/feather.png`
  - prompt: a single light white bird feather. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `stick` (pagaliukas) → `assets/raw/stick.png`
  - prompt: a short straight wooden stick. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `nail` (vinis) → `assets/raw/nail.png`
  - prompt: a single metal nail. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `paperclip` (sąvaržėlė) → `assets/raw/paperclip.png`
  - prompt: a single metal paper clip. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `magnet` (magnetas) → `assets/raw/magnet.png`
  - prompt: a red horseshoe magnet with silver tips. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `newspaper` (laikraštis) → `assets/raw/newspaper.png`
  - prompt: a folded newspaper. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `cardboard` (kartoninė dėžė) → `assets/raw/cardboard.png`
  - prompt: an empty flattened brown cardboard box. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `notebook` (sąsiuvinis) → `assets/raw/notebook.png`
  - prompt: an old paper school notebook. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `plasticbottle` (plastikinis butelis) → `assets/raw/plasticbottle.png`
  - prompt: an empty clear plastic water bottle with a blue cap. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `yogurt` (jogurto indelis) → `assets/raw/yogurt.png`
  - prompt: an empty plastic yogurt cup. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `plasticbag` (plastikinis maišelis) → `assets/raw/plasticbag.png`
  - prompt: a crumpled plastic shopping bag. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `glassbottle` (stiklinis butelis) → `assets/raw/glassbottle.png`
  - prompt: an empty green glass bottle. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `jar` (stiklainis) → `assets/raw/jar.png`
  - prompt: an empty glass jar without a lid. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `bananapeel` (banano žievė) → `assets/raw/bananapeel.png`
  - prompt: a yellow banana peel. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `applecore` (obuolio graužtukas) → `assets/raw/applecore.png`
  - prompt: an eaten apple core. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `eggshell` (kiaušinio lukštas) → `assets/raw/eggshell.png`
  - prompt: a broken white eggshell. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `dice` (kauliukas) → `assets/raw/dice.png`
  - prompt: a white game die with black dots. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `toyblock` (kaladėlė) → `assets/raw/toyblock.png`
  - prompt: a single wooden toy building block cube. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `giftbox` (dovanų dėžutė) → `assets/raw/giftbox.png`
  - prompt: a cube shaped gift box with a ribbon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `orange` (apelsinas) → `assets/raw/orange.png`
  - prompt: a round orange fruit. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `icecube` (ledo kubelis) → `assets/raw/icecube.png`
  - prompt: a single clear blue ice cube. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `snowball` (sniego gniūžtė) → `assets/raw/snowball.png`
  - prompt: a round white snowball. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `firefighter` (gaisrininkas) → `assets/raw/firefighter.png`
  - prompt: a friendly firefighter man in a red helmet and yellow-black uniform, full body. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `doctor` (gydytoja) → `assets/raw/doctor.png`
  - prompt: a friendly woman doctor in a white coat, full body, no tools in hands. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `chef` (virėjas) → `assets/raw/chef.png`
  - prompt: a friendly chef man in a tall white chef hat and white jacket, full body, no tools in hands. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `builder` (statybininkas) → `assets/raw/builder.png`
  - prompt: a friendly builder man in an orange hard hat and work overalls, full body, no tools in hands. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `gardener` (sodininkė) → `assets/raw/gardener.png`
  - prompt: a friendly gardener woman in a green apron and straw hat, full body, no tools in hands. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `police` (policininkas) → `assets/raw/police.png`
  - prompt: a friendly police officer man in a dark blue uniform and cap, full body, no tools in hands. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `extinguisher` (gesintuvas) → `assets/raw/extinguisher.png`
  - prompt: a red fire extinguisher. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `firetruck` (gaisrinė mašina) → `assets/raw/firetruck.png`
  - prompt: a red fire truck with a ladder, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `stethoscope` (stetoskopas) → `assets/raw/stethoscope.png`
  - prompt: a doctor stethoscope. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `thermometer` (termometras) → `assets/raw/thermometer.png`
  - prompt: a simple medical thermometer. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `pot` (puodas) → `assets/raw/pot.png`
  - prompt: a cooking pot with a lid and two handles. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `fryingpan` (keptuvė) → `assets/raw/fryingpan.png`
  - prompt: an empty black frying pan with a handle. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `brick` (plyta) → `assets/raw/brick.png`
  - prompt: a single red brick. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `wateringcan` (laistytuvas) → `assets/raw/wateringcan.png`
  - prompt: a green garden watering can. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `shovel` (kastuvas) → `assets/raw/shovel.png`
  - prompt: a garden shovel with a wooden handle. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `policecar` (policijos automobilis) → `assets/raw/policecar.png`
  - prompt: a blue and white police car with a light on top, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `whistle` (švilpukas) → `assets/raw/whistle.png`
  - prompt: a shiny silver whistle. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `carrot` (morka) → `assets/raw/carrot.png`
  - prompt: an orange carrot with green leaves. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `cucumber` (agurkas) → `assets/raw/cucumber.png`
  - prompt: a green cucumber. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `donut` (spurga) → `assets/raw/donut.png`
  - prompt: a donut with pink icing and sprinkles. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `chocolate` (šokoladas) → `assets/raw/chocolate.png`
  - prompt: a bar of chocolate, partly unwrapped. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `lemonade` (limonadas) → `assets/raw/lemonade.png`
  - prompt: a bottle of bright orange fizzy lemonade. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `tap` (čiaupas) → `assets/raw/tap.png`
  - prompt: a bathroom water tap with water running. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `soap` (muilas) → `assets/raw/soap.png`
  - prompt: a bar of soap with bubbles. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `towel` (rankšluostis) → `assets/raw/towel.png`
  - prompt: a folded soft blue towel. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
