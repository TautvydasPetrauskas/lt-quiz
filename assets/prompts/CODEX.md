# Codex: sugeneruok programėlės paveikslėlius

> Sugeneruota `pnpm images:prompts` — netaisyti rankomis. Stilius: `style-v1` (`assets/prompts/style.json`).

## Partija 2026-12-18 (7)

Šioje partijoje: `card-simetrija` (Simetrija), `card-delione` (Dėlionė iš figūrų), `card-savaites-dienos` (Savaitės dienos), `card-kas-dingo` (Kas dingo?), `card-surisk-desimti` (Surišk dešimtį), `card-desimtys-vienetai` (Dešimtys ir vienetai), `card-kur-tieseje` (Kur skaičius tiesėje?). Prompt'ai — skyriuje „Sąrašas“ žemiau.

Programėlė 5–7 m. vaikams. Dabar vietoj paveikslėlių rodomi emoji. Reikia **7** paveikslėlių **vieno stiliaus**:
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

## Sąrašas (7)

## Temų kortelės

- [x] `card-simetrija` (Simetrija) → `assets/raw/card-simetrija.png`
  - prompt: a cute butterfly with perfectly matching left and right wings next to two small towers of colorful toy cubes. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [x] `card-delione` (Dėlionė iš figūrų) → `assets/raw/card-delione.png`
  - prompt: a simple toy house built from flat colorful wooden shapes: a red triangle roof on a blue square, a green triangle lying next to it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [x] `card-savaites-dienos` (Savaitės dienos) → `assets/raw/card-savaites-dienos.png`
  - prompt: a cute toy train with seven small wagons in rainbow colors (red, orange, yellow, green, light blue, blue, purple), no numbers or letters. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [x] `card-kas-dingo` (Kas dingo?) → `assets/raw/card-kas-dingo.png`
  - prompt: a cute cat lifting the corner of a blue blanket, peeking at a ball, an apple and a teddy bear underneath. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [x] `card-surisk-desimti` (Surišk dešimtį) → `assets/raw/card-surisk-desimti.png`
  - prompt: a bundle of ten wooden counting sticks tied with a red rubber band, a few loose sticks next to it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [x] `card-desimtys-vienetai` (Dešimtys ir vienetai) → `assets/raw/card-desimtys-vienetai.png`
  - prompt: three long rods made of ten small joined blue cubes standing next to four single pink cubes. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [x] `card-kur-tieseje` (Kur skaičius tiesėje?) → `assets/raw/card-kur-tieseje.png`
  - prompt: a cute green frog sitting on a simple ruler-like line with evenly spaced marks, no numbers. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
