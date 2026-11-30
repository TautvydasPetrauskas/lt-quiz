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
    imageSubject: 'a yellow duckling',
    category: 'gyvūnai',
    color: 'yellow',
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
