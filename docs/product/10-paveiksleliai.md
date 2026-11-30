# Paveikslėliai — sąrašas ir prompt'ai

**Sukurta:** 2026-11-29. Kiek ir kokių paveikslėlių reikia užduotims (`09-uzduociu-planas.md`) ir pasauliams.
**Iš viso paveikslėlių: 82.** Generuoja founderis per Codex (`assets.md`), API raktų nereikia.

## Kaip generuoti

1. Kopijuok **Prompt** (jau su stiliumi) ir **Negative** į Codex. Dydis **1024×1024**, **permatomas fonas**.
2. Eksportuok **512×512 .webp** → `public/sprites/<id>.webp` (id — lentelėje).
3. Palygink greta su 3 jau sugeneruotais: ar atrodo iš to paties rinkinio (`style.json` „rules“).
4. Pasakyk man. Įrašysiu į `src/content/sprites.ts` (su LT formomis) ir `pnpm images:prompts` (→ `assets/prompts/sprites.json` su `generation: { model, seed, date }`).

**Stilius vienas** — `assets/prompts/style.json` (`style-v1`). Keičiant stilių → naujas id ir pergeneruoti VISUS.
**Negeneruojami** (piešiami SVG kodu, kad būtų tikslūs): skaičiai, monetos, laikrodis, svarstyklės, kubeliai, figūros, skaičių tiesė, spalvinimo paveikslėliai.

## Suvestinė

| Prioritetas | Grupė                                      | Kiek   | Kam                                                     |
| ----------- | ------------------------------------------ | ------ | ------------------------------------------------------- |
| P0          | Kortelės ir temos (temų ekranas)           | 14     | `src/features/topics/TopicIcon.tsx` (dabar emoji / SVG) |
| P1          | Jau naudojami užduotyse (sprite katalogas) | 25     | `src/content/sprites.ts` (jau yra)                      |
| P2          | Parduotuvė (G1–G3)                         | 8      | G1 Parduotuvė, G2 Ką gali nusipirkti, G3 Grąža          |
| P2          | Dienos tvarka (G6)                         | 6      | G6 Dienos tvarka                                        |
| P2          | Matavimas kaladėlėmis (G8)                 | 6      | G8 Išmatuok kaladėlėmis                                 |
| P2          | Serviravimas: po vieną (G10)               | 3      | G10 Stalo serviravimas                                  |
| P3          | Pasaulis „Gyvūnai“                         | 10     | visi skaičiavimo tipai (vietoj vaisių)                  |
| P3          | Pasaulis „Dinozaurai“                      | 10     | visi skaičiavimo tipai (vietoj vaisių)                  |
|             | **Iš viso**                                | **82** |                                                         |

**P0** — kortelės ir temos (pirmiausia) · **P1** — jau naudojami užduotyse (dabar emoji) · **P2** — naujos užduotys „iš gyvenimo“ (09 planas, 5 žingsnio 2–3 eilutės) · **P3** — pasauliai (`07-kas-toliau.md` 10 punktas).

**Negative prompt (visiems vienodas):**

```
text, letters, numbers, watermark, signature, background scenery, multiple objects, shadows on ground, photorealistic, 3d render, scary, sharp teeth, gradients heavy, blurry, cropped
```

---

## P0 · Kortelės ir temos (temų ekranas) (14)

Founderis 2026-11-29: paveikslėliai pirmiausia kortelėms ir temoms. Kortelėms galima kelis daiktus vienoje scenoje — iš Negative išbraukite „multiple objects“. Vis tiek be teksto ir skaičių. Naudojama: `src/features/topics/TopicIcon.tsx` (dabar emoji / SVG).

### 1. `card-numbers` — Skaičiai

Failas: `public/sprites/card-numbers.webp`

```
a colorful wooden toy abacus with round beads. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 2. `card-plus-minus` — Sudėtis ir atimtis

Failas: `public/sprites/card-plus-minus.webp`

```
two small groups of red apples coming together on a table. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 3. `card-shapes` — Formos ir dėsningumai

Failas: `public/sprites/card-shapes.webp`

```
a yellow triangle, a blue cube and a red ball toy blocks together. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 4. `card-mix` — Visko po truputį

Failas: `public/sprites/card-mix.webp`

```
a toy box overflowing with a star, a heart, a ball and a toy car. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 5. `card-draw` — Piešti

Failas: `public/sprites/card-draw.webp`

```
a painter palette with a brush and colorful crayons. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 6. `card-shop` — Parduotuvė

Failas: `public/sprites/card-shop.webp`

```
a small friendly market stall with a striped awning, sweets and a few coins on the counter. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 7. `card-dots` — Sujunk taškus

Failas: `public/sprites/card-dots.webp`

```
a pencil drawing a star by connecting dots, no numbers. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 8. `card-maze` — Skaičių labirintas

Failas: `public/sprites/card-maze.webp`

```
a cute ant walking through a simple maze toward a picnic basket. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 9. `card-make-count` — Įdėk tiek, kiek reikia

Failas: `public/sprites/card-make-count.webp`

```
a small cute house with apples visible in its open windows. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 10. `card-train` — Kelintas eilėje?

Failas: `public/sprites/card-train.webp`

```
a cute toy steam train with three colorful wagons, an animal in each wagon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 11. `card-bears` — Kam kuris tinka?

Failas: `public/sprites/card-bears.webp`

```
three teddy bears of clearly different sizes standing in a row: small, medium and big. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 12. `card-shadow` — Kieno šešėlis?

Failas: `public/sprites/card-shadow.webp`

```
a cute cat sitting next to its black silhouette shadow. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 13. `card-word-problems` — Uždaviniai

Failas: `public/sprites/card-word-problems.webp`

```
a red toy car and a wrapped gift box. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 14. `card-tap-result` — Kiek bus?

Failas: `public/sprites/card-tap-result.webp`

```
a hand putting one more apple into a small basket of apples. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

## P1 · Jau naudojami užduotyse (sprite katalogas) (25)

Šiuo metu rodomi emoji. Prompt'ai tie patys kaip `assets/prompts/sprites.json` (atnaujinama `pnpm images:prompts`). Naudojama: `src/content/sprites.ts` (jau yra).

### 1. `apple` — apple

Failas: `public/sprites/apple.webp`

```
a red apple. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 2. `pear` — pear

Failas: `public/sprites/pear.webp`

```
a green pear. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 3. `banana` — banana

Failas: `public/sprites/banana.webp`

```
a yellow banana. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 4. `strawberry` — strawberry

Failas: `public/sprites/strawberry.webp`

```
a strawberry. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 5. `cat` — cat

Failas: `public/sprites/cat.webp`

```
a sitting orange cat. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 6. `dog` — dog

Failas: `public/sprites/dog.webp`

```
a sitting brown puppy. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 7. `duck` — duck

Failas: `public/sprites/duck.webp`

```
a yellow duckling. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 8. `fish` — fish

Failas: `public/sprites/fish.webp`

```
a small blue fish. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 9. `ladybug` — ladybug

Failas: `public/sprites/ladybug.webp`

```
a ladybug. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 10. `ball` — ball

Failas: `public/sprites/ball.webp`

```
a colorful beach ball. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 11. `balloon` — balloon

Failas: `public/sprites/balloon.webp`

```
a red balloon with a string. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 12. `car` — car

Failas: `public/sprites/car.webp`

```
a small blue toy car. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 13. `star` — star

Failas: `public/sprites/star.webp`

```
a yellow star. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 14. `flower` — flower

Failas: `public/sprites/flower.webp`

```
a pink daisy flower. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 15. `mushroom` — mushroom

Failas: `public/sprites/mushroom.webp`

```
a red fly agaric mushroom with white dots. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 16. `leaf` — leaf

Failas: `public/sprites/leaf.webp`

```
an orange autumn maple leaf. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 17. `lollipop` — lollipop

Failas: `public/sprites/lollipop.webp`

```
a round swirly lollipop on a stick. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 18. `cupcake` — cupcake

Failas: `public/sprites/cupcake.webp`

```
a cupcake with pink frosting and a cherry. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 19. `cookie` — cookie

Failas: `public/sprites/cookie.webp`

```
a round chocolate chip cookie. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 20. `candy` — candy

Failas: `public/sprites/candy.webp`

```
a wrapped candy with twisted ends. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 21. `croissant` — croissant

Failas: `public/sprites/croissant.webp`

```
a golden croissant. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 22. `teddy` — teddy

Failas: `public/sprites/teddy.webp`

```
a friendly brown teddy bear sitting, facing front. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 23. `bed` — bed

Failas: `public/sprites/bed.webp`

```
a small wooden bed with a pillow and blanket, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 24. `chair` — chair

Failas: `public/sprites/chair.webp`

```
a small wooden chair, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 25. `bowl` — bowl

Failas: `public/sprites/bowl.webp`

```
a round bowl of porridge with a spoon. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

## P2 · Parduotuvė (G1–G3) (8)

Prekės — be kainų ir užrašų: kainą piešia UI. Jau naudojamos (ledinukas, keksiukas, sausainis, saldainis, ragelis, meškiukas) — P1; čia — vėlesnėms prekėms. Naudojama: G1 Parduotuvė, G2 Ką gali nusipirkti, G3 Grąža.

### 1. `shop-bread` — duona

Failas: `public/sprites/shop-bread.webp`

```
a loaf of brown bread. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 2. `shop-milk` — pienas

Failas: `public/sprites/shop-milk.webp`

```
a small carton of milk. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 3. `shop-icecream` — ledai

Failas: `public/sprites/shop-icecream.webp`

```
an ice cream cone with one pink scoop. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 4. `shop-juice` — sultys

Failas: `public/sprites/shop-juice.webp`

```
a small juice box with a straw. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 5. `shop-cheese` — sūris

Failas: `public/sprites/shop-cheese.webp`

```
a wedge of yellow cheese with holes. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 6. `shop-egg` — kiaušinis

Failas: `public/sprites/shop-egg.webp`

```
a single white egg. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 7. `shop-basket` — pirkinių krepšelis

Failas: `public/sprites/shop-basket.webp`

```
an empty red shopping basket with a handle. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 8. `shop-piggy` — taupyklė

Failas: `public/sprites/shop-piggy.webp`

```
a pink piggy bank. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

## P2 · Dienos tvarka (G6) (6)

Kiekvienas paveikslėlis — vienas aiškus dienos momentas, be žmonių veidų. Naudojama: G6 Dienos tvarka.

### 1. `day-sunrise` — rytas (saulė teka)

Failas: `public/sprites/day-sunrise.webp`

```
a smiling sun rising over a small green hill. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 2. `day-breakfast` — pusryčiai

Failas: `public/sprites/day-breakfast.webp`

```
a bowl of porridge with a spoon and a glass of milk next to it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 3. `day-toothbrush` — dantų šepetėlis

Failas: `public/sprites/day-toothbrush.webp`

```
a toothbrush with toothpaste on it. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 4. `day-backpack` — kuprinė (į darželį)

Failas: `public/sprites/day-backpack.webp`

```
a small yellow children's backpack. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 5. `day-dinner` — vakarienė

Failas: `public/sprites/day-dinner.webp`

```
a plate with potatoes, a carrot and peas, with a fork. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 6. `day-bed` — miegas

Failas: `public/sprites/day-bed.webp`

```
a cozy small bed with a pillow and blanket, a crescent moon above. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

## P2 · Matavimas kaladėlėmis (G8) (6)

Pailgi daiktai, gulsčiai (horizontaliai) — po jais UI dės kaladėles. Naudojama: G8 Išmatuok kaladėlėmis.

### 1. `measure-pencil` — pieštukas

Failas: `public/sprites/measure-pencil.webp`

```
a long yellow pencil lying horizontally. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 2. `measure-crayon` — kreidelė

Failas: `public/sprites/measure-crayon.webp`

```
a short red crayon lying horizontally. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 3. `measure-spoon` — šaukštas

Failas: `public/sprites/measure-spoon.webp`

```
a metal spoon lying horizontally. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 4. `measure-worm` — kirmėlaitė

Failas: `public/sprites/measure-worm.webp`

```
a friendly long green caterpillar crawling horizontally, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 5. `measure-snake` — gyvatėlė

Failas: `public/sprites/measure-snake.webp`

```
a friendly long smiling striped snake stretched out horizontally. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 6. `measure-block` — kaladėlė (matavimo vienetas)

Failas: `public/sprites/measure-block.webp`

```
a single small square wooden toy block, front view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

## P2 · Serviravimas: po vieną (G10) (3)

Stalo daiktai, vaizdas iš viršaus. Naudojama: G10 Stalo serviravimas.

### 1. `table-plate` — lėkštė

Failas: `public/sprites/table-plate.webp`

```
an empty round white plate, top-down view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 2. `table-fork` — šakutė

Failas: `public/sprites/table-fork.webp`

```
a fork lying vertically, top-down view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 3. `table-cup` — puodelis

Failas: `public/sprites/table-cup.webp`

```
a small cup with a handle, top-down view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

## P3 · Pasaulis „Gyvūnai“ (10)

Founderio sprendimas (2026-11-28): vaikas renkasi pasaulį. Papildo esamus katiną, šunį, antį, žuvį, boružę. Naudojama: visi skaičiavimo tipai (vietoj vaisių).

### 1. `animal-rabbit` — zuikis

Failas: `public/sprites/animal-rabbit.webp`

```
a friendly white rabbit sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 2. `animal-bear` — meška

Failas: `public/sprites/animal-bear.webp`

```
a friendly brown bear sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 3. `animal-frog` — varlė

Failas: `public/sprites/animal-frog.webp`

```
a friendly green frog sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 4. `animal-chick` — viščiukas

Failas: `public/sprites/animal-chick.webp`

```
a fluffy yellow chick. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 5. `animal-pig` — paršiukas

Failas: `public/sprites/animal-pig.webp`

```
a friendly pink pig standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 6. `animal-cow` — karvė

Failas: `public/sprites/animal-cow.webp`

```
a friendly black and white cow standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 7. `animal-horse` — arklys

Failas: `public/sprites/animal-horse.webp`

```
a friendly brown horse standing, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 8. `animal-owl` — pelėda

Failas: `public/sprites/animal-owl.webp`

```
a friendly brown owl with big round eyes. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 9. `animal-hedgehog` — ežiukas

Failas: `public/sprites/animal-hedgehog.webp`

```
a friendly hedgehog walking, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 10. `animal-fox` — lapė

Failas: `public/sprites/animal-fox.webp`

```
a friendly orange fox sitting. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

## P3 · Pasaulis „Dinozaurai“ (10)

Draugiški, be aštrių dantų (`style.json` taisyklės). Naudojama: visi skaičiavimo tipai (vietoj vaisių).

### 1. `dino-trex` — tiranozauras

Failas: `public/sprites/dino-trex.webp`

```
a friendly green tyrannosaurus rex, side view, mouth closed and smiling. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 2. `dino-triceratops` — triceratopsas

Failas: `public/sprites/dino-triceratops.webp`

```
a friendly orange triceratops, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 3. `dino-stegosaurus` — stegozauras

Failas: `public/sprites/dino-stegosaurus.webp`

```
a friendly purple stegosaurus with back plates, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 4. `dino-longneck` — ilgakaklis (brachiozauras)

Failas: `public/sprites/dino-longneck.webp`

```
a friendly blue long-necked brachiosaurus, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 5. `dino-pterodactyl` — pterodaktilis

Failas: `public/sprites/dino-pterodactyl.webp`

```
a friendly flying pterodactyl with open wings. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 6. `dino-ankylosaurus` — ankilozauras

Failas: `public/sprites/dino-ankylosaurus.webp`

```
a friendly yellow ankylosaurus with a club tail, side view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 7. `dino-baby` — dinozauriukas iš kiaušinio

Failas: `public/sprites/dino-baby.webp`

```
a cute baby dinosaur hatching from a cracked egg. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 8. `dino-egg` — dinozauro kiaušinis

Failas: `public/sprites/dino-egg.webp`

```
a large spotted dinosaur egg. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 9. `dino-volcano` — ugnikalnis

Failas: `public/sprites/dino-volcano.webp`

```
a small friendly volcano with a little puff of smoke. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```

### 10. `dino-footprint` — pėdsakas

Failas: `public/sprites/dino-footprint.webp`

```
a single three-toed dinosaur footprint, top-down view. Cute children's picture-book illustration, flat vector style with soft rounded shapes, thick clean dark outlines, bright cheerful saturated colors, simple subtle shading, centered single object, front view, no text, no letters, no numbers, no background, isolated on transparent background, friendly and simple enough for a 5-year-old to recognize instantly
```
