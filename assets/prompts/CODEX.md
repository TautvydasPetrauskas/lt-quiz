# Codex: sugeneruok programėlės paveikslėlius

> Sugeneruota `pnpm images:prompts` — netaisyti rankomis. Stilius: `style-v1` (`assets/prompts/style.json`).

Programėlė 5–7 m. vaikams. Dabar vietoj paveikslėlių rodomi emoji. Reikia **78** paveikslėlių **vieno stiliaus**:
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

## Sąrašas (78)

## Skaitymo užduočių objektai (vaikas mato dabar)

- [ ] `apple` (obuolys) → `assets/raw/apple.png`
  - prompt: a red apple. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `pear` (kriaušė) → `assets/raw/pear.png`
  - prompt: a green pear. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `banana` (bananas) → `assets/raw/banana.png`
  - prompt: a yellow banana. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `strawberry` (braškė) → `assets/raw/strawberry.png`
  - prompt: a strawberry. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `cat` (katinas) → `assets/raw/cat.png`
  - prompt: a sitting orange cat. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `dog` (šuo) → `assets/raw/dog.png`
  - prompt: a sitting brown puppy. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `duck` (antis) → `assets/raw/duck.png`
  - prompt: a white duck with an orange flat beak and orange webbed feet, standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `fish` (žuvytė) → `assets/raw/fish.png`
  - prompt: a small blue fish. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `ladybug` (boružė) → `assets/raw/ladybug.png`
  - prompt: a ladybug. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `ball` (kamuolys) → `assets/raw/ball.png`
  - prompt: a colorful beach ball. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `balloon` (balionas) → `assets/raw/balloon.png`
  - prompt: a red balloon with a string. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `car` (mašinėlė) → `assets/raw/car.png`
  - prompt: a small blue toy car. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `star` (žvaigždutė) → `assets/raw/star.png`
  - prompt: a yellow star. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `flower` (gėlytė) → `assets/raw/flower.png`
  - prompt: a pink daisy flower. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `mushroom` (grybas) → `assets/raw/mushroom.png`
  - prompt: a red fly agaric mushroom with white dots. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `leaf` (lapas) → `assets/raw/leaf.png`
  - prompt: an orange autumn maple leaf. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `cookie` (sausainis) → `assets/raw/cookie.png`
  - prompt: a round chocolate chip cookie. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `candy` (saldainis) → `assets/raw/candy.png`
  - prompt: a wrapped candy with twisted ends. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `teddy` (meškiukas) → `assets/raw/teddy.png`
  - prompt: a friendly brown teddy bear sitting, facing front. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `bed` (lovytė) → `assets/raw/bed.png`
  - prompt: a small wooden bed with a pillow and blanket, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `chair` (kėdutė) → `assets/raw/chair.png`
  - prompt: a small wooden chair, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `bowl` (dubenėlis) → `assets/raw/bowl.png`
  - prompt: a round bowl of porridge with a spoon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `frog` (varlytė) → `assets/raw/frog.png`
  - prompt: a cheerful small green frog sitting, ready to jump, side view facing right. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `egg` (kiaušinis) → `assets/raw/egg.png`
  - prompt: a white hen egg lying in straw. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `chick` (viščiukas) → `assets/raw/chick.png`
  - prompt: a fluffy yellow chick standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `hen` (višta) → `assets/raw/hen.png`
  - prompt: a brown hen standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `baby` (kūdikis) → `assets/raw/baby.png`
  - prompt: a smiling baby sitting in a diaper. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `girl` (mergaitė) → `assets/raw/girl.png`
  - prompt: a smiling girl about six years old, full body. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `mom` (mama) → `assets/raw/mom.png`
  - prompt: a smiling young woman, full body. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `grandma` (močiutė) → `assets/raw/grandma.png`
  - prompt: a smiling grandmother with grey hair and glasses, full body. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `summer` (vasara) → `assets/raw/summer.png`
  - prompt: a lush green tree under a bright sun in summer. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `autumn` (ruduo) → `assets/raw/autumn.png`
  - prompt: a tree with orange and yellow leaves falling in autumn. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `winter` (žiema) → `assets/raw/winter.png`
  - prompt: a bare tree covered with snow in winter. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped

## Temų kortelės

- [ ] `card-skaiciai` (Skaičiai) → `assets/raw/card-skaiciai.png`
  - prompt: a colorful wooden toy abacus with round beads. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-sudetis-atimtis` (Sudėtis ir atimtis) → `assets/raw/card-sudetis-atimtis.png`
  - prompt: two small groups of red apples coming together on a table. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-formos-desningumai` (Formos ir dėsningumai) → `assets/raw/card-formos-desningumai.png`
  - prompt: a yellow triangle, a blue cube and a red ball toy blocks together. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-misrus` (Visko po truputį) → `assets/raw/card-misrus.png`
  - prompt: a toy box overflowing with a star, a heart, a ball and a toy car. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-kartojimas` (Kartojimas) → `assets/raw/card-kartojimas.png`
  - prompt: a cute owl wearing round glasses reading an open picture book. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-piesti` (Piešti) → `assets/raw/card-piesti.png`
  - prompt: a painter palette with a brush and colorful crayons. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-raides` (Raidės) → `assets/raw/card-raides.png`
  - prompt: a stack of colorful wooden toy blocks next to an open picture book. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-rask-raide` (Rask raidę) → `assets/raw/card-rask-raide.png`
  - prompt: a magnifying glass over colorful wooden toy blocks. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-pirmoji-raide` (Kokia raide prasideda?) → `assets/raw/card-pirmoji-raide.png`
  - prompt: a cute cat sitting next to colorful wooden toy blocks. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-skiemenys` (Skiemenys) → `assets/raw/card-skiemenys.png`
  - prompt: two colorful wooden toy blocks side by side, joined like train cars. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-sudek-zodi` (Sudėk žodį) → `assets/raw/card-sudek-zodi.png`
  - prompt: two colorful puzzle pieces joining together next to a cute cat. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-perskaityk` (Perskaityk) → `assets/raw/card-perskaityk.png`
  - prompt: an open colorful picture book with a cute cat on the page. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-skaityk-paspausk` (Perskaityk ir paspausk) → `assets/raw/card-skaityk-paspausk.png`
  - prompt: a small wooden sign with blank letters next to two cute red mushrooms. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-kur-suklydo` (Kur suklydo?) → `assets/raw/card-kur-suklydo.png`
  - prompt: a row of colorful toy blocks with a magnifying glass over one odd block. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-kas-po-ko` (Kas po ko?) → `assets/raw/card-kas-po-ko.png`
  - prompt: three little picture cards in a row: an egg, a hatching chick, a fluffy chick. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-laikrodis` (Laikrodis) → `assets/raw/card-laikrodis.png`
  - prompt: a cheerful round red alarm clock with two bells on top. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-varlyte` (Varlytė šokinėja) → `assets/raw/card-varlyte.png`
  - prompt: a cute green frog jumping in an arc over round stepping stones. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-poros` (Rask poras) → `assets/raw/card-poros.png`
  - prompt: two playing cards with dots leaning on each other like friends. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-parduotuve` (Parduotuvė) → `assets/raw/card-parduotuve.png`
  - prompt: a small friendly market stall with a striped awning, sweets and a few coins on the counter. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-ka-nupirksi` (Ką nupirksi?) → `assets/raw/card-ka-nupirksi.png`
  - prompt: an open red coin purse with a few copper coins and a lollipop next to it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-sujunk-taskus` (Sujunk taškus) → `assets/raw/card-sujunk-taskus.png`
  - prompt: a pencil drawing a star by connecting dots, no numbers. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-labirintas` (Skaičių labirintas) → `assets/raw/card-labirintas.png`
  - prompt: a cute ant walking through a simple maze toward a picnic basket. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-idek-tiek` (Įdėk tiek, kiek reikia) → `assets/raw/card-idek-tiek.png`
  - prompt: a small cute house with apples visible in its open windows. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-kelintas` (Kelintas eilėje?) → `assets/raw/card-kelintas.png`
  - prompt: a cute toy steam train with three colorful wagons, an animal in each wagon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-meskiukai` (Kam kuris tinka?) → `assets/raw/card-meskiukai.png`
  - prompt: three teddy bears of clearly different sizes standing in a row: small, medium and big. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-seselis` (Kieno šešėlis?) → `assets/raw/card-seselis.png`
  - prompt: a cute cat sitting next to its black silhouette shadow. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-uzdaviniai` (Uždaviniai) → `assets/raw/card-uzdaviniai.png`
  - prompt: a red toy car and a wrapped gift box. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-kiek-bus` (Kiek bus?) → `assets/raw/card-kiek-bus.png`
  - prompt: a hand putting one more apple into a small basket of apples. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped

## Kiti objektai

- [ ] `lollipop` (ledinukas) → `assets/raw/lollipop.png`
  - prompt: a round swirly lollipop on a stick. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `cupcake` (keksiukas) → `assets/raw/cupcake.png`
  - prompt: a cupcake with pink frosting and a cherry. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `croissant` (ragelis) → `assets/raw/croissant.png`
  - prompt: a golden croissant. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `alarm` (žadintuvas) → `assets/raw/alarm.png`
  - prompt: a round red alarm clock ringing in the morning. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `kindergarten` (darželis) → `assets/raw/kindergarten.png`
  - prompt: a small colorful kindergarten building with a playground slide. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `hatchling` (išsiritęs viščiukas) → `assets/raw/hatchling.png`
  - prompt: a tiny yellow chick hatching out of a cracked eggshell. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `spring` (pavasaris) → `assets/raw/spring.png`
  - prompt: a young tree with pink blossoms and tulips in spring. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `seed` (sėkla) → `assets/raw/seed.png`
  - prompt: a single sunflower seed in a small pile of soil. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `sprout` (daigas) → `assets/raw/sprout.png`
  - prompt: a small green sprout with two leaves growing from soil. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `sunflower` (saulėgrąža) → `assets/raw/sunflower.png`
  - prompt: a tall blooming sunflower. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `cloud` (debesis) → `assets/raw/cloud.png`
  - prompt: a grey cloud. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `rain` (lietus) → `assets/raw/rain.png`
  - prompt: a cloud with rain drops falling. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `rainbow` (vaivorykštė) → `assets/raw/rainbow.png`
  - prompt: a bright rainbow with small white clouds at both ends. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `pie` (pyragas) → `assets/raw/pie.png`
  - prompt: a golden apple pie. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `wheat` (varpa) → `assets/raw/wheat.png`
  - prompt: a golden ear of wheat. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `bread` (duona) → `assets/raw/bread.png`
  - prompt: a loaf of bread. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `sandwich` (sumuštinis) → `assets/raw/sandwich.png`
  - prompt: an open sandwich: a slice of bread with cheese and cucumber. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
