import { numberToWords, tensOnesWords } from '../lt';
import { createRng, type Rng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams, num, range } from './helpers';

/**
 * 1 klasė, pirmas modulis „Iš ko sudėtas skaičius?“ (`docs/product/13-uzduoteliu-auditas.md`, BP 1–4 kl.,
 * 1 kl. 1.1: skaičiai 0–100, skaičiaus sandara). Trys veiklos — ta pati sąvoka trimis vaizdais:
 *  1. „Surišk dešimtį“ — pagaliukai: 10 pavienių → 1 ryšulys (ir atvirkščiai — atrišk);
 *  2. „Dešimtys ir vienetai“ — strypeliai ir kubeliai: sudėliok 34, atskirk 34 nuo 43, nulio vieta (30 / 3);
 *  3. „Kur skaičių tiesėje?“ — 34 tarp 30 ir 40.
 * Visi trys — vienas įgūdis `place-value` (lygis bendras, kaip „Skaičių eilė“).
 */
const SKILL = 'place-value';

/** „Trys dešimtys ir keturi vienetai – trisdešimt keturi.“ — po teisingo atsakymo, visose trijose veiklose. */
export const placeExplain = (tens: number, ones: number) =>
  `${tensOnesWords(tens, ones)} – ${numberToWords(tens * 10 + ones)}.`;

/** Skaitmenys sukeisti (34 → 43) arba „pamirštas nulis“ (30 → 3, 3 → 30) — dažniausia pirmoko klaida. */
export const digitSwap = (n: number): number | null => {
  const t = Math.floor(n / 10);
  const u = n % 10;
  if (u === 0) {
    return t > 0 ? t : null;
  }
  return u === t ? null : u * 10 + t;
};

/**
 * Variantai: teisingas + klaidingi iš prioritetinių grupių (grupės viduje — atsitiktine tvarka),
 * tik [min, max] ribose ir unikalūs; trūkstant — ±1, ±2. Sumaišyti.
 */
function pickValues(
  rng: Rng,
  correct: number,
  groups: (number | null)[][],
  count: number,
  ok: (v: number) => boolean,
): number[] {
  const out = [correct];
  const fallback = [correct + 1, correct - 1, correct + 2, correct - 2, correct + 3];
  for (const v of [...groups.flatMap((g) => rng.shuffle(g)), ...fallback]) {
    if (out.length >= count) {
      break;
    }
    if (v !== null && Number.isInteger(v) && ok(v) && !out.includes(v)) {
      out.push(v);
    }
  }
  return rng.shuffle(out);
}

const toOptions = (values: number[], correct: number, item: (v: number) => Item = num) => {
  const options: Option[] = values.map((v, i) => ({ id: `o${i}`, item: item(v) }));
  const correctId = options[values.indexOf(correct)]!.id;
  return { options, correctId };
};

// ─── 1. Surišk dešimtį ────────────────────────────────────────────────────────

type Ask = 'loose' | 'total' | 'tens';
type BundleSpec = { bundles: [number, number]; loose: [number, number]; asks: Ask[] };

/**
 * Pagaliukai (kaip pirmokų suolo pagaliukai su gumyte). Surišama visada lygiai viena dešimtis (pavienių 10–19),
 * kad vaikas spaudinėtų tiksliai iki 10 ir pamatytų „1 ryšulys + likę“. Klausimas — tik surišus.
 *  L1 11–19 pagaliukų → „kiek liko pavienių?“ (14 → 4)
 *  L2 10–19 (ir 10 → liko 0), klausiama ir „kiek iš viso?“ (dešimtis + vienetai = 14)
 *  L3 jau yra 1–3 ryšuliai + 10–19 pavienių → skaičius iki 49
 *  L4 1–5 ryšuliai; „kiek dabar dešimčių?“; ⅓ — atvirkščiai: atrišk dešimtį (34 → 2 ryšuliai + 14)
 *  L5 iki 99, dažniau lygiai 10 pavienių (nulio vieta: 40, ne 4); atrišus — ir „kiek iš viso?“ (nepasikeitė!)
 */
const BUNDLE_LEVELS: Record<number, { tie: BundleSpec; untie?: BundleSpec; zero: number }> = {
  1: { tie: { bundles: [0, 0], loose: [11, 19], asks: ['loose'] }, zero: 0 },
  2: { tie: { bundles: [0, 0], loose: [10, 19], asks: ['loose', 'total'] }, zero: 0 },
  3: { tie: { bundles: [1, 3], loose: [10, 19], asks: ['total', 'loose'] }, zero: 0 },
  4: {
    tie: { bundles: [1, 5], loose: [10, 19], asks: ['total', 'tens'] },
    untie: { bundles: [2, 5], loose: [0, 9], asks: ['loose'] },
    zero: 0,
  },
  5: {
    tie: { bundles: [2, 8], loose: [10, 19], asks: ['total', 'tens'] },
    untie: { bundles: [2, 8], loose: [0, 9], asks: ['loose', 'total'] },
    zero: 0.25,
  },
};

const ASK_TEXT: Record<Ask, string> = {
  loose: 'Kiek dabar pavienių?',
  total: 'Kiek pagaliukų iš viso?',
  tens: 'Kiek dabar dešimčių?',
};
export const bundlePrompt = (action: 'tie' | 'untie', ask: Ask) =>
  `${action === 'tie' ? 'Surišk dešimt pagaliukų.' : 'Atrišk vieną dešimtį.'} ${ASK_TEXT[ask]}`;

const BUNDLE_ID = 'bundle-tens';

export const bundleTens: Generator = {
  id: BUNDLE_ID,
  skillId: SKILL,
  title: 'Surišk dešimtį',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(BUNDLE_LEVELS, level, BUNDLE_ID);
    const action = p.untie && rng.next() < 1 / 3 ? 'untie' : 'tie';
    const spec = action === 'untie' ? p.untie! : p.tie;
    const bundles = rng.int(...spec.bundles);
    const loose = action === 'tie' && rng.next() < p.zero ? 10 : rng.int(...spec.loose);
    const ask = rng.pick(spec.asks);
    // po veiksmo: T dešimčių ir U pavienių; skaičius nesikeičia
    const tens = action === 'tie' ? bundles + 1 : bundles - 1;
    const ones = action === 'tie' ? loose - 10 : loose + 10;
    const total = tens * 10 + ones;

    const [correct, groups, max]: [number, (number | null)[][], number] =
      ask === 'loose'
        ? // nesurišo / neatrišo (visi pavieniai kaip buvo), ±1
          [ones, [[loose], [ones + 1, ones - 1]], 19]
        : ask === 'tens'
          ? // pamiršo naują ryšulį; suskaičiavo vienetus
            [tens, [[tens - 1], [tens + 1, ones]], 9]
          : // 34 ↔ 43, 30 → 3; nesuskaičiavo naujo ryšulio (−10) arba dukart (+10)
            [total, [[digitSwap(total)], [total - 10, total + 10]], 99];
    const values = pickValues(rng, correct, groups, 3, (v) => v >= 0 && v <= max);
    const { options, correctId } = toOptions(values, correct);

    return {
      id: `${BUNDLE_ID}:${seed}`,
      generatorId: BUNDLE_ID,
      skillId: SKILL,
      level,
      seed,
      prompt: speak(bundlePrompt(action, ask)),
      visual: { kind: 'none' },
      interaction: { kind: 'bundle', bundles, loose, action, options },
      solution: { kind: 'choice', optionId: correctId },
      explain: speak(placeExplain(tens, ones)),
    };
  },
  phrases() {
    const out = new Set<string>();
    for (const p of Object.values(BUNDLE_LEVELS)) {
      for (const [action, spec] of [
        ['tie', p.tie],
        ['untie', p.untie],
      ] as const) {
        if (!spec) {
          continue;
        }
        for (const ask of spec.asks) {
          out.add(bundlePrompt(action, ask));
        }
        for (const b of range(...spec.bundles)) {
          for (const l of range(...spec.loose)) {
            out.add(action === 'tie' ? placeExplain(b + 1, l - 10) : placeExplain(b - 1, l + 10));
          }
        }
      }
    }
    return [...out];
  },
};

// ─── 2. Dešimtys ir vienetai ──────────────────────────────────────────────────

type Mode = 'build' | 'read' | 'pick';

/**
 * Strypelis = dešimtis (10 kubelių), kubelis = vienetas. Trys būdai — ta pati sąvoka:
 *  build — „Sudėliok skaičių 34“: vaikas deda 3 strypelius ir 4 kubelius (manipuliacija, ✓);
 *  read  — matai strypelius ir kubelius → „Koks čia skaičius?“ (klaidingi: 43, 24/44);
 *  pick  — matai skaičių 34 → kuris paveikslėlis? (3|4 prieš 4|3 — skaitmens vieta).
 * Nulis (`zero`): 30 = 3 strypeliai be kubelių, 3 = tik kubeliai — „pamirštas nulis“ (30 ↔ 3) tarp klaidingų.
 *  L1 sudėliok 10–29 · L2 + „koks skaičius?“, iki 59 · L3 + „kur 34?“, ir vienženkliai (0 dešimčių)
 *  L4 iki 99 · L5 1–99, dažniau su nuliu.
 * „Kur 34?“ paveikslėliuose iki 5 strypelių ir 5 kubelių — kad 3 variantai tilptų telefone.
 */
const TENS_LEVELS: Record<number, { modes: Mode[]; tens: [number, number]; zero: number }> = {
  1: { modes: ['build'], tens: [1, 2], zero: 0.15 },
  2: { modes: ['build', 'read'], tens: [1, 5], zero: 0.2 },
  3: { modes: ['build', 'read', 'pick'], tens: [0, 5], zero: 0.3 },
  4: { modes: ['build', 'read', 'pick'], tens: [1, 9], zero: 0.25 },
  5: { modes: ['build', 'read', 'pick'], tens: [0, 9], zero: 0.35 },
};
const PICK_MAX = 5;

export const buildPrompt = (n: number) => `Sudėliok skaičių ${numberToWords(n)}.`;
export const READ_PROMPT = 'Koks čia skaičius?';
export const pickPrompt = (n: number) => `Kur skaičius ${numberToWords(n)}?`;

const blocks = (v: number): Item => ({ kind: 'blocks', tens: Math.floor(v / 10), ones: v % 10 });

/**
 * Dešimtys ir vienetai pagal lygį (vienetų ≤ `uMax`); `zero` — tikimybė, kad bus 30 (be vienetų)
 * arba 3 (be dešimčių — tik jei lygis leidžia 0 dešimčių).
 */
function tensOnesFor(rng: Rng, [tMin, tMax]: [number, number], uMax: number, zero: number) {
  if (rng.next() < zero) {
    return tMin === 0 && rng.next() < 0.5
      ? { tens: 0, ones: rng.int(1, uMax) }
      : { tens: rng.int(Math.max(1, tMin), tMax), ones: 0 };
  }
  return { tens: rng.int(Math.max(1, tMin), tMax), ones: rng.int(1, uMax) };
}

/** Visos poros, kurias `tensOnesFor` gali grąžinti (frazėms). */
function allTensOnes([tMin, tMax]: [number, number], uMax: number, zero: number) {
  const out: [number, number][] = [];
  for (let t = tMin; t <= tMax; t++) {
    for (let u = 0; u <= uMax; u++) {
      const isZeroCase = t === 0 || u === 0;
      if ((t === 0 && u === 0) || (isZeroCase && zero === 0)) {
        continue;
      }
      out.push([t, u]);
    }
  }
  return out;
}

const TENS_ID = 'tens-ones';

export const tensOnes: Generator = {
  id: TENS_ID,
  skillId: SKILL,
  title: 'Dešimtys ir vienetai',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(TENS_LEVELS, level, TENS_ID);
    const mode = rng.pick(p.modes);
    const { tens, ones } =
      mode === 'pick'
        ? tensOnesFor(rng, [p.tens[0], Math.min(p.tens[1], PICK_MAX)], PICK_MAX, p.zero)
        : tensOnesFor(rng, p.tens, 9, p.zero);
    const n = tens * 10 + ones;
    const base = {
      id: `${TENS_ID}:${seed}`,
      generatorId: TENS_ID,
      skillId: SKILL,
      level,
      seed,
      explain: speak(placeExplain(tens, ones)),
    };

    if (mode === 'build') {
      return {
        ...base,
        prompt: speak(buildPrompt(n)),
        visual: { kind: 'none' },
        interaction: { kind: 'build', target: n },
        solution: { kind: 'build', tens, ones },
      };
    }
    const swap = digitSwap(n);
    if (mode === 'read') {
      const values = pickValues(rng, n, [[swap], [n - 10, n + 10]], 3, (v) => v >= 1 && v <= 99);
      const { options, correctId } = toOptions(values, n);
      return {
        ...base,
        prompt: speak(READ_PROMPT),
        visual: { kind: 'group', item: blocks(n), count: 1, layout: 'row' },
        interaction: { kind: 'choice', options },
        solution: { kind: 'choice', optionId: correctId },
      };
    }
    // pick: skaičius → paveikslėlis; klaidingi — sukeisti skaitmenys, ±1 kubelis / strypelis
    const values = pickValues(
      rng,
      n,
      [[swap], [n + 1, n - 1, n + 10, n - 10]],
      3,
      (v) => v >= 1 && v <= 99 && Math.floor(v / 10) <= PICK_MAX && v % 10 <= PICK_MAX,
    );
    const { options, correctId } = toOptions(values, n, blocks);
    return {
      ...base,
      prompt: speak(pickPrompt(n)),
      visual: { kind: 'group', item: num(n), count: 1, layout: 'row' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: correctId },
    };
  },
  phrases() {
    const out = new Set<string>([READ_PROMPT]);
    for (const p of Object.values(TENS_LEVELS)) {
      for (const [t, u] of allTensOnes(p.tens, 9, p.zero)) {
        out.add(placeExplain(t, u));
        out.add(buildPrompt(t * 10 + u));
      }
      if (p.modes.includes('pick')) {
        const tens: [number, number] = [p.tens[0], Math.min(p.tens[1], PICK_MAX)];
        for (const [t, u] of allTensOnes(tens, PICK_MAX, p.zero)) {
          out.add(pickPrompt(t * 10 + u));
        }
      }
    }
    return [...out];
  },
};

// ─── 3. Kur skaičių tiesėje? ──────────────────────────────────────────────────

type LineSpec = {
  /** tiesės pradžia — kelinta dešimtis (30 → 3) */
  fromTens: [number, number];
  /** 'mid' — parašyti galai ir vidurys (30, 35, 40); 'ends' — tik galai; 'one' — tik vienas galas */
  labels: 'mid' | 'ends' | 'one';
  /** tiesė 0–100 kas 10 (dešimtys), ne atkarpa kas 1 */
  byTens?: boolean;
};

/**
 * Tiesė visada turi 11 brūkšnelių (telpa telefone); skaičiai parašyti ne visur — vaikas skaičiuoja brūkšnelius
 * nuo parašyto. Atsakymas — paspausti (ar nutempti žymeklį) ir ✓.
 *  L1 10–20, parašyta 10, 15, 20 · L2 bet kuri dešimtis (30–40), su viduriu · L3 tik galai
 *  L4 visa tiesė 0–100 kas dešimt (kur 60?) · L5 parašytas tik vienas galas (skaičiuoti nuo jo, kartais atgal).
 * Vidurio skaičius (35), kai jis parašytas, neklausiamas.
 */
const LINE_LEVELS: Record<number, LineSpec> = {
  1: { fromTens: [1, 1], labels: 'mid' },
  2: { fromTens: [2, 8], labels: 'mid' },
  3: { fromTens: [1, 9], labels: 'ends' },
  4: { fromTens: [0, 0], labels: 'mid', byTens: true },
  5: { fromTens: [0, 9], labels: 'one' },
};

export const linePrompt = (n: number) => `Pažymėk tiesėje skaičių ${numberToWords(n)}.`;

const LINE_ID = 'line-place';

/** Kurie skaičiai tiesėje klausiami (be galų ir be parašyto vidurio). */
const lineTargets = (from: number, step: number, labels: LineSpec['labels']) =>
  range(1, 9)
    .filter((k) => !(labels === 'mid' && k === 5))
    .map((k) => from + k * step);

export const linePlace: Generator = {
  id: LINE_ID,
  skillId: SKILL,
  title: 'Kur skaičių tiesėje?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LINE_LEVELS, level, LINE_ID);
    const step = p.byTens ? 10 : 1;
    const from = rng.int(...p.fromTens) * 10;
    const to = from + 10 * step;
    const target = rng.pick(lineTargets(from, step, p.labels));
    const labels =
      p.labels === 'mid'
        ? [from, from + 5 * step, to]
        : p.labels === 'ends'
          ? [from, to]
          : [rng.pick([from, to])];

    return {
      id: `${LINE_ID}:${seed}`,
      generatorId: LINE_ID,
      skillId: SKILL,
      level,
      seed,
      prompt: speak(linePrompt(target)),
      visual: { kind: 'none' },
      interaction: { kind: 'markLine', from, to, step, labels },
      solution: { kind: 'hop', value: target },
      explain: speak(placeExplain(Math.floor(target / 10), target % 10)),
    };
  },
  phrases() {
    const out = new Set<string>();
    for (const p of Object.values(LINE_LEVELS)) {
      const step = p.byTens ? 10 : 1;
      for (const t of range(...p.fromTens)) {
        for (const n of lineTargets(t * 10, step, p.labels)) {
          out.add(linePrompt(n));
          out.add(placeExplain(Math.floor(n / 10), n % 10));
        }
      }
    }
    return [...out];
  },
};
