import { SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option } from '../types';
import { levelParams } from './helpers';
import { type Bin, head, sortTask } from './world';

/**
 * „Kas ką dirba?“ (20 dok. #7) — priešmokyklinio programa, Visuomeninis B4 „profesijos, darbas“.
 * Profesijos — ir vyrai, ir moterys (gydytoja, sodininkė); kiekviena turi 2 aiškius, tik jai būdingus daiktus
 * (šaukšto, duonos, knygos nėra — juos naudoja visi).
 *
 *  L1 „Kas gesina gaisrus?“ arba „Kas naudoja gesintuvą?“ — 3 žmonės (6 profesijų sesijai neužtenka)
 *  L2 „Kas naudoja gesintuvą?“ — daiktas → 3 žmonės
 *  L3 „Ką naudoja gydytoja?“ — žmogus → 3 daiktai (kitų profesijų)
 *  L4 L2 arba L3, 4 variantai
 *  L5 surūšiuok 6 daiktus 3 žmonėms
 */
const ID = 'jobs';

type Job = 'firefighter' | 'doctor' | 'chef' | 'builder' | 'gardener' | 'police';
const JOBS: Job[] = ['firefighter', 'doctor', 'chef', 'builder', 'gardener', 'police'];
const TOOLS: Record<Job, SpriteId[]> = {
  firefighter: ['extinguisher', 'firetruck'],
  doctor: ['stethoscope', 'thermometer'],
  chef: ['pot', 'fryingpan'],
  builder: ['hammer', 'brick'],
  gardener: ['wateringcan', 'shovel'],
  police: ['policecar', 'whistle'],
};
/** Ką veikia — „Kas gesina gaisrus?“ / „Gaisrininkas gesina gaisrus.“ */
const DOES: Record<Job, string> = {
  firefighter: 'gesina gaisrus',
  doctor: 'gydo žmones',
  chef: 'verda valgį',
  builder: 'stato namus',
  gardener: 'augina gėles',
  police: 'gaudo vagis',
};

const LEVELS: Record<Level, { n: number }> = {
  1: { n: 3 },
  2: { n: 3 },
  3: { n: 3 },
  4: { n: 4 },
  5: { n: 6 },
};

const nom = (s: SpriteId) => capitalize(SPRITES[s].noun.nomSg);
const acc = (s: SpriteId) => SPRITES[s].noun.accSg!;
const who = (j: Job) => `Kas ${DOES[j]}?`;
const whoUses = (t: SpriteId) => `Kas naudoja ${acc(t)}?`;
const whatUses = (j: Job) => `Ką naudoja ${SPRITES[j].noun.nomSg}?`;
const does = (j: Job) => `${nom(j)} ${DOES[j]}.`;
const uses = (j: Job, t: SpriteId) => `${nom(j)} naudoja ${acc(t)}.`;
const SORT = 'Kas ką naudoja? Sudėk.';
const SORT_EXPLAIN = 'Puiku! Kiekvienam darbui — savi daiktai.';

const person = (j: Job): Option => ({ id: j, item: { kind: 'sprite', sprite: j } });

export const jobs: Generator = {
  id: ID,
  skillId: 'jobs',
  title: 'Kas ką dirba?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const base = head(ID, this.skillId, seed, level);

    if (level === 5) {
      const bins: Bin[] = rng.sample(JOBS, 3).map((j) => ({
        id: j,
        label: `${nom(j)}.`,
        icon: { kind: 'sprite', sprite: j },
        pool: TOOLS[j],
        ask: '',
      }));
      return sortTask(rng, base, SORT, bins, p.n, SORT_EXPLAIN);
    }

    const job = rng.pick(JOBS);
    const others = rng.sample(
      JOBS.filter((j) => j !== job),
      p.n - 1,
    );
    if (level === 1 && rng.next() < 0.5) {
      return {
        ...base,
        prompt: speak(who(job)),
        visual: { kind: 'none' },
        interaction: { kind: 'choice', options: rng.shuffle([job, ...others]).map(person) },
        solution: { kind: 'choice', optionId: job },
        explain: speak(does(job)),
        variety: `who|${job}|${others.toSorted().join(',')}`,
      };
    }
    const tool = rng.pick(TOOLS[job]);
    const toolToPerson = level <= 2 || (level === 4 && rng.next() < 0.5);
    if (toolToPerson) {
      return {
        ...base,
        prompt: speak(whoUses(tool)),
        visual: { kind: 'group', item: { kind: 'sprite', sprite: tool }, count: 1, layout: 'row' },
        interaction: { kind: 'choice', options: rng.shuffle([job, ...others]).map(person) },
        solution: { kind: 'choice', optionId: job },
        explain: speak(uses(job, tool)),
        variety: `tool|${tool}|${others.toSorted().join(',')}`,
      };
    }
    // žmogus → daiktas: klaidingi — kitų profesijų daiktai
    const wrong = others.map((j) => rng.pick(TOOLS[j]));
    return {
      ...base,
      prompt: speak(whatUses(job)),
      visual: { kind: 'group', item: { kind: 'sprite', sprite: job }, count: 1, layout: 'row' },
      interaction: {
        kind: 'choice',
        options: rng
          .shuffle([tool, ...wrong])
          .map((t) => ({ id: t, item: { kind: 'sprite', sprite: t } })),
      },
      solution: { kind: 'choice', optionId: tool },
      explain: speak(uses(job, tool)),
      variety: `job|${job}|${tool}|${wrong.toSorted().join(',')}`,
    };
  },
  phrases() {
    return [
      SORT,
      SORT_EXPLAIN,
      ...JOBS.flatMap((j) => [
        who(j),
        does(j),
        whatUses(j),
        `${nom(j)}.`,
        ...TOOLS[j].flatMap((t) => [whoUses(t), uses(j, t)]),
      ]),
    ];
  },
};
