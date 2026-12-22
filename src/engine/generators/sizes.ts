import { SPRITE_IDS, SPRITES, type Sprite, type SpriteId } from '@/content/sprites';

import { capitalize } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Item, Level, Option } from '../types';
import { levelParams } from './helpers';

// ─── Kam kuris tinka? (Trys meškiukai) ────────────────────────────────────────

const SIZE_ID = 'size-order';
/**
 * Pasaka „Trys meškiukai“: viršuje meškiukai nuo mažiausio iki didžiausio, apačioje — jų lovytės / kėdutės /
 * dubenėliai sumaišyti. „Kurioje lovytėje miegos mažasis meškiukas?“ — reikia sulyginti dydį su dydžiu.
 * Founderis 2026-11-29: senas „Kuris obuolys didžiausias?“ dukrai „neįdomus“ → pakeista į istoriją.
 *  L1 2 meškiukai (mažas / didelis) · L2 3, klausiama mažojo / didžiojo (lovytės, kėdutės, dubenėliai)
 *  L3 3, klausiama ir vidutinio, visi daiktai · L4 3, dydžiai artimesni · L5 3, dar artimesni.
 */
type Size = 'small' | 'mid' | 'big';
/**
 * Kamuolys ir mašinėlė — kad ★–★★ (2 dydžiai) būtų 10 skirtingų klausimų, ne 6: sesijoje (8) tas pats
 * „Ant kurios kėdutės sės mažasis meškiukas?“ kartojosi (2026-12-22).
 */
const ALL_THINGS: Thing[] = ['bed', 'chair', 'bowl', 'ball', 'car'];
const SIZE_LEVELS: Record<number, { scales: number[]; asks: Size[]; things: Thing[] }> = {
  // visi daiktai nuo L1 — kitaip ★ turėjo tik 2 skirtingas užduotis (founderis 2026-12-14: „kartojasi“)
  1: { scales: [0.5, 1], asks: ['small', 'big'], things: ALL_THINGS },
  2: { scales: [0.45, 0.72, 1], asks: ['small', 'big'], things: ALL_THINGS },
  3: { scales: [0.45, 0.72, 1], asks: ['small', 'mid', 'big'], things: ALL_THINGS },
  4: { scales: [0.55, 0.78, 1], asks: ['small', 'mid', 'big'], things: ALL_THINGS },
  5: {
    scales: [0.65, 0.83, 1],
    asks: ['mid', 'mid', 'small', 'big'],
    things: ALL_THINGS,
  },
};
type Thing = 'bed' | 'chair' | 'bowl' | 'ball' | 'car';
/** Įvardžiuotinė forma: „mažasis meškiukas“ */
const BEAR: Record<Size, string> = { small: 'mažasis', mid: 'vidutinis', big: 'didysis' };
const THING_PROMPT: Record<Thing, (who: string) => string> = {
  bed: (w) => `Kurioje lovytėje miegos ${w} meškiukas?`,
  chair: (w) => `Ant kurios kėdutės sės ${w} meškiukas?`,
  bowl: (w) => `Iš kurio dubenėlio valgys ${w} meškiukas?`,
  ball: (w) => `Kuriuo kamuoliu žais ${w} meškiukas?`,
  car: (w) => `Kuria mašinėle važiuos ${w} meškiukas?`,
};
const sizePrompt = (thing: Thing, size: Size) => THING_PROMPT[thing](BEAR[size]);
/** „Mažam meškiukui – maža lovytė!“ */
const FOR: Record<Size, string> = { small: 'Mažam', mid: 'Vidutiniam', big: 'Dideliam' };
const ADJ: Record<Size, { m: string; f: string }> = {
  small: { m: 'mažas', f: 'maža' },
  mid: { m: 'vidutinis', f: 'vidutinė' },
  big: { m: 'didelis', f: 'didelė' },
};
const sizeExplain = (thing: Thing, size: Size) => {
  const n = SPRITES[thing].noun;
  return `${FOR[size]} meškiukui – ${ADJ[size][n.gender]} ${n.nomSg}!`;
};

export const sizeOrder: Generator = {
  id: SIZE_ID,
  skillId: 'sizes',
  title: 'Kam kuris tinka?',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SIZE_LEVELS, level, SIZE_ID);
    const thing = rng.pick(p.things);
    // su 2 meškiukais „vidutinio“ nėra
    const size = rng.pick(p.asks.filter((a) => p.scales.length === 3 || a !== 'mid'));
    const rank = size === 'small' ? 0 : size === 'big' ? p.scales.length - 1 : 1;
    const want = p.scales[rank]!;
    const scales = rng.shuffle(p.scales);
    const options: Option[] = scales.map((scale, i) => ({
      id: `s${i}`,
      item: { kind: 'sprite', sprite: thing, scale },
    }));

    return {
      id: `${SIZE_ID}:${seed}`,
      generatorId: SIZE_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(sizePrompt(thing, size)),
      // meškiukai — kaip pasakoje, nuo mažiausio iki didžiausio
      visual: {
        kind: 'sequence',
        large: true,
        items: p.scales.map((scale) => ({ kind: 'sprite', sprite: 'teddy', scale })),
      },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: `s${scales.indexOf(want)}` },
      explain: speak(sizeExplain(thing, size)),
    };
  },
  phrases() {
    const things = ALL_THINGS;
    const sizes: Size[] = ['small', 'mid', 'big'];
    return things.flatMap((t) => sizes.flatMap((z) => [sizePrompt(t, z), sizeExplain(t, z)]));
  },
};

// ─── Kieno šešėlis? ──────────────────────────────────────────────────────────

const SHADOW_ID = 'shadow-match';
/**
 * Šešėlis (`silhouette` — tas pats sprite, CSS juodas) ir spalvoti variantai. Founderis 2026-11-29: „per lengvas“ →
 * nuo L3 svarbi ne tik forma, bet ir KRYPTIS (veidrodis / aukštyn kojom), ir atvirkščia užduotis.
 *  L1 šešėlis + 3 daiktai iš skirtingų kategorijų · L2 šešėlis + 4 tos pačios kategorijos
 *  L3 ATVIRKŠČIAI: spalvotas daiktas + 3 šešėliai tos pačios kategorijos
 *  L4 šešėlis + tas pats daiktas 3 kryptimis (normalus / veidrodis / aukštyn kojom)
 *  L5 ATVIRKŠČIAI su kryptimis: spalvotas daiktas + 4 jo šešėliai skirtingomis kryptimis.
 * Kryptims — tik nesimetriški objektai (`ASYMMETRIC`), kad visi variantai tikrai skirtųsi.
 */
type ShadowMode = 'apart' | 'near' | 'reverse' | 'orient' | 'reverseOrient';
const SHADOW_LEVELS: Record<number, { options: number; mode: ShadowMode }> = {
  1: { options: 3, mode: 'apart' },
  2: { options: 4, mode: 'near' },
  3: { options: 3, mode: 'reverse' },
  4: { options: 3, mode: 'orient' },
  5: { options: 4, mode: 'reverseOrient' },
};
/** Atrodo kitaip veidrodyje ir apvertus (emoji ir būsimi paveikslėliai — iš šono). */
const ASYMMETRIC: SpriteId[] = ['banana', 'duck', 'fish', 'car', 'pear', 'balloon', 'hen', 'chick'];
const ORIENTS: { mirrored?: boolean; upsideDown?: boolean }[] = [
  {},
  { mirrored: true },
  { upsideDown: true },
  { mirrored: true, upsideDown: true },
];
const SHADOW_PROMPT = 'Kieno čia šešėlis?';
const REVERSE_PROMPT = 'Kuris šešėlis jo?';
const ORIENT_PROMPT = 'Kuris tiksliai tinka prie šešėlio? Žiūrėk atidžiai!';
const REVERSE_ORIENT_PROMPT = 'Kuris šešėlis tiksliai jo? Žiūrėk atidžiai!';
const cat = (id: SpriteId): Sprite['category'] => SPRITES[id].category;

export const shadowMatch: Generator = {
  id: SHADOW_ID,
  skillId: 'logic',
  title: 'Kieno šešėlis',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(SHADOW_LEVELS, level, SHADOW_ID);
    const orient = p.mode === 'orient' || p.mode === 'reverseOrient';
    const reverse = p.mode === 'reverse' || p.mode === 'reverseOrient';
    const target = rng.pick(orient ? ASYMMETRIC : SPRITE_IDS);
    const k = p.options - 1;

    // variantai: kiti daiktai (L1–3) arba tas pats daiktas kitomis kryptimis (L4–5)
    let items: Item[];
    let answer: Item;
    if (orient) {
      const looks = rng.shuffle(ORIENTS).slice(0, p.options);
      items = looks.map((o) => ({ kind: 'sprite', sprite: target, ...o }));
      answer = items[0]!;
    } else {
      const others = rng.shuffle(SPRITE_IDS.filter((id) => id !== target));
      let wrong: SpriteId[];
      if (p.mode === 'apart') {
        // po vieną iš skirtingų kategorijų, ne taikinio
        const seen = new Set([cat(target)]);
        wrong = others.filter((id) => !seen.has(cat(id)) && seen.add(cat(id))).slice(0, k);
      } else {
        const near = others.filter((id) => cat(id) === cat(target));
        wrong = [...near, ...others.filter((id) => cat(id) !== cat(target))].slice(0, k);
      }
      answer = { kind: 'sprite', sprite: target };
      items = [answer, ...wrong.map((id): Item => ({ kind: 'sprite', sprite: id }))];
    }
    const shown = rng.shuffle(items);
    // atvirkščiai: viršuje spalvotas, variantai — šešėliai; kitaip — viršuje šešėlis
    const asShadow = (it: Item): Item => (it.kind === 'sprite' ? { ...it, silhouette: true } : it);
    const options: Option[] = shown.map((it, i) => ({
      id: `h${i}`,
      item: reverse ? asShadow(it) : it,
    }));
    const top = reverse ? answer : asShadow(answer);
    const prompt =
      p.mode === 'orient'
        ? ORIENT_PROMPT
        : p.mode === 'reverseOrient'
          ? REVERSE_ORIENT_PROMPT
          : reverse
            ? REVERSE_PROMPT
            : SHADOW_PROMPT;

    return {
      id: `${SHADOW_ID}:${seed}`,
      generatorId: SHADOW_ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(prompt),
      visual: { kind: 'group', item: top, count: 1, layout: 'row' },
      interaction: { kind: 'choice', options },
      solution: { kind: 'choice', optionId: `h${shown.indexOf(answer)}` },
      explain: speak(`${capitalize(SPRITES[target].noun.nomSg)}!`),
    };
  },
  phrases() {
    return [
      SHADOW_PROMPT,
      REVERSE_PROMPT,
      ORIENT_PROMPT,
      REVERSE_ORIENT_PROMPT,
      // ASYMMETRIC — ir objektai ne iš SPRITE_IDS (višta, viščiukas)
      ...new Set(
        [...SPRITE_IDS, ...ASYMMETRIC].map((id) => `${capitalize(SPRITES[id].noun.nomSg)}!`),
      ),
    ];
  },
};
