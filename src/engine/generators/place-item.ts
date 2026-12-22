import { FLYING, FURNITURE, PLACEABLE, type Furniture } from '@/content/space';
import { SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, SpotRel, Task } from '../types';
import { levelParams } from './helpers';

const ID = 'place-item';

/**
 * „Kur padėti?“ — erdvės žodžiai (priešmokyklinė programa: erdvė). Balsas: „Padėk kamuolį po kėdute.“ —
 * vaikas pats padeda daiktą (tempia arba paspaudžia vietą). Vietos matomos kaip punktyriniai ratukai, kad
 * 5-mečiui būtų aišku, kur galima dėti; teisingą reikia suprasti iš žodžio.
 *  L1 vienas baldas, vietos: ant / po
 *  L2 vienas baldas, vietos: ant / po / šalia (vienoje pusėje)
 *  L3 vienas baldas, vietos: ant / po / virš / kairėje / dešinėje — dažniau klausiama kairėje / dešinėje;
 *     „virš“ — tik apie tai, kas skraido (balionas, drugelis, bitė, pelėda; 20 dok. Mat. B2 „virš“).
 *     „Už“ nedarom: kėdutė ir lovytė nupieštos iš šono, „už“ jose neparodomas.
 *  L4 du baldai: ant / po kiekvieno + tarp jų (5 vietos)
 *  L5 du baldai ir DU daiktai vienu sakiniu: „Padėk kamuolį ant lovytės, o meškiuką po kėdute.“
 * Kad nebūtų triuko: baldų tvarka, daiktai ir klausiama vieta keičiasi; teisinga vieta — tolygiai iš visų.
 */
type P = {
  two: boolean;
  rels: SpotRel[];
  /** ką klausti (svoriai — kartojimai) */
  ask: SpotRel[];
  /** „šalia“ vietoje kairėje/dešinėje (L2) */
  beside: boolean;
  items: 1 | 2;
};
const LEVELS: Record<number, P> = {
  1: { two: false, rels: ['on', 'under'], ask: ['on', 'under'], beside: false, items: 1 },
  2: {
    two: false,
    rels: ['on', 'under', 'left'],
    ask: ['on', 'under', 'left'],
    beside: true,
    items: 1,
  },
  3: {
    two: false,
    rels: ['on', 'under', 'above', 'left', 'right'],
    ask: ['on', 'under', 'above', 'left', 'right', 'left', 'right'],
    beside: false,
    items: 1,
  },
  4: {
    two: true,
    rels: ['on', 'under', 'between'],
    ask: ['on', 'under', 'between'],
    beside: false,
    items: 1,
  },
  5: {
    two: true,
    rels: ['on', 'under', 'between'],
    ask: ['on', 'under', 'between'],
    beside: false,
    items: 2,
  },
};

/** „ant kėdutės“, „po lovyte“, „šalia kėdutės“, „kairėje nuo kėdutės“, „tarp kėdutės ir lovytės“ */
export function where(rel: SpotRel, f: Furniture, other?: Furniture, beside = false): string {
  switch (rel) {
    case 'on':
      return `ant ${f.gen}`;
    case 'under':
      return `po ${f.ins}`;
    case 'left':
      return beside ? `šalia ${f.gen}` : `kairėje nuo ${f.gen}`;
    case 'right':
      return beside ? `šalia ${f.gen}` : `dešinėje nuo ${f.gen}`;
    case 'between':
      return `tarp ${f.gen} ir ${other!.gen}`;
    case 'above':
      return `virš ${f.gen}`;
  }
}

/** L5 (du daiktai vienu sakiniu) — mažiau daiktų, kad frazių garsui būtų šimtai, ne tūkstančiai */
const PAIR_ITEMS: SpriteId[] = ['ball', 'teddy', 'apple', 'car'];

const acc = (id: SpriteId) => SPRITES[id].noun.accSg!;
const nom = (id: SpriteId) => SPRITES[id].noun.nomSg;
export const placePrompt = (id: SpriteId, w: string) => `Padėk ${acc(id)} ${w}.`;
export const placePrompt2 = (a: SpriteId, wa: string, b: SpriteId, wb: string) =>
  `Padėk ${acc(a)} ${wa}, o ${acc(b)} ${wb}.`;
export const placeExplain = (id: SpriteId, w: string) => `${capitalize(nom(id))} ${w}!`;

type Spot = { id: string; rel: SpotRel; ref: string; furniture: Furniture; other?: Furniture };

function makeSpots(p: P, furniture: Furniture[]): Spot[] {
  const spots: Spot[] = [];
  furniture.forEach((f, i) => {
    for (const rel of p.rels) {
      if (rel === 'between') {
        continue;
      }
      spots.push({ id: `${rel}:f${i}`, rel, ref: `f${i}`, furniture: f });
    }
  });
  if (p.rels.includes('between') && furniture.length === 2) {
    spots.push({
      id: 'between:f0',
      rel: 'between',
      ref: 'f0',
      furniture: furniture[0]!,
      other: furniture[1]!,
    });
  }
  return spots;
}

/** Klausiama vieta: pirmiau pagal `ask` svorius pasirenkamas santykis, tada — viena tokių vietų. */
function pickSpot(rng: Rng, p: P, spots: Spot[], exclude: string[] = []): Spot {
  const free = spots.filter((s) => !exclude.includes(s.id));
  const rels = p.ask.filter((r) => free.some((s) => s.rel === r));
  const rel = rng.pick(rels);
  return rng.pick(free.filter((s) => s.rel === rel));
}

export const placeItem: Generator = {
  id: ID,
  skillId: 'space',
  title: 'Kur padėti?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level): Task {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    // L2 „šalia“ — kartais kairėje, kartais dešinėje (vaizde), žodis tas pats
    const rels = p.beside
      ? rng.next() < 0.5
        ? p.rels
        : (['on', 'under', 'right'] as SpotRel[])
      : p.rels;
    const q = { ...p, rels, ask: p.beside ? rels : p.ask };
    const furniture = q.two ? rng.shuffle(FURNITURE) : [rng.pick(FURNITURE)];
    const spots = makeSpots(q, furniture);
    const sa = pickSpot(rng, q, spots);
    const [a, b] = rng.sample(
      q.items === 2 ? PAIR_ITEMS : sa.rel === 'above' ? FLYING : PLACEABLE,
      2,
    ) as [SpriteId, SpriteId];
    const wa = where(sa.rel, sa.furniture, sa.other, q.beside);
    const items = [{ id: 'i0', item: { kind: 'sprite' as const, sprite: a } }];
    const placement: Record<string, string> = { i0: sa.id };
    let text = placePrompt(a, wa);
    let explain: string | undefined = placeExplain(a, wa);
    if (q.items === 2) {
      const sb = pickSpot(rng, q, spots, [sa.id]);
      const wb = where(sb.rel, sb.furniture, sb.other);
      items.push({ id: 'i1', item: { kind: 'sprite' as const, sprite: b } });
      placement.i1 = sb.id;
      text = placePrompt2(a, wa, b, wb);
      explain = undefined;
    }

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(text),
      visual: { kind: 'none' },
      interaction: {
        kind: 'place',
        furniture: furniture.map((f, i) => ({ id: `f${i}`, sprite: f.sprite })),
        spots: spots.map(({ id, rel, ref }) => ({ id, rel, ref })),
        items,
      },
      solution: { kind: 'sortToBins', placement },
      ...(explain ? { explain: speak(explain) } : {}),
      variety: text,
    };
  },
  phrases() {
    const out: string[] = [];
    const ws: string[] = [];
    for (const f of FURNITURE) {
      for (const rel of ['on', 'under', 'left', 'right'] as SpotRel[]) {
        ws.push(where(rel, f), where(rel, f, undefined, true));
      }
      for (const o of FURNITURE.filter((x) => x !== f)) {
        ws.push(where('between', f, o));
      }
    }
    const uniq = [...new Set(ws)];
    for (const a of PLACEABLE) {
      for (const w of uniq) {
        out.push(placePrompt(a, w), placeExplain(a, w));
      }
    }
    for (const a of FLYING) {
      for (const f of FURNITURE) {
        out.push(placePrompt(a, where('above', f)), placeExplain(a, where('above', f)));
      }
    }
    // L5: du daiktai, dvi vietos (tarp/ant/po iš dviejų baldų)
    const two = FURNITURE.flatMap((f) => [
      where('on', f),
      where('under', f),
      ...FURNITURE.filter((x) => x !== f).map((o) => where('between', f, o)),
    ]);
    for (const a of PAIR_ITEMS) {
      for (const b of PAIR_ITEMS.filter((x) => x !== a)) {
        for (const wa of two) {
          for (const wb of two.filter((x) => x !== wa)) {
            out.push(placePrompt2(a, wa, b, wb));
          }
        }
      }
    }
    return out;
  },
};
