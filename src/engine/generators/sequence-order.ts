import type { SpriteId } from '@/content/sprites';

import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level, Option } from '../types';
import { levelParams } from './helpers';

const ID = 'sequence-order';

/**
 * „Kas po ko?“ (`09-uzduociu-planas.md` G6 „Dienos tvarka“, iš gyvenimo). Paveikslėliai sumaišyti apačioje —
 * vaikas spaudžia juos iš eilės (UI `orderSlots`: pirmas paspaustas → pirma vieta).
 * Ne viena „dienos tvarka“ (po 2–3 kartų atsimintų) — keli pasakojimai: diena, viščiukas, žmogus, metų laikai,
 * augalas, lietus, obuolys, duona. Paveikslėliai niekada nebūna jau teisinga tvarka (tada užtektų spausti iš kairės).
 *  L1 3 paveikslėliai, paprasčiausi pasakojimai · L2 3 paveikslėliai, visi (be metų laikų)
 *  L3 visas pasakojimas (3–4) · L4 + vienas paveikslėlis netinka (iš kito pasakojimo)
 *  L5 visas pasakojimas + tiek netinkančių, kad iš viso būtų 5 paveikslėliai.
 * Netinkantis imamas iš kitos grupės (`group`), kad nebūtų ginčytinas (🌷 pavasaris ≠ 🌸 žiedas iš obuolio).
 */
type Story = {
  id: string;
  steps: SpriteId[];
  /** netinkantis paveikslėlis imamas tik iš kitos grupės */
  group: 'day' | 'life' | 'nature';
  /** nuo kurio lygio (metų laikai — tik visi 4, nes „pradėk nuo pavasario“) */
  minLevel: Level;
  easy?: true;
  prompt: string;
  explain: string;
};

const ORDER = 'Kas buvo pirma, o kas vėliau? Sudėk iš eilės.';
const STORIES: Story[] = [
  {
    id: 'day',
    steps: ['alarm', 'bowl', 'kindergarten', 'bed'],
    group: 'day',
    minLevel: 1,
    easy: true,
    prompt: 'Ką darai pirmiausia, o ką vėliau? Sudėk iš eilės.',
    explain: 'Atsibundi, valgai pusryčius, eini į darželį, o vakare – miegoti!',
  },
  {
    id: 'chick',
    steps: ['egg', 'hatchling', 'chick', 'hen'],
    group: 'life',
    minLevel: 1,
    easy: true,
    prompt: ORDER,
    explain: 'Iš kiaušinio išsirita viščiukas, o užaugęs tampa višta!',
  },
  {
    id: 'human',
    steps: ['baby', 'girl', 'mom', 'grandma'],
    group: 'life',
    minLevel: 1,
    easy: true,
    prompt: ORDER,
    explain: 'Iš pradžių kūdikis, paskui mergaitė, mama, o vėliau – močiutė!',
  },
  {
    id: 'seasons',
    steps: ['spring', 'summer', 'autumn', 'winter'],
    group: 'nature',
    minLevel: 3,
    prompt: 'Sudėk metų laikus iš eilės. Pradėk nuo pavasario.',
    explain: 'Pavasaris, vasara, ruduo, žiema – ir vėl pavasaris!',
  },
  {
    id: 'plant',
    steps: ['seed', 'sprout', 'sunflower'],
    group: 'nature',
    minLevel: 1,
    easy: true,
    prompt: ORDER,
    explain: 'Iš sėklos išdygsta daigas, o iš jo išauga saulėgrąža!',
  },
  {
    id: 'rain',
    steps: ['cloud', 'rain', 'rainbow'],
    group: 'nature',
    minLevel: 1,
    easy: true,
    prompt: ORDER,
    explain: 'Atplaukė debesis, palijo, o paskui pasirodė vaivorykštė!',
  },
  {
    id: 'apple',
    steps: ['flower', 'apple', 'pie'],
    group: 'nature',
    minLevel: 2,
    prompt: ORDER,
    explain: 'Iš žiedo užauga obuolys, o iš obuolių iškepam pyragą!',
  },
  {
    id: 'bread',
    steps: ['wheat', 'bread', 'sandwich'],
    group: 'nature',
    minLevel: 2,
    prompt: ORDER,
    explain: 'Iš grūdų kepama duona, o iš duonos – sumuštinis!',
  },
];

const LEVELS: Record<number, { steps: 'three' | 'all'; easyOnly: boolean; total: number }> = {
  1: { steps: 'three', easyOnly: true, total: 0 },
  2: { steps: 'three', easyOnly: false, total: 0 },
  3: { steps: 'all', easyOnly: false, total: 0 },
  4: { steps: 'all', easyOnly: false, total: -1 }, // -1 = vienas netinkantis
  5: { steps: 'all', easyOnly: false, total: 5 },
};

const EXTRA = ' Vienas paveikslėlis čia netinka.';
const EXTRA_MANY = ' Kai kurie paveikslėliai čia netinka.';

export const sequenceOrder: Generator = {
  id: ID,
  skillId: 'logic',
  title: 'Kas po ko?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const pool = STORIES.filter((s) => s.minLevel <= level && (!p.easyOnly || s.easy));
    const story = rng.pick(pool);

    // 3 iš 4 — išmetamas vienas, tvarka išlieka
    let steps = story.steps;
    if (p.steps === 'three' && steps.length > 3) {
      const drop = rng.int(0, steps.length - 1);
      steps = steps.filter((_, i) => i !== drop);
    }

    const extraCount = p.total === -1 ? 1 : p.total > 0 ? Math.max(0, p.total - steps.length) : 0;
    const others = STORIES.filter((s) => s.group !== story.group).flatMap((s) => s.steps);
    const extras = rng.sample(
      others.filter((id) => !steps.includes(id)),
      extraCount,
    );

    const right = steps.map((sprite, i) => ({ id: `s${i}`, sprite }));
    const all = [...right, ...extras.map((sprite, i) => ({ id: `x${i}`, sprite }))];
    // niekada jau teisinga tvarka iš kairės
    let shuffled = rng.shuffle(all);
    while (right.every((r, i) => shuffled[i]!.id === r.id)) {
      shuffled = rng.shuffle(all);
    }
    const options: Option[] = shuffled.map((o) => ({
      id: o.id,
      item: { kind: 'sprite', sprite: o.sprite },
    }));
    const prompt = story.prompt + (extraCount === 0 ? '' : extraCount === 1 ? EXTRA : EXTRA_MANY);

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt),
      visual: { kind: 'none' },
      interaction: { kind: 'orderSlots', options },
      solution: { kind: 'order', ids: right.map((r) => r.id) },
      explain: speak(story.explain),
    };
  },
  phrases() {
    return STORIES.flatMap((s) => [s.prompt, s.prompt + EXTRA, s.prompt + EXTRA_MANY, s.explain]);
  },
};

/** Testams: pasakojimai (tvarka teisinga, netinkantys — iš kitos grupės). */
export const SEQUENCE_STORIES = STORIES;
