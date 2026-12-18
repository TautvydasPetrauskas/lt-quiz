import { SPRITES, type SpriteId } from '@/content/sprites';

import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams } from './helpers';

const ID = 'what-missing';

/**
 * Atmintis „Kas dingo?“ (founderis 2026-12-14). Vaikas žiūri į kelis daiktus, kiek nori (laikmačio nėra,
 * kids-ux.md 9), pats paspaudžia „uždenk“ — daiktus uždengia antklodė; paspaudus antklodę ji nusiima ir vieno
 * daikto nebėra. Vaikas renkasi iš variantų apačioje, kuris dingo. L4–5 kartais atvirkščiai — vienas daiktas
 * **atsirado**, jį reikia paspausti tarp daiktų.
 *
 * Grupės — kad aukštesniuose lygiuose daiktai būtų panašūs (gyvūnai tarp gyvūnų). Tik aiškūs, vienas su kitu
 * nepainiojami paveikslėliai (be „išsiritęs viščiukas“, metų laikų, lietaus).
 */
const GROUPS: Record<string, SpriteId[]> = {
  vaisiai: ['apple', 'pear', 'banana', 'strawberry'],
  gyvunai: ['cat', 'dog', 'duck', 'fish', 'ladybug', 'frog', 'hen', 'chick'],
  maistas: ['lollipop', 'cupcake', 'cookie', 'candy', 'croissant', 'pie', 'bread', 'sandwich'],
  zaislai: ['ball', 'balloon', 'car', 'teddy'],
  gamta: ['star', 'flower', 'mushroom', 'leaf', 'sunflower', 'cloud', 'rainbow'],
  namai: ['bed', 'chair', 'bowl', 'alarm'],
};
const GROUP_IDS = Object.keys(GROUPS);
/** Didelės grupės — L5 daug panašių daiktų vienoje vietoje. */
const BIG = GROUP_IDS.filter((g) => GROUPS[g]!.length >= 7);
const groupOf = (s: SpriteId) => GROUP_IDS.find((g) => GROUPS[g]!.includes(s))!;

type LevelSpec = {
  /** kiek daiktų atidengus (missing: prieš uždengiant — tiek pat) */
  n: number;
  /** tuščia dingusio vieta lieka (lengviau: matosi, kur buvo); kitaip likusieji susimaišo */
  gap: boolean;
  options: number;
  /** variantų apačioje distraktoriai: `far` — iš kitų grupių; `near` — vienas dar esantis + tos pačios grupės */
  distract: 'far' | 'near';
  /** `similar` — dauguma daiktų iš vienos didelės grupės */
  similar: boolean;
  modes: ('missing' | 'added')[];
};

const LEVELS: Record<number, LevelSpec> = {
  // 3 visai skirtingi daiktai, tuščia vieta lieka, variantai — visai kiti daiktai
  1: { n: 3, gap: true, options: 3, distract: 'far', similar: false, modes: ['missing'] },
  // 4 daiktai, tuščia vieta lieka
  2: { n: 4, gap: true, options: 3, distract: 'far', similar: false, modes: ['missing'] },
  // 4 daiktai, likusieji susimaišo; tarp variantų — ir dar esantis daiktas, ir panašus (tos pačios grupės)
  3: { n: 4, gap: false, options: 4, distract: 'near', similar: false, modes: ['missing'] },
  // 5 daiktai; kartais vienas atsiranda — „Kas atsirado?“
  4: {
    n: 5,
    gap: false,
    options: 4,
    distract: 'near',
    similar: false,
    modes: ['missing', 'added'],
  },
  // 6 daiktų, dauguma panašūs (4 gyvūnai / maistas / gamta)
  5: { n: 6, gap: false, options: 4, distract: 'near', similar: true, modes: ['missing', 'added'] },
};

const PROMPT = 'Įsimink, kas čia yra. Tada uždenk antklode.';
const ASK = { missing: 'Kas dingo?', added: 'Kas atsirado?' } as const;
const explainFor = (mode: 'missing' | 'added', s: SpriteId) =>
  `${mode === 'missing' ? 'Dingo' : 'Atsirado'} ${SPRITES[s].noun.nomSg}!`;

const ALL: SpriteId[] = GROUP_IDS.flatMap((g) => GROUPS[g]!);
const sprite = (s: SpriteId): Item => ({ kind: 'sprite', sprite: s });

/** `n` daiktų: kiek įmanoma iš skirtingų grupių, arba (similar) 4 iš vienos didelės + kiti. */
function pickSet(rng: Rng, n: number, similar: boolean): SpriteId[] {
  if (similar) {
    const big = rng.pick(BIG);
    const many = rng.sample(GROUPS[big]!, 4);
    const rest = rng.sample(
      ALL.filter((s) => groupOf(s) !== big),
      n - many.length,
    );
    return rng.shuffle([...many, ...rest]);
  }
  const groups = rng.sample(GROUP_IDS, Math.min(n, GROUP_IDS.length));
  const set = groups.map((g) => rng.pick(GROUPS[g]!));
  while (set.length < n) {
    const s = rng.pick(ALL.filter((x) => !set.includes(x)));
    set.push(s);
  }
  return rng.shuffle(set);
}

export const whatMissing: Generator = {
  id: ID,
  skillId: 'memory',
  title: 'Kas dingo?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const mode = rng.pick(p.modes);
    const set = pickSet(rng, p.n, p.similar);

    let before: SpriteId[];
    let after: (SpriteId | null)[];
    let target: SpriteId;
    if (mode === 'missing') {
      before = set;
      // L5 dingsta panašusis (iš didžiosios grupės), kad nepakaktų „dingo vienintelis gyvūnas“
      const counts = (s: SpriteId) => set.filter((x) => groupOf(x) === groupOf(s)).length;
      const pool = p.similar ? set.filter((s) => counts(s) >= 4) : set;
      target = rng.pick(pool);
      after = p.gap
        ? set.map((s) => (s === target ? null : s))
        : rng.shuffle(set.filter((s) => s !== target));
    } else {
      // atsirado: prieš — n−1, po — visi n sumaišyti; naujas — panašus į kitus (L5 iš didžiosios grupės)
      const counts = (s: SpriteId) => set.filter((x) => groupOf(x) === groupOf(s)).length;
      const pool = p.similar ? set.filter((s) => counts(s) >= 4) : set;
      target = rng.pick(pool);
      before = set.filter((s) => s !== target);
      after = rng.shuffle(set);
    }

    const afterOpts: (Option | null)[] = after.map((s, i) =>
      s ? { id: `a${i}`, item: sprite(s) } : null,
    );

    let options: Option[] = [];
    let correctId: string;
    if (mode === 'missing') {
      const absent = ALL.filter((s) => !set.includes(s));
      const wrong: SpriteId[] = [];
      if (p.distract === 'near') {
        // tikėtinos klaidos: daiktas, kuris vis dar yra (nepalygino), ir panašus (tos pačios grupės)
        wrong.push(rng.pick(set.filter((s) => s !== target)));
        const same = rng.shuffle(absent.filter((s) => groupOf(s) === groupOf(target)));
        wrong.push(...same.slice(0, p.options - 2));
      } else {
        const far = absent.filter((s) => groupOf(s) !== groupOf(target));
        wrong.push(...rng.sample(far, p.options - 1));
      }
      while (wrong.length < p.options - 1) {
        wrong.push(rng.pick(absent.filter((s) => !wrong.includes(s))));
      }
      const all = rng.shuffle([target, ...wrong]);
      options = all.map((s, i) => ({ id: `o${i}`, item: sprite(s) }));
      correctId = `o${all.indexOf(target)}`;
    } else {
      correctId = `a${after.indexOf(target)}`;
    }

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(PROMPT),
      visual: { kind: 'none' },
      interaction: {
        kind: 'memory',
        before: before.map(sprite),
        after: afterOpts,
        mode,
        options,
        ask: speak(ASK[mode]),
      },
      solution: { kind: 'choice', optionId: correctId },
      explain: speak(explainFor(mode, target)),
    };
  },
  phrases() {
    return [
      PROMPT,
      ASK.missing,
      ASK.added,
      ...ALL.flatMap((s) => [explainFor('missing', s), explainFor('added', s)]),
    ];
  },
};

/** Testams: grupės (panašumui tikrinti). */
export const MEMORY_GROUPS = GROUPS;
