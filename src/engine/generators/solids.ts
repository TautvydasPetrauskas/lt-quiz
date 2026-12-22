import { COLOR_IDS, type ColorId, SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option, SolidId } from '../types';
import { levelParams } from './helpers';
import { type Bin, head, sortTask } from './world';

/**
 * „Kubas ar rutulys?“ (20 dok. #6) — priešmokyklinio programa, Mat. C1.2: „atpažįsta plokštumos (apskritimą,
 * kvadratą, stačiakampį, trikampį), erdvės (kubą, rutulį) figūras“; turinys: „aplinkoje ieško objektų, savo forma
 * primenančių plokštumos ar erdvės figūras“. Cilindro, kūgio programoje nėra — nedarom.
 * Svarbiausia supainioti galima kubą su kvadratu ir rutulį su apskritimu — jie visada tarp variantų.
 *
 *  L1 „Kuris yra kubas?“ — kubas, rutulys ir plokščias „giminaitis“ (kvadratas), 3 variantai, viena spalva
 *  L2 „Rask rutulį.“ — kubas, rutulys, kvadratas, apskritimas (4), viena spalva
 *  L3 „Kuris daiktas panašus į kubą?“ — kauliukas, kaladėlė, dovanų dėžutė / kamuolys, gaublys, apelsinas
 *  L4 „Rask visus kubus.“ — išbarstyta 7–8: kubai, kvadratai, rutuliai, apskritimai, įvairių spalvų
 *  L5 surūšiuok: kaip kubas / kaip rutulys — daiktai ir figūros kartu (6)
 */
const ID = 'solids';
const LEVELS: Record<Level, { n: number }> = {
  1: { n: 3 },
  2: { n: 4 },
  3: { n: 3 },
  4: { n: 8 },
  5: { n: 6 },
};

const LIKE: Record<SolidId, SpriteId[]> = {
  cube: ['dice', 'toyblock', 'giftbox', 'icecube'],
  sphere: ['ball', 'globe', 'orange', 'snowball'],
};
const FLAT: Record<SolidId, 'square' | 'circle'> = { cube: 'square', sphere: 'circle' };
const OTHER: Record<SolidId, SolidId> = { cube: 'sphere', sphere: 'cube' };
const NAME: Record<SolidId, { nom: string; acc: string; accPl: string }> = {
  cube: { nom: 'kubas', acc: 'kubą', accPl: 'kubus' },
  sphere: { nom: 'rutulys', acc: 'rutulį', accPl: 'rutulius' },
};

const whichIs = (s: SolidId) => `Kuris yra ${NAME[s].nom}?`;
const find = (s: SolidId) => `Rask ${NAME[s].acc}.`;
const likeAsk = (s: SolidId) => `Kuris daiktas panašus į ${NAME[s].acc}?`;
const findAll = (s: SolidId) => `Rask visus ${NAME[s].accPl}.`;
const SORT = 'Kas panašu į kubą, o kas į rutulį? Sudėk.';
const SORT_EXPLAIN = 'Puiku! Kubas turi kampus, o rutulys apvalus.';
const likeYes = (x: SpriteId, s: SolidId) =>
  `${capitalize(SPRITES[x].noun.nomSg)} ${SPRITES[x].noun.gender === 'f' ? 'panaši' : 'panašus'} į ${NAME[s].acc}.`;
const FLAT_NOTE: Record<SolidId, string> = {
  cube: 'Kvadratas plokščias, o kubas — kaip dėžutė.',
  sphere: 'Apskritimas plokščias, o rutulys — kaip kamuolys.',
};

const solid = (s: SolidId, color: ColorId): Item => ({ kind: 'solid', solid: s, color });
const flat = (s: SolidId, color: ColorId): Item => ({ kind: 'shape', shape: FLAT[s], color });

export const solids: Generator = {
  id: ID,
  skillId: 'solids',
  title: 'Kubas ar rutulys?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const base = head(ID, this.skillId, seed, level);
    const target = rng.pick<SolidId>(['cube', 'sphere']);

    if (level <= 2) {
      // viena spalva — atskirti tik pagal formą
      const color = rng.pick(COLOR_IDS);
      const items: Item[] = [
        solid(target, color),
        solid(OTHER[target], color),
        flat(target, color),
        ...(level === 2 ? [flat(OTHER[target], color)] : []),
      ];
      const order = rng.shuffle(items.map((_, i) => i));
      const options: Option[] = order.map((i) => ({ id: `o${i}`, item: items[i]! }));
      return {
        ...base,
        prompt: speak(level === 1 ? whichIs(target) : find(target)),
        visual: { kind: 'none' },
        interaction: { kind: 'choice', options },
        solution: { kind: 'choice', optionId: 'o0' },
        explain: speak(FLAT_NOTE[target]),
        variety: `${level}|${target}|${color}`,
      };
    }

    if (level === 3) {
      const x = rng.pick(LIKE[target]);
      const others = rng.sample(LIKE[OTHER[target]], p.n - 1);
      const ids = rng.shuffle([x, ...others]);
      return {
        ...base,
        prompt: speak(likeAsk(target)),
        visual: {
          kind: 'group',
          item: solid(target, rng.pick(COLOR_IDS)),
          count: 1,
          layout: 'row',
        },
        interaction: {
          kind: 'choice',
          options: ids.map((id) => ({ id, item: { kind: 'sprite', sprite: id } })),
        },
        solution: { kind: 'choice', optionId: x },
        explain: speak(likeYes(x, target)),
        variety: `${target}|${ids.toSorted().join(',')}`,
      };
    }

    if (level === 4) {
      // 2–3 tikslai; kiti — kitas kūnas ir abi plokščios figūros (būtinai „giminaitis“)
      const k = rng.int(2, 3);
      const kinds: Item[] = [];
      for (let i = 0; i < k; i++) {
        kinds.push(solid(target, rng.pick(COLOR_IDS)));
      }
      kinds.push(flat(target, rng.pick(COLOR_IDS)), flat(target, rng.pick(COLOR_IDS)));
      while (kinds.length < p.n) {
        const r = rng.int(0, 1);
        kinds.push(
          r ? solid(OTHER[target], rng.pick(COLOR_IDS)) : flat(OTHER[target], rng.pick(COLOR_IDS)),
        );
      }
      const items = rng.shuffle(kinds).map((item, i) => ({ id: `s${i}`, item }));
      const targetIds = items
        .filter((it) => it.item.kind === 'solid' && it.item.solid === target)
        .map((it) => it.id);
      return {
        ...base,
        prompt: speak(findAll(target)),
        visual: { kind: 'scatter', items },
        interaction: { kind: 'multiSelect', targetIds },
        solution: { kind: 'multiSelect', ids: targetIds },
        explain: speak(FLAT_NOTE[target]),
        variety: items.map((it) => (it.item.kind === 'solid' ? it.item.solid[0] : 'f')).join(''),
      };
    }

    // L5 — daiktai ir figūros kartu: rūšiuojama į „kaip kubas“ / „kaip rutulys“
    const bins: Bin[] = (['cube', 'sphere'] as SolidId[]).map((s) => ({
      id: s,
      label: s === 'cube' ? 'Kaip kubas.' : 'Kaip rutulys.',
      icon: solid(s, s === 'cube' ? 'blue' : 'red'),
      pool: LIKE[s],
      ask: '',
    }));
    return sortTask(rng, base, SORT, bins, p.n, SORT_EXPLAIN);
  },
  phrases() {
    const out = new Set([SORT, SORT_EXPLAIN, 'Kaip kubas.', 'Kaip rutulys.']);
    for (const s of ['cube', 'sphere'] as SolidId[]) {
      out.add(whichIs(s));
      out.add(find(s));
      out.add(likeAsk(s));
      out.add(findAll(s));
      out.add(FLAT_NOTE[s]);
      for (const x of LIKE[s]) {
        out.add(likeYes(x, s));
      }
    }
    return [...out];
  },
};
