/**
 * „Dėlionė iš figūrų“ (tangramas) — figūrų geometrija ir siluetai. Gryni duomenys, be React.
 *
 * Koordinatės — vienetų tinklelyje (x → dešinėn, y → žemyn). Figūra pasukama tik 90° žingsniais
 * (`rot` 0–3, pagal laikrodžio rodyklę) — 5-mečiui 45° pasukimas per sunkus, o tinklelyje viskas tikslu.
 * Vieta (`x`, `y`) — pasuktos figūros kairysis viršutinis kampas.
 */

export type TanShape = 'sq' | 'sq2' | 'rect' | 'tri' | 'tri2' | 'roof' | 'para';
export type TanRot = 0 | 1 | 2 | 3;
export type Pt = readonly [number, number];

/** Figūros be pasukimo. Trikampis ◣ (status kampas apačioje kairėje), stogas ▲, lygiagretainis ▱. */
const BASE: Record<TanShape, Pt[]> = {
  sq: [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ],
  sq2: [
    [0, 0],
    [2, 0],
    [2, 2],
    [0, 2],
  ],
  rect: [
    [0, 0],
    [2, 0],
    [2, 1],
    [0, 1],
  ],
  tri: [
    [0, 0],
    [0, 1],
    [1, 1],
  ],
  tri2: [
    [0, 0],
    [0, 2],
    [2, 2],
  ],
  roof: [
    [0, 1],
    [1, 0],
    [2, 1],
  ],
  para: [
    [1, 0],
    [2, 0],
    [1, 1],
    [0, 1],
  ],
};
export const TAN_SHAPES = Object.keys(BASE) as TanShape[];

const minOf = (pts: readonly Pt[]): Pt => [
  Math.min(...pts.map((p) => p[0])),
  Math.min(...pts.map((p) => p[1])),
];

/** Pasukta `rot` kartų po 90° (pagal laikrodžio rodyklę ekrane) ir pastumta į (0, 0). */
export function shapePoints(shape: TanShape, rot: TanRot): Pt[] {
  let pts: Pt[] = BASE[shape];
  for (let i = 0; i < rot; i++) {
    pts = pts.map(([x, y]) => [-y, x] as const);
  }
  const [mx, my] = minOf(pts);
  return pts.map(([x, y]) => [x - mx + 0, y - my + 0] as const);
}

export const placedPoints = (shape: TanShape, rot: TanRot, x: number, y: number): Pt[] =>
  shapePoints(shape, rot).map(([px, py]) => [px + x, py + y] as const);

/** Pasuktos figūros plotis ir aukštis. */
export function shapeSize(shape: TanShape, rot: TanRot): { w: number; h: number } {
  const pts = shapePoints(shape, rot);
  return {
    w: Math.max(...pts.map((p) => p[0])),
    h: Math.max(...pts.map((p) => p[1])),
  };
}

const r6 = (v: number) => Math.round(v * 1e6) / 1e6;
/** Figūros forma su pasukimu: du (figūra, pasukimas) tinka vienas kitam ⇔ raktai lygūs (simetrija — savaime). */
const keyCache = new Map<string, string>();
export const fitKey = (shape: TanShape, rot: TanRot): string => {
  const id = `${shape}${rot}`;
  let k = keyCache.get(id);
  if (k === undefined) {
    k = shapePoints(shape, rot)
      .map(([x, y]) => `${r6(x)},${r6(y)}`)
      .toSorted()
      .join(' ');
    keyCache.set(id, k);
  }
  return k;
};

// ─── Atomai: siluetas kaip mažų trikampių rinkinys ──────────────────────────────

/**
 * Visos figūros stovi ant ½ vieneto tinklelio, o jų kraštai — tinklelio linijos arba ½ langelio įstrižainės.
 * Todėl kiekvieną ½ langelį padalinus abiem įstrižainėmis į 4 trikampius („atomus“), bet kuri figūra yra tiksliai
 * kelių atomų sąjunga. Figūra = bitų kaukė (`bigint`); dėlionė = tikslus atomų padengimas (engine/tangram.ts).
 */
const maskCache = new Map<string, bigint>();
export function atomMask(pts: readonly Pt[], w: number, h: number): bigint {
  const id = `${w}x${h}:${pts.join(' ')}`;
  const cached = maskCache.get(id);
  if (cached !== undefined) {
    return cached;
  }
  const cols = Math.round(w * 2);
  const rows = Math.round(h * 2);
  // tik langeliai figūros ribose
  const [minX, minY] = minOf(pts);
  const maxX = Math.max(...pts.map((p) => p[0]));
  const maxY = Math.max(...pts.map((p) => p[1]));
  let mask = 0n;
  for (let cy = Math.max(0, Math.floor(minY * 2)); cy < Math.min(rows, Math.ceil(maxY * 2)); cy++) {
    for (
      let cx = Math.max(0, Math.floor(minX * 2));
      cx < Math.min(cols, Math.ceil(maxX * 2));
      cx++
    ) {
      const x0 = cx / 2;
      const y0 = cy / 2;
      // viršus, dešinė, apačia, kairė — trikampių centrai
      const cs: Pt[] = [
        [x0 + 0.25, y0 + 1 / 12],
        [x0 + 0.5 - 1 / 12, y0 + 0.25],
        [x0 + 0.25, y0 + 0.5 - 1 / 12],
        [x0 + 1 / 12, y0 + 0.25],
      ];
      cs.forEach((c, k) => {
        if (pointInPolygon(c, pts)) {
          mask |= 1n << BigInt((cy * cols + cx) * 4 + k);
        }
      });
    }
  }
  maskCache.set(id, mask);
  return mask;
}

/** Ar taškas viduje (atomų centrai niekada nebūna ant krašto). */
function pointInPolygon(p: Pt, pts: readonly Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i]!;
    const [xj, yj] = pts[j]!;
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

export type Placement = { x: number; y: number; rot: TanRot; mask: bigint };
const placeCache = new Map<string, Placement[]>();
/** Visos figūros padėtys (½ tinklelyje, visi pasukimai) `w`×`h` lentoje. */
export function allPlacements(shape: TanShape, w: number, h: number): Placement[] {
  const id = `${shape}:${w}x${h}`;
  const cached = placeCache.get(id);
  if (cached) {
    return cached;
  }
  const out: Placement[] = [];
  for (const rot of distinctRots(shape)) {
    const size = shapeSize(shape, rot);
    for (let y = 0; y <= h - size.h + 1e-9; y += 0.5) {
      for (let x = 0; x <= w - size.w + 1e-9; x += 0.5) {
        out.push({ x, y, rot, mask: atomMask(placedPoints(shape, rot, x, y), w, h) });
      }
    }
  }
  placeCache.set(id, out);
  return out;
}

/** Ar figūrą kaip nors pasukus ji tinka į vietą (ta pati „rūšis“, nepriklausomai nuo pasukimo). */
export const sameClass = (a: TanShape, b: TanShape): boolean =>
  ([0, 1, 2, 3] as TanRot[]).some((r) => fitKey(a, r) === fitKey(b, 0));

/** Kiek skirtingų padėčių turi figūra (kvadratas — 1, stačiakampis — 2, trikampis — 4). */
export const distinctRots = (shape: TanShape): TanRot[] => {
  const seen = new Set<string>();
  return ([0, 1, 2, 3] as TanRot[]).filter((r) => {
    const k = fitKey(shape, r);
    if (seen.has(k)) {
      return false;
    }
    seen.add(k);
    return true;
  });
};

// ─── Siluetai ─────────────────────────────────────────────────────────────────

export type SlotDef = { shape: TanShape; rot: TanRot; x: number; y: number };
export type Silhouette = {
  id: string;
  /** „Tai namas!“ */
  nom: string;
  /** „Sudėliok namą …“ */
  acc: string;
  /** stambiausios dalys; lygiai jas skaido (`SPLITS`) */
  slots: SlotDef[];
};

const s = (shape: TanShape, rot: TanRot, x: number, y: number): SlotDef => ({ shape, rot, x, y });

/**
 * Siluetai iš stambių dalių. Kiekvienas — atpažįstamas 5-mečiui daiktas; dalys nepersidengia ir liečiasi
 * (tests/tangram.test.ts). Daugiau dalių gaunama skaidant (`splitSlot`) — tas pats paveikslėlis gali būti ir
 * ★ (2 dalys), ir ★★★★★ (7 dalys).
 */
export const SILHOUETTES: Silhouette[] = [
  { id: 'house', nom: 'namas', acc: 'namą', slots: [s('roof', 0, 0, 0), s('sq2', 0, 0, 1)] },
  { id: 'tree', nom: 'medis', acc: 'medį', slots: [s('sq2', 0, 0, 0), s('rect', 1, 0.5, 2)] },
  { id: 'mushroom', nom: 'grybas', acc: 'grybą', slots: [s('roof', 0, 0, 0), s('sq', 0, 0.5, 1)] },
  {
    id: 'arrow',
    nom: 'rodyklė',
    acc: 'rodyklę',
    slots: [s('rect', 0, 0, 0.5), s('roof', 1, 2, 0)],
  },
  {
    id: 'fir',
    nom: 'eglutė',
    acc: 'eglutę',
    slots: [s('tri2', 3, 0, 0), s('tri2', 0, 2, 0), s('sq', 0, 1.5, 2)],
  },
  {
    id: 'fish',
    nom: 'žuvis',
    acc: 'žuvį',
    slots: [s('roof', 0, 0, 0), s('roof', 2, 0, 1), s('roof', 3, 2, 0)],
  },
  {
    id: 'cat',
    nom: 'katė',
    acc: 'katę',
    slots: [s('tri', 0, 0, 0), s('tri', 3, 2, 0), s('sq2', 0, 0, 1), s('rect', 1, 2, 1)],
  },
  {
    id: 'bird',
    nom: 'paukštis',
    acc: 'paukštį',
    slots: [s('tri2', 3, 0, 0), s('sq', 0, 2, 0), s('tri', 1, 3, 0)],
  },
  {
    id: 'truck',
    nom: 'sunkvežimis',
    acc: 'sunkvežimį',
    slots: [s('sq2', 0, 0, 0), s('tri', 0, 2, 0), s('sq', 0, 2, 1)],
  },
  {
    id: 'flag',
    nom: 'vėliava',
    acc: 'vėliavą',
    slots: [s('rect', 1, 0, 0), s('rect', 1, 0, 2), s('roof', 1, 1, 0)],
  },
  {
    id: 'boat',
    nom: 'laivas',
    acc: 'laivą',
    slots: [s('tri2', 0, 1, 0), s('tri', 2, 0, 2), s('rect', 0, 1, 2), s('tri', 1, 3, 2)],
  },
  {
    id: 'rocket',
    nom: 'raketa',
    acc: 'raketą',
    slots: [s('roof', 0, 1, 0), s('sq2', 0, 1, 1), s('tri', 3, 0, 2), s('tri', 0, 3, 2)],
  },
  {
    id: 'castle',
    nom: 'pilis',
    acc: 'pilį',
    slots: [s('sq', 0, 0, 0), s('sq', 0, 2, 0), s('sq2', 0, 0, 1), s('rect', 1, 2, 1)],
  },
  {
    id: 'train',
    nom: 'traukinys',
    acc: 'traukinį',
    slots: [s('sq', 0, 0, 0), s('rect', 0, 0, 1), s('rect', 0, 2, 1), s('tri', 1, 4, 1)],
  },
  {
    id: 'flower',
    nom: 'gėlė',
    acc: 'gėlę',
    slots: [s('roof', 0, 0, 0), s('roof', 2, 0, 1), s('rect', 1, 0.5, 2), s('tri', 0, 1.5, 2.5)],
  },
  {
    id: 'dog',
    nom: 'šuo',
    acc: 'šunį',
    slots: [
      s('rect', 0, 0, 1),
      s('sq', 0, 1.5, 0),
      s('tri', 1, 2.5, 0),
      s('tri', 1, 0, 2),
      s('tri', 2, 1, 2),
    ],
  },
  {
    id: 'robot',
    nom: 'robotas',
    acc: 'robotą',
    slots: [
      s('sq', 0, 1.5, 0),
      s('sq2', 0, 1, 1),
      s('sq', 0, 0, 1),
      s('sq', 0, 3, 1),
      s('sq', 0, 1, 3),
      s('sq', 0, 2, 3),
    ],
  },
  {
    id: 'plane',
    nom: 'lėktuvas',
    acc: 'lėktuvą',
    slots: [
      s('rect', 0, 0, 1),
      s('rect', 0, 2, 1),
      s('tri', 1, 4, 1),
      s('tri', 3, 2, 0),
      s('tri', 2, 2, 2),
      s('tri', 3, 0, 0),
    ],
  },
];

// ─── Skaidymas ────────────────────────────────────────────────────────────────

/**
 * Kaip stambią dalį perskelti į mažesnes (vietinėse koordinatėse, kai dalis nepasukta).
 * `tan` — skaidymas į „tangramo“ dalis (trikampiai, lygiagretainis); be jo — paprasti (kvadratai, stačiakampiai).
 */
export const SPLITS: Partial<Record<TanShape, { tan: boolean; parts: SlotDef[] }[]>> = {
  sq2: [
    { tan: false, parts: [s('rect', 0, 0, 0), s('rect', 0, 0, 1)] },
    { tan: false, parts: [s('rect', 1, 0, 0), s('rect', 1, 1, 0)] },
    { tan: true, parts: [s('tri2', 1, 0, 0), s('tri2', 3, 0, 0)] },
    { tan: true, parts: [s('tri2', 0, 0, 0), s('tri2', 2, 0, 0)] },
  ],
  rect: [
    { tan: false, parts: [s('sq', 0, 0, 0), s('sq', 0, 1, 0)] },
    { tan: true, parts: [s('tri', 1, 0, 0), s('para', 0, 0, 0), s('tri', 3, 1, 0)] },
  ],
  roof: [{ tan: true, parts: [s('tri', 3, 0, 0), s('tri', 0, 1, 0)] }],
  tri2: [{ tan: true, parts: [s('tri', 0, 0, 0), s('sq', 0, 0, 1), s('tri', 0, 1, 1)] }],
};

/** Dalis → jos skaidymo dalys silueto koordinatėse (pasukimas ir vieta perskaičiuojami). */
export function splitSlot(slot: SlotDef, parts: readonly SlotDef[]): SlotDef[] {
  // vietinis taškas → silueto taškas: pasukti kaip tėvą, pastumti į tėvo vietą
  let base: Pt[] = BASE[slot.shape];
  for (let i = 0; i < slot.rot; i++) {
    base = base.map(([x, y]) => [-y, x] as const);
  }
  const [mx, my] = minOf(base);
  const toAbs = ([x, y]: Pt): Pt => {
    let p: Pt = [x, y];
    for (let i = 0; i < slot.rot; i++) {
      p = [-p[1], p[0]];
    }
    return [p[0] - mx + slot.x, p[1] - my + slot.y];
  };
  return parts.map((c) => {
    const abs = placedPoints(c.shape, c.rot, c.x, c.y).map(toAbs);
    const [x, y] = minOf(abs);
    return { shape: c.shape, rot: ((c.rot + slot.rot) % 4) as TanRot, x: r6(x), y: r6(y) };
  });
}

// ─── Geometrija testams ir UI (taškas viduje, plotas) ──────────────────────────

export function polygonArea(pts: readonly Pt[]): number {
  let a = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i]!;
    const [x2, y2] = pts[(i + 1) % pts.length]!;
    a += x1 * y2 - x2 * y1;
  }
  return Math.abs(a) / 2;
}

/** Atstumas nuo taško iki daugiakampio (0 — viduje). Visos figūros iškilos. */
export function distanceToPolygon(p: Pt, pts: readonly Pt[]): number {
  let inside = false;
  let best = Infinity;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i]!;
    const [xj, yj] = pts[j]!;
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
    const dx = xj - xi;
    const dy = yj - yi;
    const t = Math.max(0, Math.min(1, ((p[0] - xi) * dx + (p[1] - yi) * dy) / (dx * dx + dy * dy)));
    best = Math.min(best, Math.hypot(p[0] - (xi + t * dx), p[1] - (yi + t * dy)));
  }
  return inside ? 0 : best;
}

export const centroid = (pts: readonly Pt[]): Pt => [
  pts.reduce((a, p) => a + p[0], 0) / pts.length,
  pts.reduce((a, p) => a + p[1], 0) / pts.length,
];
