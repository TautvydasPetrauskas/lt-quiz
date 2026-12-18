import { COLOR_IDS } from '@/content/sprites';
import {
  allPlacements,
  atomMask,
  distinctRots,
  fitKey,
  placedPoints,
  polygonArea,
  shapePoints,
  sameClass,
  SILHOUETTES,
  SPLITS,
  splitSlot,
  TAN_SHAPES,
  type Silhouette,
  type SlotDef,
  type TanRot,
  type TanShape,
} from '@/content/tangram';

import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import { canTile } from '../tangram';
import type { Generator, Interaction, Level, Task } from '../types';
import { levelParams } from './helpers';

const ID = 'tangram';

/**
 * „Dėlionė iš figūrų“ (tangramas): siluetas iš figūrų, vaikas tempia (arba paspaudžia figūrą → vietą) figūras
 * į siluetą. Vieta fiksuota (pozicija + pasukimas) — figūra „prisitraukia“, laisvo sukiojimo pirštais nėra.
 * Manipuliacija + erdvinis mąstymas: kiekvieną kartą kitas paveikslėlis ir kitaip suskaidytas.
 * Vietos (`slots`) — tik kontūrams ir pagalbai: priimamas BET KURIS sudėliojimas (engine/tangram.ts), o žingsnis,
 * po kurio likusių figūrų nebesudėtum, atmetamas — vaikas niekada neįstringa.
 *  L1 2–3 dalys, kiekvienos vietos kontūras matomas, figūros jau teisingai pasuktos — tik atpažinti formą ir dydį
 *  L2 3–4 dalys, kontūrai matomi — daugiau panašių figūrų (du stačiakampiai, kvadratai)
 *  L3 3–5 dalys, pusės vietų kontūrų nėra — reikia pačiam „pamatyti“, kaip dalys dalija plotą
 *  L4 4–5 dalys, tangramo figūros (trikampiai, lygiagretainis), 🔄 mygtukas; viena figūra ateina pasukta ne taip
 *  L5 5–7 dalys, jokių vidinių kontūrų, 1–2 pasuktos ne taip + viena figūra lieka (niekur netinka)
 */
type P = {
  min: number;
  max: number;
  /** kokie skaidymai: paprasti (kvadratai, stačiakampiai) ar ir tangramo (trikampiai, lygiagretainis) */
  tan: number;
  /** kiek vietų be kontūro (dalis) */
  hide: number;
  rotate: boolean;
  wrongRot: [number, number];
  extra: boolean;
};
const LEVELS: Record<number, P> = {
  1: { min: 2, max: 3, tan: 0, hide: 0, rotate: false, wrongRot: [0, 0], extra: false },
  2: { min: 3, max: 4, tan: 0, hide: 0, rotate: false, wrongRot: [0, 0], extra: false },
  3: { min: 3, max: 5, tan: 0.3, hide: 0.5, rotate: false, wrongRot: [0, 0], extra: false },
  4: { min: 4, max: 5, tan: 0.8, hide: 0, rotate: true, wrongRot: [1, 1], extra: false },
  5: { min: 5, max: 7, tan: 0.7, hide: 1, rotate: true, wrongRot: [1, 2], extra: true },
};

export const tangramPrompt = (sil: Silhouette, level: Level): string =>
  level <= 3
    ? `Sudėliok ${sil.acc} iš figūrų.`
    : level === 4
      ? `Sudėliok ${sil.acc}. Figūras gali pasukti.`
      : `Sudėliok ${sil.acc}. Viena figūra nereikalinga.`;
export const tangramExplain = (sil: Silhouette) => `Tai ${sil.nom}!`;

/** Skaido stambias dalis, kol dalių `target` (arba nebėra ką skaidyti). */
function splitTo(rng: Rng, slots: SlotDef[], target: number, tan: number): SlotDef[] {
  let out = slots;
  for (let guard = 0; out.length < target && guard < 20; guard++) {
    const room = target - out.length;
    const options = out.flatMap((slot, i) =>
      (SPLITS[slot.shape] ?? [])
        .filter((sp) => sp.parts.length - 1 <= room && (tan > 0 || !sp.tan))
        .map((sp) => ({ i, sp })),
    );
    if (options.length === 0) {
      break;
    }
    const tanOpts = options.filter((o) => o.sp.tan);
    const plain = options.filter((o) => !o.sp.tan);
    const pool = tanOpts.length && (rng.next() < tan || plain.length === 0) ? tanOpts : plain;
    const { i, sp } = rng.pick(pool);
    out = [...out.slice(0, i), ...splitSlot(out[i]!, sp.parts), ...out.slice(i + 1)];
  }
  return out;
}

/**
 * Kiek figūrų būtinai reikia pasukti: kiekvienai padėčiai (`fitKey`) — kiek vietų daugiau nei figūrų.
 * (Figūra be pasukimo gali tikti ir kitai vietai, todėl skaičiuojam ne „kuri pasukta“, o trūkumą.)
 */
export function mustRotate(
  slots: readonly SlotDef[],
  pieces: readonly { shape: SlotDef['shape']; rot: TanRot }[],
): number {
  const need = new Map<string, number>();
  for (const s of slots) {
    const k = fitKey(s.shape, s.rot);
    need.set(k, (need.get(k) ?? 0) + 1);
  }
  for (const p of pieces) {
    const k = fitKey(p.shape, p.rot);
    if (need.has(k)) {
      need.set(k, need.get(k)! - 1);
    }
  }
  return [...need.values()].reduce((a, v) => a + Math.max(0, v), 0);
}

type Built = { slots: SlotDef[]; w: number; h: number; extras: TanShape[] };

function build(rng: Rng, p: P, sil: Silhouette): Built | null {
  const target = rng.int(Math.max(p.min, sil.slots.length), p.max);
  const slots = splitTo(rng, sil.slots, target, p.tan);
  if (slots.length < p.min || slots.length > p.max) {
    return null;
  }
  // ★★★★: bent viena figūra, kurią galima pasukti ne taip
  if (p.wrongRot[0] > 0 && !slots.some((s) => distinctRots(s.shape).length > 1)) {
    return null;
  }
  const pts = slots.flatMap((s) => placedPoints(s.shape, s.rot, s.x, s.y));
  const w = Math.max(...pts.map((q) => q[0]));
  const h = Math.max(...pts.map((q) => q[1]));
  // ★★★★★ nereikalinga figūra: kitos rūšies ir NEĮEINA į jokį pilną sudėliojimą (gali kur nors tilpti, bet tada
  // likusių nebesudėsi — pvz. stačiakampis vietoj dviejų kvadratų netinka). Ne visada didžiausia (be triuko).
  const all = slots.reduce(
    (m, s) => m | atomMask(placedPoints(s.shape, s.rot, s.x, s.y), w, h),
    0n,
  );
  const shapes = slots.map((s) => s.shape);
  const extras = p.extra
    ? TAN_SHAPES.filter(
        (sh) =>
          !slots.some((s) => sameClass(sh, s.shape)) &&
          !allPlacements(sh, w, h).some(
            (q) => (q.mask & ~all) === 0n && canTile(all ^ q.mask, shapes, w, h),
          ),
      )
    : [];
  if (p.extra && extras.length === 0) {
    return null;
  }
  // ne didesnė už reikalingas figūras — kitaip „didžiausia nereikalinga“ taptų triuku; tokių nėra — dažniausiai
  // imamas kitas siluetas / skaidymas
  const area = (sh: TanShape) => polygonArea(shapePoints(sh, 0));
  const maxArea = Math.max(...shapes.map(area));
  const small = extras.filter((sh) => area(sh) <= maxArea);
  if (p.extra && small.length === 0 && rng.next() < 0.8) {
    return null;
  }
  return { slots, w, h, extras: small.length ? small : extras };
}

export const tangram: Generator = {
  id: ID,
  skillId: 'puzzles',
  title: 'Dėlionė iš figūrų',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level): Task {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const pool = SILHOUETTES.filter((s) => s.slots.length <= p.max);
    let sil = rng.pick(pool);
    let built = build(rng, p, sil);
    for (const other of rng.shuffle(pool)) {
      if (built) {
        break;
      }
      sil = other;
      built = build(rng, p, sil);
    }
    if (!built) {
      throw new Error(`${ID}: nepavyko sudėlioti L${level}`);
    }
    const { slots, w, h } = built;

    // kontūrai: ★★★ — pusė vietų be kontūro, ★★★★★ — jokių
    const hidden = new Set(
      rng.sample(
        slots.map((_, i) => i),
        Math.round(slots.length * p.hide),
      ),
    );
    const slotList: Extract<Interaction, { kind: 'tangram' }>['slots'] = slots.map((s, i) => ({
      id: `s${i}`,
      ...s,
      lined: !hidden.has(i),
    }));

    // figūros: tokios pat kaip vietos; kelios pasuktos ne taip (★★★★–★★★★★)
    const colors = rng.shuffle(COLOR_IDS);
    const rotatable = slots
      .map((s, i) => i)
      .filter((i) => distinctRots(slots[i]!.shape).length > 1);
    const nWrong = Math.min(rng.int(p.wrongRot[0], p.wrongRot[1]), rotatable.length);
    const wrong = new Set(rng.sample(rotatable, nWrong));
    const pieces: Extract<Interaction, { kind: 'tangram' }>['pieces'] = slots.map((s, i) => {
      let rot = s.rot;
      if (wrong.has(i)) {
        const others = ([0, 1, 2, 3] as TanRot[]).filter(
          (r) => fitKey(s.shape, r) !== fitKey(s.shape, s.rot),
        );
        // geriau — padėtis, kuri netinka jokiai vietai (kitaip vaikas ją tiesiog padėtų kitur)
        const nowhere = others.filter(
          (r) => !slots.some((o) => fitKey(o.shape, o.rot) === fitKey(s.shape, r)),
        );
        rot = rng.pick(nowhere.length ? nowhere : others);
      } else {
        rot = distinctRots(s.shape).find((r) => fitKey(s.shape, r) === fitKey(s.shape, s.rot))!;
      }
      return { id: `p${i}`, shape: s.shape, rot, color: colors[i % colors.length]! };
    });
    // dvi ne taip pasuktos gali „susikeisti“ (◣ ↔ ◢) — tada sukti nebereikėtų: antrą atstatom
    if (wrong.size > 0 && mustRotate(slots, pieces) === 0) {
      const i = [...wrong].at(-1)!;
      pieces[i] = { ...pieces[i]!, rot: slots[i]!.rot };
    }
    if (p.extra) {
      const shape = rng.pick(built.extras);
      pieces.push({
        id: `p${slots.length}`,
        shape,
        rot: rng.pick(distinctRots(shape)),
        color: colors[slots.length % colors.length]!,
      });
    }

    const placement = Object.fromEntries(
      slots.map((s, i) => [`p${i}`, { x: s.x, y: s.y, rot: s.rot }]),
    );

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(tangramPrompt(sil, level)),
      visual: { kind: 'none' },
      interaction: {
        kind: 'tangram',
        w,
        h,
        slots: slotList,
        pieces: rng.shuffle(pieces),
        rotate: p.rotate,
      },
      solution: { kind: 'tangram', placement },
      explain: speak(tangramExplain(sil)),
      variety: sil.id,
    };
  },
  phrases() {
    return SILHOUETTES.flatMap((sil) => [
      ...([1, 4, 5] as Level[]).map((l) => tangramPrompt(sil, l)),
      tangramExplain(sil),
    ]);
  },
};
