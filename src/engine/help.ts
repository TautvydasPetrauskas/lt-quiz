import type { Task } from './types';

/**
 * Tarpinė pagalba sudėčiai / atimčiai — **dešimtukas** (dešimties langelių rėmelis), auditas 2026-12-15
 * (`docs/product/13-uzduoteliu-auditas.md`, „Pagalba prieš parodant atsakymą“): po 2-os klaidos lygybė
 * parodoma langeliuose, kad vaikas galėtų suskaičiuoti pats; teisingas variantas paryškinamas tik po 3-ios.
 *
 * Langelis:
 *  - `first`  — pirmasis skaičius (užpildytas);
 *  - `second` — pridedamas skaičius (kita spalva) — „8 + 5“: 8 + 2 užpildo dešimtuką, 3 — kitame;
 *  - `gap`    — tuščias apibrėžtas langelis, kurį reikia „užpildyti“ (kiek trūksta: „3 + □ = 8“);
 *  - `gone`   — atimtas (lieka vietoje, perbrauktas ✕ — kaip atimtyje su paveikslėliais, motion.md).
 *
 * Tik lygybėms **be paveikslėlių** — su paveikslėliais objektai jau suskaičiuojami (ir tam pačiam kiekiui
 * nerodom dviejų vaizdų). Atsakymas nepasakomas: vaikas vis tiek skaičiuoja ir pasirenka pats.
 */
export type FrameCell = 'first' | 'second' | 'gap' | 'gone';

/** Daugiausia langelių (du dešimtukai — skaičių laiptai iki 20). */
export const FRAME_MAX = 20;

export function tenFrameHelp(task: Task): FrameCell[] | undefined {
  const v = task.visual;
  if (v.kind !== 'equation' || v.item) {
    return undefined;
  }
  const { left: a, right: b, result: c, hidden, op } = v;
  const cells = (...parts: [FrameCell, number][]) =>
    parts.flatMap(([cell, n]) => Array.from({ length: n }, () => cell));
  const out =
    op === '+'
      ? hidden === 'right'
        ? cells(['first', a], ['gap', c - a])
        : hidden === 'left'
          ? cells(['gap', c - b], ['second', b])
          : cells(['first', a], ['second', b])
      : // atimtis: lieka `c`, atimta `a − c` (□ − b = c, a − □ = c, a − b = □ — tas pats vaizdas)
        cells(['first', c], ['gone', a - c]);

  return out.length > 0 && out.length <= FRAME_MAX ? out : undefined;
}

/**
 * Tarpinė pagalba lygybėms iki 100 („Sudėtis ir atimtis iki 100“, 1 kl.) — **šimtalentės kelias** vietoj dešimtuko
 * (strypelių ir kubelių founderis 2026-12-18 nenorėjo): nuo pirmojo skaičiaus — dešimtys šuoliais (34 → 44),
 * vienetai — tušti langeliai, paskutinis „?“. Atsakymo nerodo: vaikas suskaičiuoja langelius pats.
 * Per ilgas kelias (> `PATH_MAX`) — pagalbos nėra (tada po 3 klaidų paryškinamas teisingas, kaip visur).
 */
export const PATH_MAX = 6;
export function hundredPath(task: Task): (number | '' | '?')[] | undefined {
  const v = task.visual;
  if (
    v.kind !== 'equation' ||
    v.item ||
    v.hidden !== 'result' ||
    Math.max(v.left, v.result) <= 20
  ) {
    return undefined;
  }
  const sign = v.op === '+' ? 1 : -1;
  const tens = Math.floor(v.right / 10);
  const ones = v.right % 10;
  const path: (number | '' | '?')[] = [v.left];
  for (let i = 1; i <= tens; i++) {
    path.push(v.left + sign * 10 * i);
  }
  for (let i = 1; i <= ones; i++) {
    path.push('');
  }
  // paskutinis žingsnis — „?“ (jei vienetų nėra, paskutinė dešimtis tampa „?“)
  path[path.length - 1] = '?';
  return path.length <= PATH_MAX && path.length > 1 ? path : undefined;
}
