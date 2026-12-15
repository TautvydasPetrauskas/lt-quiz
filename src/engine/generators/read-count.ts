import { READ_WORDS } from '@/content/letters';
import { SPRITES, type SpriteId } from '@/content/sprites';

import { capitalize, nounForCount, numberToWords } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { levelParams } from './helpers';

/**
 * „Perskaityk ir paspausk“ — pirmos frazės po žodžių (raidės → skiemenys → žodžiai → **frazė**).
 * Ekrane parašyta „DU GRYBAI“, išmėtyti įvairūs objektai; vaikas pažymi tiek tų, kiek parašyta, ir ✓.
 * Balsas frazės NEPASAKO — reikia perskaityti ir ką (daiktavardis), ir kiek (skaičius). Skaičiavimą iki 5
 * vaikas jau moka, todėl naujas tik skaitymas. Objektų daugiau nei reikia — reikia sustoti laiku.
 *  L1 skaičius skaitmeniu („2 GRYBAI“), 1–3, dvi objektų rūšys
 *  L2 skaičius žodžiu („DU GRYBAI“), 1–3, dvi rūšys
 *  L3 žodžiu iki 5, trys rūšys; klaidinanti rūšis — ta pačia raide (BANANAI / BALIONAI)
 *  L4 tas pats mažosiomis raidėmis
 *  L5 mažosiomis, ilgi žodžiai (saldainiai / sausainiai, kiaušiniai / kamuoliai)
 * Objektų iš viso ≤ 14 (telpa telefone, taikiniai ≥ 56 px).
 *
 * Triukas „rinkis gausiausią grupę“ (Codex auditas 2026-12-15: tinkamų buvo vienintelė gausiausia 70–91 %):
 * viena kita rūšis („varžovė“) turi irgi ≥ n objektų — kartais daugiau, kartais lygiai, kartais mažiau nei
 * tinkamų. Pakeitus vien daiktavardį, tame pačiame paveiksle irgi būtų ką žymėti — reikia perskaityti žodį.
 */
const LEVELS: Record<
  number,
  { n: [number, number]; words: boolean; kinds: number; lower: boolean; long: boolean }
> = {
  1: { n: [1, 3], words: false, kinds: 2, lower: false, long: false },
  2: { n: [1, 3], words: true, kinds: 2, lower: false, long: false },
  3: { n: [2, 5], words: true, kinds: 3, lower: false, long: false },
  4: { n: [2, 5], words: true, kinds: 3, lower: true, long: false },
  5: { n: [2, 5], words: true, kinds: 3, lower: true, long: true },
};
const N_MAX = 5;

/**
 * Tik daiktai, kurių paveikslėlio daiktavardis = skaitymo žodis (KATĖ rodoma kaip katinas — netinka),
 * ir kuriuos natūralu skaičiuoti (ne mama, ne metų laikai).
 */
export const COUNTABLE: SpriteId[] = READ_WORDS.filter(
  (w) =>
    SPRITES[w.sprite].noun.nomSg === w.word &&
    !['mom', 'girl', 'grandma', 'baby', 'winter', 'autumn', 'summer'].includes(w.sprite),
).map((w) => w.sprite);

export const READ_COUNT_PROMPT = 'Perskaityk ir paspausk.';
/** „du grybai“ — be didžiosios, kad tiktų ir ekranui (upper/lower), ir balsui */
export const phrase = (n: number, id: SpriteId) =>
  `${numberToWords(n, SPRITES[id].noun.gender)} ${nounForCount(n, SPRITES[id].noun)}`;
const explain = (n: number, id: SpriteId) => `${capitalize(phrase(n, id))}!`;

export const readCount: Generator = {
  id: 'read-count',
  skillId: 'reading',
  title: 'Perskaityk ir paspausk',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, this.id);
    const pool = p.long ? COUNTABLE.filter((id) => SPRITES[id].noun.nomSg.length >= 8) : COUNTABLE;
    const target = rng.pick(pool);
    const n = rng.int(p.n[0], p.n[1]);
    const first = SPRITES[target].noun.nomSg[0];

    // kitos rūšys: nuo L3 pirmiau ta pačia raide (reikia skaityti visą žodį, ne pirmą raidę)
    const rest = COUNTABLE.filter((id) => id !== target);
    const same =
      p.kinds > 2 ? rng.shuffle(rest.filter((id) => SPRITES[id].noun.nomSg[0] === first)) : [];
    const others = [...same, ...rng.shuffle(rest.filter((id) => !same.includes(id)))].slice(
      0,
      p.kinds - 1,
    );

    // tinkamų daugiau nei reikia (+1–2); varžovės — irgi ≥ n; likusių — po 2–3; iš viso ≤ 14
    const targets = Math.min(n + rng.int(1, 2), N_MAX + 1);
    const [rival, ...rest2] = others;
    // varžovė: ±1 nuo tinkamų (≈ ⅓ daugiau, ⅓ lygiai, ⅓ mažiau), bet ne mažiau nei n
    const rivalCount = Math.max(n, Math.min(targets + rng.int(-1, 1), N_MAX + 2));
    const room = 14 - targets - rivalCount;
    const otherIds = [
      ...Array.from({ length: rivalCount }, () => rival!),
      ...rest2.flatMap((id) =>
        Array.from({ length: Math.min(rng.int(2, 3), Math.floor(room / rest2.length)) }, () => id),
      ),
    ];
    const all = rng.shuffle([...Array.from({ length: targets }, () => target), ...otherIds]);
    const items = all.map((id, i) => ({
      id: `t${i}`,
      item: { kind: 'sprite' as const, sprite: id },
    }));
    const validIds = items.filter((x) => x.item.sprite === target).map((x) => x.id);

    const noun = nounForCount(n, SPRITES[target].noun);
    const text = `${p.words ? numberToWords(n, SPRITES[target].noun.gender) : String(n)} ${noun}`;

    return {
      id: `${this.id}:${seed}`,
      generatorId: this.id,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(READ_COUNT_PROMPT),
      visual: { kind: 'scatter', items, read: p.lower ? text : text.toLocaleUpperCase('lt') },
      interaction: { kind: 'selectCount', count: n },
      solution: { kind: 'selectCount', validIds, count: n },
      explain: speak(explain(n, target)),
    };
  },
  phrases() {
    return [
      READ_COUNT_PROMPT,
      ...COUNTABLE.flatMap((id) => Array.from({ length: N_MAX }, (_, i) => explain(i + 1, id))),
    ];
  },
};
