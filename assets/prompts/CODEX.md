# Codex: sugeneruok programėlės paveikslėlius

> Sugeneruota `pnpm images:prompts` — netaisyti rankomis. Stilius: `style-v1` (`assets/prompts/style.json`).

## Partija 2026-12-22 (10)

Šioje partijoje: `card-skesta` (Skęsta ar plūduriuoja?), `key` (raktas), `coin` (moneta), `spoon` (šaukštas), `anchor` (inkaras), `feather` (plunksna), `stick` (pagaliukas), `nail` (vinis), `paperclip` (sąvaržėlė), `magnet` (magnetas). Prompt'ai — skyriuje „Sąrašas“ žemiau.

Programėlė 5–7 m. vaikams. Dabar vietoj paveikslėlių rodomi emoji. Reikia **10** paveikslėlių **vieno stiliaus**:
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

## Sąrašas (10)

## Temų kortelės

- [ ] `card-skesta` (Skęsta ar plūduriuoja?) → `assets/raw/card-skesta.png`
  - prompt: a clear glass bowl of water with a small toy boat and a leaf floating on top and a grey stone lying on the bottom. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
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
