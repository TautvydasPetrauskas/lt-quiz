import { numberToWordsAcc } from '../lt';
import { createRng } from '../rng';
import { speak } from '../speech';
import type { Generator, Level } from '../types';
import { addExplain, subExplain } from './arithmetic';
import { levelParams } from './helpers';

const ID = 'number-line-hop';

/**
 * Varlytė ant skaičių tiesės (`09-uzduociu-planas.md` M4, Synthesis: „ta pati sąvoka keliais vaizdais“ —
 * sudėtis/atimtis kaip šuoliukai). Varlytė sėdi ant skaičiaus, balsas: „Varlytė šoks tris kartus pirmyn.
 * Kur ji nusileis?“ — vaikas paspaudžia skaičių tiesėje; teisingai — varlytė nušokuoja ten po vieną šuoliuką.
 *
 * Kad reikėtų galvoti kiekvieną kartą: kaskart kita pradžia ir šuolių skaičius, nuo L4 kryptis atsitiktinė.
 * Tiesėje visada 11 skaičių (telpa telefone), L5 — langas iš 0–20 (pvz. 6–16).
 *  L1 pirmyn 1–3 iš 0–5 · L2 pirmyn 2–4 · L3 atgal 1–4 (atimtis — sunkiau, skaičiuojama atgal)
 *  L4 pirmyn arba atgal 2–5 · L5 tas pats 3–6, tiesė iki 20.
 */
const LEVELS: Record<
  number,
  { hops: [number, number]; dirs: ('fwd' | 'back')[]; windowFrom: [number, number] }
> = {
  1: { hops: [1, 3], dirs: ['fwd'], windowFrom: [0, 0] },
  2: { hops: [2, 4], dirs: ['fwd'], windowFrom: [0, 0] },
  3: { hops: [1, 4], dirs: ['back'], windowFrom: [0, 0] },
  4: { hops: [2, 5], dirs: ['fwd', 'back'], windowFrom: [0, 0] },
  5: { hops: [3, 6], dirs: ['fwd', 'back'], windowFrom: [5, 10] },
};
const WIDTH = 10; // tiesė: from … from + 10

/** „vieną kartą“, „tris kartus“ (šuolių ≤ 9). */
const times = (n: number) => (n === 1 ? 'vieną kartą' : `${numberToWordsAcc(n)} kartus`);
export const hopPrompt = (n: number, dir: 'fwd' | 'back') =>
  `Varlytė šoks ${times(n)} ${dir === 'fwd' ? 'pirmyn' : 'atgal'}. Kur ji nusileis?`;

export const numberLineHop: Generator = {
  id: ID,
  skillId: 'number-order',
  title: 'Varlytė ant skaičių tiesės',
  levels: [1, 2, 3, 4, 5],
  generate(seed, level: Level) {
    const rng = createRng(seed);
    const p = levelParams(LEVELS, level, ID);
    const from = rng.int(...p.windowFrom);
    const to = from + WIDTH;
    const dir = rng.pick(p.dirs);
    const hops = rng.int(...p.hops);
    // pradžia tokia, kad nusileistų tiesėje; L1–2 iš pirmos pusės (kad varlytė „eitų“ į dešinę)
    const start =
      dir === 'fwd'
        ? rng.int(from, Math.min(to - hops, level <= 2 ? from + 5 : to))
        : rng.int(from + hops, to);
    const end = dir === 'fwd' ? start + hops : start - hops;

    return {
      id: `${ID}:${seed}`,
      generatorId: ID,
      skillId: this.skillId,
      level,
      seed,
      prompt: speak(hopPrompt(hops, dir)),
      visual: { kind: 'none' },
      interaction: { kind: 'hop', from, to, start },
      solution: { kind: 'hop', value: end },
      explain: speak(dir === 'fwd' ? addExplain(start, hops) : subExplain(start, hops)),
    };
  },
  phrases() {
    const out = new Set<string>();
    for (const p of Object.values(LEVELS)) {
      for (let n = p.hops[0]; n <= p.hops[1]; n++) {
        for (const dir of p.dirs) {
          out.add(hopPrompt(n, dir));
        }
      }
      // paaiškinimai — visos įmanomos lygybės lango ribose
      for (let from = p.windowFrom[0]; from <= p.windowFrom[1]; from++) {
        for (let a = from; a <= from + WIDTH; a++) {
          for (let n = p.hops[0]; n <= p.hops[1]; n++) {
            if (p.dirs.includes('fwd') && a + n <= from + WIDTH) {
              out.add(addExplain(a, n));
            }
            if (p.dirs.includes('back') && a - n >= from) {
              out.add(subExplain(a, n));
            }
          }
        }
      }
    }
    return [...out];
  },
};

/** UI: varlytės kelias po teisingo atsakymo (skaičiai, per kuriuos šokuoja, be pradžios). */
export const hopPath = (start: number, end: number): number[] =>
  Array.from({ length: Math.abs(end - start) }, (_, i) => start + (end > start ? i + 1 : -(i + 1)));
