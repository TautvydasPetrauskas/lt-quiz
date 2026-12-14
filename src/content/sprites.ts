import type { NounForms } from '@/engine/lt';

/**
 * Sprite'ai — pavieniai objektai, kuriuos generatoriai kartoja N kartų (skaičiavimui, sudėčiai ir t.t.).
 * Kiekvienam: LT daiktavardžio formos (TTS ir tekstams) + paveikslėlio prompt'o subjektas.
 *
 * Failas: public/sprites/<id>.webp (512×512, permatomas fonas). Prompt'ai: assets/prompts/sprites.json.
 * Naujas sprite'as → /new-sprite komanda (prideda čia + prompt'ą + sugeneruoja audio frazes).
 */
export type SpriteId = keyof typeof SPRITES;

export type Sprite = {
  id: string;
  noun: NounForms;
  /** Anglų kalba — paveikslėlių modeliams tiksliau. */
  imageSubject: string;
  /** Kategorija rūšiavimo užduotims. */
  category: 'vaisiai' | 'gyvūnai' | 'žaislai' | 'gamta' | 'transportas' | 'namai';
  /**
   * Tik pasakų / scenų užduotims („Kam kuris tinka?“) — NE skaičiavimui, rūšiavimui ir pan.
   * Neįtraukiami į `SPRITE_IDS`.
   */
  story?: true;
  /** Kad būtų galima sakyti „Kiek raudonų obuolių?“ vėliau — kol kas nenaudojama. */
  color?: ColorId;
};

export const SPRITES = {
  apple: {
    id: 'apple',
    noun: {
      gender: 'm',
      nomSg: 'obuolys',
      nomPl: 'obuoliai',
      genPl: 'obuolių',
      accSg: 'obuolį',
      accPl: 'obuolius',
    },
    imageSubject: 'a red apple',
    category: 'vaisiai',
    color: 'red',
  },
  pear: {
    id: 'pear',
    noun: {
      gender: 'f',
      nomSg: 'kriaušė',
      nomPl: 'kriaušės',
      genPl: 'kriaušių',
      accSg: 'kriaušę',
      accPl: 'kriaušes',
    },
    imageSubject: 'a green pear',
    category: 'vaisiai',
    color: 'green',
  },
  banana: {
    id: 'banana',
    noun: {
      gender: 'm',
      nomSg: 'bananas',
      nomPl: 'bananai',
      genPl: 'bananų',
      accSg: 'bananą',
      accPl: 'bananus',
    },
    imageSubject: 'a yellow banana',
    category: 'vaisiai',
    color: 'yellow',
  },
  strawberry: {
    id: 'strawberry',
    noun: {
      gender: 'f',
      nomSg: 'braškė',
      nomPl: 'braškės',
      genPl: 'braškių',
      accSg: 'braškę',
      accPl: 'braškes',
    },
    imageSubject: 'a strawberry',
    category: 'vaisiai',
    color: 'red',
  },
  cat: {
    id: 'cat',
    noun: {
      gender: 'm',
      nomSg: 'katinas',
      nomPl: 'katinai',
      genPl: 'katinų',
      accSg: 'katiną',
      accPl: 'katinus',
    },
    imageSubject: 'a sitting orange cat',
    category: 'gyvūnai',
  },
  dog: {
    id: 'dog',
    noun: {
      gender: 'm',
      nomSg: 'šuo',
      nomPl: 'šunys',
      genPl: 'šunų',
      accSg: 'šunį',
      accPl: 'šunis',
    },
    imageSubject: 'a sitting brown puppy',
    category: 'gyvūnai',
  },
  duck: {
    id: 'duck',
    noun: {
      gender: 'f',
      nomSg: 'antis',
      nomPl: 'antys',
      genPl: 'ančių',
      accSg: 'antį',
      accPl: 'antis',
    },
    // suaugusi antis, ne geltonas ančiukas — kitaip vaikas mato viščiuką (2026-12-14)
    imageSubject:
      'a white duck with an orange flat beak and orange webbed feet, standing, side view',
    category: 'gyvūnai',
  },
  fish: {
    id: 'fish',
    noun: {
      gender: 'f',
      nomSg: 'žuvytė',
      nomPl: 'žuvytės',
      genPl: 'žuvyčių',
      accSg: 'žuvytę',
      accPl: 'žuvytes',
    },
    imageSubject: 'a small blue fish',
    category: 'gyvūnai',
    color: 'blue',
  },
  ladybug: {
    id: 'ladybug',
    noun: {
      gender: 'f',
      nomSg: 'boružė',
      nomPl: 'boružės',
      genPl: 'boružių',
      accSg: 'boružę',
      accPl: 'boružes',
    },
    imageSubject: 'a ladybug',
    category: 'gyvūnai',
    color: 'red',
  },
  ball: {
    id: 'ball',
    noun: {
      gender: 'm',
      nomSg: 'kamuolys',
      nomPl: 'kamuoliai',
      genPl: 'kamuolių',
      accSg: 'kamuolį',
      accPl: 'kamuolius',
    },
    imageSubject: 'a colorful beach ball',
    category: 'žaislai',
  },
  balloon: {
    id: 'balloon',
    noun: {
      gender: 'm',
      nomSg: 'balionas',
      nomPl: 'balionai',
      genPl: 'balionų',
      accSg: 'balioną',
      accPl: 'balionus',
    },
    imageSubject: 'a red balloon with a string',
    category: 'žaislai',
    color: 'red',
  },
  car: {
    id: 'car',
    noun: {
      gender: 'f',
      nomSg: 'mašinėlė',
      nomPl: 'mašinėlės',
      genPl: 'mašinėlių',
      accSg: 'mašinėlę',
      accPl: 'mašinėles',
    },
    imageSubject: 'a small blue toy car',
    category: 'transportas',
    color: 'blue',
  },
  star: {
    id: 'star',
    noun: {
      gender: 'f',
      nomSg: 'žvaigždutė',
      nomPl: 'žvaigždutės',
      genPl: 'žvaigždučių',
      accSg: 'žvaigždutę',
      accPl: 'žvaigždutes',
    },
    imageSubject: 'a yellow star',
    category: 'gamta',
    color: 'yellow',
  },
  flower: {
    id: 'flower',
    noun: {
      gender: 'f',
      nomSg: 'gėlytė',
      nomPl: 'gėlytės',
      genPl: 'gėlyčių',
      accSg: 'gėlytę',
      accPl: 'gėlytes',
    },
    imageSubject: 'a pink daisy flower',
    category: 'gamta',
  },
  mushroom: {
    id: 'mushroom',
    noun: {
      gender: 'm',
      nomSg: 'grybas',
      nomPl: 'grybai',
      genPl: 'grybų',
      accSg: 'grybą',
      accPl: 'grybus',
    },
    imageSubject: 'a red fly agaric mushroom with white dots',
    category: 'gamta',
    color: 'red',
  },
  leaf: {
    id: 'leaf',
    noun: {
      gender: 'm',
      nomSg: 'lapas',
      nomPl: 'lapai',
      genPl: 'lapų',
      accSg: 'lapą',
      accPl: 'lapus',
    },
    imageSubject: 'an orange autumn maple leaf',
    category: 'gamta',
  },
  // ─── Parduotuvė / dalinimas — story: ne skaičiavimui ───
  lollipop: {
    id: 'lollipop',
    noun: {
      gender: 'm',
      nomSg: 'ledinukas',
      nomPl: 'ledinukai',
      genPl: 'ledinukų',
      accSg: 'ledinuką',
      accPl: 'ledinukus',
    },
    imageSubject: 'a round swirly lollipop on a stick',
    category: 'namai',
    story: true,
  },
  cupcake: {
    id: 'cupcake',
    noun: {
      gender: 'm',
      nomSg: 'keksiukas',
      nomPl: 'keksiukai',
      genPl: 'keksiukų',
      accSg: 'keksiuką',
      accPl: 'keksiukus',
    },
    imageSubject: 'a cupcake with pink frosting and a cherry',
    category: 'namai',
    story: true,
  },
  cookie: {
    id: 'cookie',
    noun: {
      gender: 'm',
      nomSg: 'sausainis',
      nomPl: 'sausainiai',
      genPl: 'sausainių',
      accSg: 'sausainį',
      accPl: 'sausainius',
    },
    imageSubject: 'a round chocolate chip cookie',
    category: 'namai',
    story: true,
  },
  candy: {
    id: 'candy',
    noun: {
      gender: 'm',
      nomSg: 'saldainis',
      nomPl: 'saldainiai',
      genPl: 'saldainių',
      accSg: 'saldainį',
      accPl: 'saldainius',
    },
    imageSubject: 'a wrapped candy with twisted ends',
    category: 'namai',
    story: true,
  },
  croissant: {
    id: 'croissant',
    noun: {
      gender: 'm',
      nomSg: 'ragelis',
      nomPl: 'rageliai',
      genPl: 'ragelių',
      accSg: 'ragelį',
      accPl: 'ragelius',
    },
    imageSubject: 'a golden croissant',
    category: 'namai',
    story: true,
  },
  // ─── Pasaka „Trys meškiukai“ („Kam kuris tinka?“) — story: ne skaičiavimui ───
  teddy: {
    id: 'teddy',
    noun: {
      gender: 'm',
      nomSg: 'meškiukas',
      nomPl: 'meškiukai',
      genPl: 'meškiukų',
      accSg: 'meškiuką',
      accPl: 'meškiukus',
    },
    imageSubject: 'a friendly brown teddy bear sitting, facing front',
    category: 'žaislai',
    story: true,
  },
  bed: {
    id: 'bed',
    noun: {
      gender: 'f',
      nomSg: 'lovytė',
      nomPl: 'lovytės',
      genPl: 'lovyčių',
      accSg: 'lovytę',
      accPl: 'lovytes',
    },
    imageSubject: 'a small wooden bed with a pillow and blanket, side view',
    category: 'namai',
    story: true,
  },
  chair: {
    id: 'chair',
    noun: {
      gender: 'f',
      nomSg: 'kėdutė',
      nomPl: 'kėdutės',
      genPl: 'kėdučių',
      accSg: 'kėdutę',
      accPl: 'kėdutes',
    },
    imageSubject: 'a small wooden chair, side view',
    category: 'namai',
    story: true,
  },
  bowl: {
    id: 'bowl',
    noun: {
      gender: 'm',
      nomSg: 'dubenėlis',
      nomPl: 'dubenėliai',
      genPl: 'dubenėlių',
      accSg: 'dubenėlį',
      accPl: 'dubenėlius',
    },
    imageSubject: 'a round bowl of porridge with a spoon',
    category: 'namai',
    story: true,
  },
  // „Varlytė šokinėja“ — personažas ant skaičių tiesės (ne skaičiavimui)
  frog: {
    id: 'frog',
    noun: {
      gender: 'f',
      nomSg: 'varlytė',
      nomPl: 'varlytės',
      genPl: 'varlyčių',
      accSg: 'varlytę',
      accPl: 'varlytes',
    },
    imageSubject: 'a cheerful small green frog sitting, ready to jump, side view facing right',
    category: 'gyvūnai',
    story: true,
  },
  // ─── „Kas po ko?“ (dienos tvarka, kas iš ko užauga) — story: ne skaičiavimui ───
  alarm: {
    id: 'alarm',
    noun: {
      gender: 'm',
      nomSg: 'žadintuvas',
      nomPl: 'žadintuvai',
      genPl: 'žadintuvų',
      accSg: 'žadintuvą',
      accPl: 'žadintuvus',
    },
    imageSubject: 'a round red alarm clock ringing in the morning',
    category: 'namai',
    story: true,
  },
  kindergarten: {
    id: 'kindergarten',
    noun: {
      gender: 'm',
      nomSg: 'darželis',
      nomPl: 'darželiai',
      genPl: 'darželių',
      accSg: 'darželį',
      accPl: 'darželius',
    },
    imageSubject: 'a small colorful kindergarten building with a playground slide',
    category: 'namai',
    story: true,
  },
  egg: {
    id: 'egg',
    noun: {
      gender: 'm',
      nomSg: 'kiaušinis',
      nomPl: 'kiaušiniai',
      genPl: 'kiaušinių',
      accSg: 'kiaušinį',
      accPl: 'kiaušinius',
    },
    imageSubject: 'a white hen egg lying in straw',
    category: 'gyvūnai',
    story: true,
  },
  hatchling: {
    id: 'hatchling',
    noun: {
      gender: 'm',
      nomSg: 'išsiritęs viščiukas',
      nomPl: 'išsiritę viščiukai',
      genPl: 'išsiritusių viščiukų',
      accSg: 'išsiritusį viščiuką',
      accPl: 'išsiritusius viščiukus',
    },
    imageSubject: 'a tiny yellow chick hatching out of a cracked eggshell',
    category: 'gyvūnai',
    story: true,
  },
  chick: {
    id: 'chick',
    noun: {
      gender: 'm',
      nomSg: 'viščiukas',
      nomPl: 'viščiukai',
      genPl: 'viščiukų',
      accSg: 'viščiuką',
      accPl: 'viščiukus',
    },
    imageSubject: 'a fluffy yellow chick standing, side view',
    category: 'gyvūnai',
    story: true,
  },
  hen: {
    id: 'hen',
    noun: {
      gender: 'f',
      nomSg: 'višta',
      nomPl: 'vištos',
      genPl: 'vištų',
      accSg: 'vištą',
      accPl: 'vištas',
    },
    imageSubject: 'a brown hen standing, side view',
    category: 'gyvūnai',
    story: true,
  },
  baby: {
    id: 'baby',
    noun: {
      gender: 'm',
      nomSg: 'kūdikis',
      nomPl: 'kūdikiai',
      genPl: 'kūdikių',
      accSg: 'kūdikį',
      accPl: 'kūdikius',
    },
    imageSubject: 'a smiling baby sitting in a diaper',
    category: 'namai',
    story: true,
  },
  girl: {
    id: 'girl',
    noun: {
      gender: 'f',
      nomSg: 'mergaitė',
      nomPl: 'mergaitės',
      genPl: 'mergaičių',
      accSg: 'mergaitę',
      accPl: 'mergaites',
    },
    imageSubject: 'a smiling girl about six years old, full body',
    category: 'namai',
    story: true,
  },
  mom: {
    id: 'mom',
    noun: {
      gender: 'f',
      nomSg: 'mama',
      nomPl: 'mamos',
      genPl: 'mamų',
      accSg: 'mamą',
      accPl: 'mamas',
    },
    imageSubject: 'a smiling young woman, full body',
    category: 'namai',
    story: true,
  },
  grandma: {
    id: 'grandma',
    noun: {
      gender: 'f',
      nomSg: 'močiutė',
      nomPl: 'močiutės',
      genPl: 'močiučių',
      accSg: 'močiutę',
      accPl: 'močiutes',
    },
    imageSubject: 'a smiling grandmother with grey hair and glasses, full body',
    category: 'namai',
    story: true,
  },
  spring: {
    id: 'spring',
    noun: {
      gender: 'm',
      nomSg: 'pavasaris',
      nomPl: 'pavasariai',
      genPl: 'pavasarių',
      accSg: 'pavasarį',
      accPl: 'pavasarius',
    },
    imageSubject: 'a young tree with pink blossoms and tulips in spring',
    category: 'gamta',
    story: true,
  },
  summer: {
    id: 'summer',
    noun: {
      gender: 'f',
      nomSg: 'vasara',
      nomPl: 'vasaros',
      genPl: 'vasarų',
      accSg: 'vasarą',
      accPl: 'vasaras',
    },
    imageSubject: 'a lush green tree under a bright sun in summer',
    category: 'gamta',
    story: true,
  },
  autumn: {
    id: 'autumn',
    noun: {
      gender: 'm',
      nomSg: 'ruduo',
      nomPl: 'rudenys',
      genPl: 'rudenų',
      accSg: 'rudenį',
      accPl: 'rudenis',
    },
    imageSubject: 'a tree with orange and yellow leaves falling in autumn',
    category: 'gamta',
    story: true,
  },
  winter: {
    id: 'winter',
    noun: {
      gender: 'f',
      nomSg: 'žiema',
      nomPl: 'žiemos',
      genPl: 'žiemų',
      accSg: 'žiemą',
      accPl: 'žiemas',
    },
    imageSubject: 'a bare tree covered with snow in winter',
    category: 'gamta',
    story: true,
  },
  seed: {
    id: 'seed',
    noun: {
      gender: 'f',
      nomSg: 'sėkla',
      nomPl: 'sėklos',
      genPl: 'sėklų',
      accSg: 'sėklą',
      accPl: 'sėklas',
    },
    imageSubject: 'a single sunflower seed in a small pile of soil',
    category: 'gamta',
    story: true,
  },
  sprout: {
    id: 'sprout',
    noun: {
      gender: 'm',
      nomSg: 'daigas',
      nomPl: 'daigai',
      genPl: 'daigų',
      accSg: 'daigą',
      accPl: 'daigus',
    },
    imageSubject: 'a small green sprout with two leaves growing from soil',
    category: 'gamta',
    story: true,
  },
  sunflower: {
    id: 'sunflower',
    noun: {
      gender: 'f',
      nomSg: 'saulėgrąža',
      nomPl: 'saulėgrąžos',
      genPl: 'saulėgrąžų',
      accSg: 'saulėgrąžą',
      accPl: 'saulėgrąžas',
    },
    imageSubject: 'a tall blooming sunflower',
    category: 'gamta',
    story: true,
  },
  cloud: {
    id: 'cloud',
    noun: {
      gender: 'm',
      nomSg: 'debesis',
      nomPl: 'debesys',
      genPl: 'debesų',
      accSg: 'debesį',
      accPl: 'debesis',
    },
    imageSubject: 'a grey cloud',
    category: 'gamta',
    story: true,
  },
  rain: {
    id: 'rain',
    noun: {
      gender: 'm',
      nomSg: 'lietus',
      nomPl: 'lietūs',
      genPl: 'lietų',
      accSg: 'lietų',
      accPl: 'lietus',
    },
    imageSubject: 'a cloud with rain drops falling',
    category: 'gamta',
    story: true,
  },
  rainbow: {
    id: 'rainbow',
    noun: {
      gender: 'f',
      nomSg: 'vaivorykštė',
      nomPl: 'vaivorykštės',
      genPl: 'vaivorykščių',
      accSg: 'vaivorykštę',
      accPl: 'vaivorykštes',
    },
    imageSubject: 'a bright rainbow with small white clouds at both ends',
    category: 'gamta',
    story: true,
  },
  pie: {
    id: 'pie',
    noun: {
      gender: 'm',
      nomSg: 'pyragas',
      nomPl: 'pyragai',
      genPl: 'pyragų',
      accSg: 'pyragą',
      accPl: 'pyragus',
    },
    imageSubject: 'a golden apple pie',
    category: 'namai',
    story: true,
  },
  wheat: {
    id: 'wheat',
    noun: {
      gender: 'f',
      nomSg: 'varpa',
      nomPl: 'varpos',
      genPl: 'varpų',
      accSg: 'varpą',
      accPl: 'varpas',
    },
    imageSubject: 'a golden ear of wheat',
    category: 'gamta',
    story: true,
  },
  bread: {
    id: 'bread',
    noun: {
      gender: 'f',
      nomSg: 'duona',
      nomPl: 'duonos',
      genPl: 'duonų',
      accSg: 'duoną',
      accPl: 'duonas',
    },
    imageSubject: 'a loaf of bread',
    category: 'namai',
    story: true,
  },
  sandwich: {
    id: 'sandwich',
    noun: {
      gender: 'm',
      nomSg: 'sumuštinis',
      nomPl: 'sumuštiniai',
      genPl: 'sumuštinių',
      accSg: 'sumuštinį',
      accPl: 'sumuštinius',
    },
    imageSubject: 'an open sandwich: a slice of bread with cheese and cucumber',
    category: 'namai',
    story: true,
  },
} as const satisfies Record<string, Sprite>;

/** Objektai skaičiavimui ir kt. (be `story` — pasakų daiktų). */
export const SPRITE_IDS = (Object.keys(SPRITES) as SpriteId[]).filter(
  (id) => !(SPRITES[id] as Sprite).story,
);

/** Sprite'ai, tinkami „išnykti“ atimties animacijoje (nuskrenda, nubėga, suvalgomi…). */
export const SUBTRACT_FRIENDLY: SpriteId[] = [
  'balloon',
  'duck',
  'ladybug',
  'fish',
  'apple',
  'strawberry',
  'cat',
  'dog',
];

// ─── Spalvos ir formos ────────────────────────────────────────────────────────

export type ColorId = 'red' | 'blue' | 'green' | 'yellow' | 'orange' | 'purple';
/**
 * `label` — spalvos pavadinimas krepšelio etiketei ir balsui („Raudona.“).
 * `accPl` — galininkas dgs. pagal giminę: „Rask visus **raudonus** trikampius“ / „visas **raudonas** širdeles“.
 */
export const COLORS: Record<
  ColorId,
  { hex: string; label: string; accPl: { m: string; f: string } }
> = {
  red: { hex: '#E5484D', label: 'raudona', accPl: { m: 'raudonus', f: 'raudonas' } },
  blue: { hex: '#3E63DD', label: 'mėlyna', accPl: { m: 'mėlynus', f: 'mėlynas' } },
  green: { hex: '#30A46C', label: 'žalia', accPl: { m: 'žalius', f: 'žalias' } },
  yellow: { hex: '#F5C518', label: 'geltona', accPl: { m: 'geltonus', f: 'geltonas' } },
  orange: { hex: '#F76B15', label: 'oranžinė', accPl: { m: 'oranžinius', f: 'oranžines' } },
  purple: { hex: '#8E4EC6', label: 'violetinė', accPl: { m: 'violetinius', f: 'violetines' } },
};
export const COLOR_IDS = Object.keys(COLORS) as ColorId[];

export type ShapeId = 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'heart';
/** Formos piešiamos SVG kodu (ne paveikslėliai) — tikslios, spalvinamos, animuojamos. */
export const SHAPES: Record<ShapeId, { noun: NounForms; accusativePl: string }> = {
  circle: {
    noun: { gender: 'm', nomSg: 'skritulys', nomPl: 'skrituliai', genPl: 'skritulių' },
    accusativePl: 'skritulius',
  },
  square: {
    noun: { gender: 'm', nomSg: 'kvadratas', nomPl: 'kvadratai', genPl: 'kvadratų' },
    accusativePl: 'kvadratus',
  },
  triangle: {
    noun: { gender: 'm', nomSg: 'trikampis', nomPl: 'trikampiai', genPl: 'trikampių' },
    accusativePl: 'trikampius',
  },
  rectangle: {
    noun: { gender: 'm', nomSg: 'stačiakampis', nomPl: 'stačiakampiai', genPl: 'stačiakampių' },
    accusativePl: 'stačiakampius',
  },
  star: {
    noun: { gender: 'f', nomSg: 'žvaigždė', nomPl: 'žvaigždės', genPl: 'žvaigždžių' },
    accusativePl: 'žvaigždes',
  },
  heart: {
    noun: { gender: 'f', nomSg: 'širdelė', nomPl: 'širdelės', genPl: 'širdelių' },
    accusativePl: 'širdeles',
  },
};
export const SHAPE_IDS = Object.keys(SHAPES) as ShapeId[];
