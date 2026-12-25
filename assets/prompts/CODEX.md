# Codex: sugeneruok programėlės paveikslėlius

> Sugeneruota `pnpm images:prompts` — netaisyti rankomis. Stilius: `style-v1` (`assets/prompts/style.json`).

## Partija 2026-12-23 (2)

Šioje partijoje: `card-laikas` (Laikas), `card-zenklai` (Daugiau, mažiau ar lygu?). Prompt'ai — skyriuje „Sąrašas“ žemiau.

Programėlė 5–7 m. vaikams. Dabar vietoj paveikslėlių rodomi emoji. Reikia **2** paveikslėlių **vieno stiliaus**:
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

## Sąrašas (2)

## Temų kortelės

- [ ] `card-laikas` (Laikas) → `assets/raw/card-laikas.png`
  - prompt: a round red alarm clock with two bells standing next to a small blank digital clock, a tiny sun and moon above them. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
- [ ] `card-zenklai` (Daugiau, mažiau ar lygu?) → `assets/raw/card-zenklai.png`
  - prompt: a cute crocodile with its mouth wide open facing a big pile of red apples, next to a small pile of two apples. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, small simple scene, centered, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
  - negative: text, letters, numbers, watermark, signature, background scenery, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
