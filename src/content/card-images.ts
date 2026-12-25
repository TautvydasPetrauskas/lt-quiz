/**
 * Temų kortelių paveikslėliai (temų ekranas). Failas: `public/sprites/card-<id>.webp`, id = temos id
 * (`TOPICS`, `NEW_TOPICS`) arba `piesti`. Kol failo nėra — kortelėje rodoma dabartinė emoji / SVG ikona.
 *
 * Kortelei galima keli daiktai vienoje scenoje (founderis 2026-11-29), bet be teksto ir skaičių.
 * Prompt'ai ir sąrašas — `pnpm images:prompts` → `assets/prompts/sprites.json` + `docs/product/10-paveiksleliai.md`.
 */
export const CARD_IMAGES: Record<string, string> = {
  // temos
  skaiciai: 'a colorful wooden toy abacus with round beads',
  'sudetis-atimtis': 'two small groups of red apples coming together on a table',
  'formos-desningumai': 'a yellow triangle, a blue cube and a red ball toy blocks together',
  misrus: 'a toy box overflowing with a star, a heart, a ball and a toy car',
  kartojimas: 'a cute owl wearing round glasses reading an open picture book',
  piesti: 'a painter palette with a brush and colorful crayons',
  iskyla:
    'a picnic blanket on a green meadow with a wicker basket, apples and a cookie, a cute cat and a dog sitting on it',
  'kas-priekyje':
    'a red winter hat, a blue mitten and a striped scarf lying on top of each other, overlapping',
  uzdek:
    'two transparent plastic cards stacked on top of each other, one with a red circle and one with a blue star',
  'kuno-dalys': 'a cute smiling child waving, pointing at own nose',
  'kas-cia': 'a cute hedgehog, an owl and a fox peeking out from behind a tree in a forest',
  'koks-paukstis':
    'three different birds sitting on one branch: a red-breasted bullfinch, a yellow-black tit and a black-white magpie',
  'vandens-gyvunai':
    'under water: a friendly fish, an orange octopus and a red crab on the sandy bottom with seaweed',
  vabzdziai: 'a ladybug, a bee and a butterfly around a big daisy flower, a snail on a leaf below',
  'kur-gyvena':
    'a red farm barn on the left and a green forest on the right with a small pond between them',
  'kaip-ziemoja':
    'a sleeping bear in a snowy den and a little bird at a bird feeder in the snow, storks flying away in the sky',
  'kieno-vaikas': 'a cow with a small calf standing next to each other on green grass',
  'koks-medis':
    'three different trees side by side: a spruce, a white birch and an apple tree with red apples',
  'kuo-keliausi':
    'a red airplane in the sky, a yellow bus on a road and a white sailboat on blue water',
  'gyva-negyva': 'a small green sprout growing next to a grey stone and a red toy ball',
  'metu-laikai':
    'one tree shown in four parts: spring blossoms, green summer leaves, orange autumn leaves and snowy winter branches',
  kopijuok:
    'two small square grids side by side, the left one with a few colored squares and the right one being colored the same way with a crayon',
  jausmai:
    'four small round cartoon faces in a two by two grid: a happy smiling one, a sad one with a tear, an angry one with frowning brows and a surprised one with an open round mouth',
  priesingybes:
    'a big friendly elephant standing next to a tiny cute mouse, both smiling, showing big versus small',
  skesta:
    'a clear glass bowl of water with a small toy boat and a leaf floating on top and a grey stone lying on the bottom',
  'kur-ismesti':
    'four small colorful recycling bins in a row, blue, yellow, green and brown, with a newspaper, a plastic bottle and a glass jar next to them',
  'kubas-rutulys': 'a colorful toy cube block and a shiny round ball side by side, simple and bold',
  'kas-ka-dirba':
    'a friendly firefighter, a woman doctor and a chef standing side by side and smiling, simple and bold',
  'diena-naktis':
    'a round picture split in half: left half a sunny blue day sky with a smiling sun, right half a dark night sky with a crescent moon and stars',
  misles:
    'a curious child with a finger on the chin thinking, a big question mark cloud above with a hidden animal silhouette',
  iskylautojai:
    'a simple picture chart: three columns of stacked fruit, apples, pears and bananas, of different heights standing on one line',
  sveika:
    'a basket of fresh apples, carrots and bananas next to a small cupcake, and a bar of soap with bubbles',
  klausyk:
    'a happy hare with big ears listening carefully, holding an apple, with small sound waves near its ear',
  robotukas:
    'a cute small friendly toy robot standing on a square board grid, with a golden star a few squares away and a row of chunky arrow cards below',
  'sniego-seniai': 'three small cute snowmen standing in a row in the snow',
  spalvink:
    'a coloring page of a simple apple half colored in red with a red crayon lying next to it',
  lobis:
    'a cute teddy bear holding a magnifying glass next to a small open wooden treasure chest with a golden star inside',
  // naujos užduotys (kiekviena — sava kortelė)
  raides: 'a stack of colorful wooden toy blocks next to an open picture book',
  pasaulis:
    'a cheerful globe of the Earth with a small fox, a tree and a Lithuanian flag around it',
  'rask-raide': 'a magnifying glass over colorful wooden toy blocks',
  'raidziu-labirintas':
    'a cute ant walking along a path of colorful wooden toy blocks toward a picnic basket',
  'pirmoji-raide': 'a cute cat sitting next to colorful wooden toy blocks',
  'trukstama-raide':
    'a row of blank colorful wooden toy blocks with one block missing in the middle, a cute cat holding the missing block',
  skiemenys: 'two colorful wooden toy blocks side by side, joined like train cars',
  'sudek-zodi': 'two colorful puzzle pieces joining together next to a cute cat',
  perskaityk: 'an open colorful picture book with a cute cat on the page',
  'taskas-klaustukas':
    'a cute puppy looking curiously at a big friendly question-mark-shaped balloon and a small round dot balloon',
  'iki-simto':
    'a cute smiling owl holding a small chalk slate board next to a stack of colorful wooden counting blocks',
  'du-budai':
    'a small red toy car with two neat piles of play money next to it: one big blank green banknote, and two small blank coins with a blank blue banknote',
  'kur-vardas':
    'a cute puppy wearing a round blank name tag on its collar, sitting next to a small blank notebook',
  laikas:
    'a round red alarm clock with two bells standing next to a small blank digital clock, a tiny sun and moon above them',
  zenklai:
    'a cute crocodile with its mouth wide open facing a big pile of red apples, next to a small pile of two apples',
  'sudeliok-sakini':
    'a cute little bear stacking a row of colorful blank wooden blocks in a line, like a train of blocks',
  uzdavinys: 'a wicker basket full of red apples with a few apples next to it on the ground',
  balses:
    'a cute little bird singing happily with its beak open, sitting next to one red round box and one blue round box',
  seka: 'a cute frog jumping along a row of round lily pads in a pond, each next pad a little further away',
  simtalente:
    'a small colorful square grid board of ten by ten blank tiles with one tile lifted up by a cute smiling owl',
  'trumpi-sakiniai': 'a cute cat sleeping on top of a small wooden bed with a blue blanket',
  'kas-turi-kamuoli': 'a cute cat handing a red ball to a happy puppy',
  'skaityk-paspausk': 'a small wooden sign with blank letters next to two cute red mushrooms',
  'kur-padeti': 'a small wooden chair with a red ball on the seat and a teddy bear under it',
  simetrija:
    'a cute butterfly with perfectly matching left and right wings next to two small towers of colorful toy cubes',
  delione:
    'a simple toy house built from flat colorful wooden shapes: a red triangle roof on a blue square, a green triangle lying next to it',
  'kur-suklydo': 'a row of colorful toy blocks with a magnifying glass over one odd block',
  'kas-po-ko': 'three little picture cards in a row: an egg, a hatching chick, a fluffy chick',
  laikrodis: 'a cheerful round red alarm clock with two bells on top',
  'savaites-dienos':
    'a cute toy train with seven small wagons in rainbow colors (red, orange, yellow, green, light blue, blue, purple), no numbers or letters',
  'kas-dingo':
    'a cute cat lifting the corner of a blue blanket, peeking at a ball, an apple and a teddy bear underneath',
  varlyte: 'a cute green frog jumping in an arc over round stepping stones',
  poros: 'two playing cards with dots leaning on each other like friends',
  parduotuve:
    'a small friendly market stall with a striped awning, sweets and a few coins on the counter',
  'ka-nupirksi': 'an open red coin purse with a few copper coins and a lollipop next to it',
  'sujunk-taskus': 'a pencil drawing a star by connecting dots, no numbers',
  labirintas: 'a cute ant walking through a simple maze toward a picnic basket',
  'idek-tiek': 'a small cute house with apples visible in its open windows',
  kelintas: 'a cute toy steam train with three colorful wagons, an animal in each wagon',
  meskiukai:
    'three teddy bears of clearly different sizes standing in a row: small, medium and big',
  seselis: 'a cute cat sitting next to its black silhouette shadow',
  uzdaviniai: 'a red toy car and a wrapped gift box',
  'kiek-bus': 'a hand putting one more apple into a small basket of apples',
  // 1 klasė (2026-12-18)
  'kur-tieseje':
    'a cute green frog sitting on a simple ruler-like line with evenly spaced marks, no numbers',
};

export const cardImageSrc = (id: string) => `/sprites/card-${id}.webp`;

/**
 * Didelės iliustracijos užduotims (ne kortelės, ne objektai skaičiavimui). Failas: `public/sprites/ill-<id>.webp`.
 * „Kūno dalys“ (founderis 2026-12-20: „reikės geresnių images“): ant iliustracijos — nematomos spaudžiamos vietos
 * (`content/body.ts` `BODY_HOTSPOTS`, sudedamos pagal sugeneruotą paveikslėlį). Kol jo nėra — piešta SVG figūra.
 */
export const ILLUSTRATIONS: Record<string, string> = {
  'kuno-dalys':
    'a cute smiling child standing straight and facing forward, full body from head to feet, arms held slightly away from the body with open palms facing forward, legs slightly apart, short brown hair, light blue short-sleeved t-shirt, blue trousers, red shoes; eyes, nose, mouth, ears, cheeks, neck, elbows, knees and feet clearly visible and separate',
};
