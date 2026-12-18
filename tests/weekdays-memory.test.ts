import { describe, expect, it } from 'vitest';

import { getGenerator } from '@/engine/generators';
import { DAYS, dayNameSpeech, WEEKDAY_LEVELS, weekdayQuestion } from '@/engine/generators/weekdays';
import { MEMORY_GROUPS } from '@/engine/generators/what-missing';
import type { Item, Level, Task } from '@/engine/types';

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 3);
const LEVELS: Level[] = [1, 2, 3, 4, 5];
const RELS = ['after', 'before', 'tomorrow', 'yesterday', 'inTwo', 'twoAgo', 'between'] as const;

describe('Savaitės dienos', () => {
  const gen = getGenerator('weekdays');

  it('savaitė apsisuka: po sekmadienio — pirmadienis, prieš pirmadienį — sekmadienis', () => {
    expect(weekdayQuestion('after', 6).answer).toBe(0);
    expect(weekdayQuestion('tomorrow', 6).answer).toBe(0);
    expect(weekdayQuestion('before', 0).answer).toBe(6);
    expect(weekdayQuestion('yesterday', 0).answer).toBe(6);
    expect(weekdayQuestion('inTwo', 5).answer).toBe(0);
    expect(weekdayQuestion('inTwo', 6).answer).toBe(1);
    expect(weekdayQuestion('twoAgo', 0).answer).toBe(5);
    expect(weekdayQuestion('twoAgo', 1).answer).toBe(6);
    expect(weekdayQuestion('between', 5).answer).toBe(6);
    expect(weekdayQuestion('between', 6).answer).toBe(0);
    expect(weekdayQuestion('after', 6).explain).toBe('Po sekmadienio – vėl pirmadienis!');
    expect(weekdayQuestion('before', 0).explain).toBe('Prieš pirmadienį – sekmadienis!');
    expect(weekdayQuestion('between', 0).prompt).toBe(
      'Kokia diena eina tarp pirmadienio ir trečiadienio?',
    );
  });

  it('be apsisukimo atsakymas = diena ± poslinkis', () => {
    const shift = {
      after: 1,
      tomorrow: 1,
      between: 1,
      before: -1,
      yesterday: -1,
      inTwo: 2,
      twoAgo: -2,
    };
    for (const rel of RELS) {
      for (let x = 0; x < 7; x++) {
        const q = weekdayQuestion(rel, x);
        expect(q.answer).toBe((((x + shift[rel]) % 7) + 7) % 7);
        if (!q.wraps) {
          expect(q.answer).toBe(x + shift[rel]);
        }
      }
    }
  });

  /** Iš užduoties balso — kuris klausimas (vienareikšmiškai). */
  const questionOf = (t: Task) => {
    const found = RELS.flatMap((rel) =>
      DAYS.map((_, x) => ({ rel, x, q: weekdayQuestion(rel, x) })),
    ).filter((c) => c.q.prompt === t.prompt.text);
    expect(found).toHaveLength(1);
    return found[0]!;
  };

  it('teisingas vagonėlis = apskaičiuota diena; lygio taisyklės (rodyklė, skaičiai, apsisukimas)', () => {
    for (const level of LEVELS) {
      const p = WEEKDAY_LEVELS[level]!;
      let wraps = 0;
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
          throw new Error('netikėta forma');
        }
        const ia = t.interaction;
        // visos 7 dienos iš eilės nuo pirmadienio
        expect(ia.options.map((o) => (o.item.kind === 'day' ? o.item.day : -1))).toEqual([
          0, 1, 2, 3, 4, 5, 6,
        ]);
        expect(ia.options.every((o) => o.item.kind === 'day' && o.item.number === p.numbers)).toBe(
          true,
        );
        const { rel, x, q } = questionOf(t);
        expect(p.rels).toContain(rel);
        expect(t.solution.optionId).toBe(`d${q.answer}`);
        expect(t.explain?.text).toBe(q.explain);
        expect(ia.marked).toBe(p.marked ? `d${x}` : undefined);
        if (q.wraps) {
          wraps++;
        }
      }
      if (p.wrap) {
        expect(wraps, `L${level}: savaitė kartais apsisuka`).toBeGreaterThan(0);
      } else {
        expect(wraps).toBe(0);
      }
    }
  });

  it('kiekviena diena turi pavadinimo frazę (paspaudus vagonėlį)', () => {
    const phrases = new Set(gen.phrases());
    for (let d = 0; d < 7; d++) {
      expect(phrases.has(dayNameSpeech(d).text)).toBe(true);
    }
    expect(dayNameSpeech(2).text).toBe('Trečiadienis.');
    expect(gen.phrases().some((s) => s.includes('undefined'))).toBe(false);
  });
});

describe('Kas dingo?', () => {
  const gen = getGenerator('what-missing');
  const key = (i: Item) => (i.kind === 'sprite' ? i.sprite : JSON.stringify(i));
  const groupOf = (s: string) =>
    Object.keys(MEMORY_GROUPS).find((g) => (MEMORY_GROUPS[g] as string[]).includes(s));
  const N = { 1: 3, 2: 4, 3: 4, 4: 5, 5: 6 } as const;

  it('dingęs / atsiradęs daiktas tikrai toks; variantai unikalūs; lygio dydžiai', () => {
    for (const level of LEVELS) {
      const modes = new Set<string>();
      for (const seed of SEEDS) {
        const t = gen.generate(seed, level);
        if (t.interaction.kind !== 'memory' || t.solution.kind !== 'choice') {
          throw new Error('netikėta forma');
        }
        const m = t.interaction;
        const sol = t.solution;
        modes.add(m.mode);
        const before = m.before.map(key);
        const after = m.after.filter((o) => o !== null).map((o) => key(o.item));
        expect(new Set(before).size).toBe(before.length);
        if (m.mode === 'missing') {
          expect(before).toHaveLength(N[level]);
          expect(after).toHaveLength(N[level] - 1);
          const gone = before.filter((s) => !after.includes(s));
          expect(gone).toHaveLength(1);
          expect(after.every((s) => before.includes(s))).toBe(true);
          const chosen = m.options.find((o) => o.id === sol.optionId)!;
          expect(key(chosen.item)).toBe(gone[0]);
          const opts = m.options.map((o) => key(o.item));
          expect(new Set(opts).size).toBe(opts.length);
          expect(opts).toHaveLength(level <= 2 ? 3 : 4);
          // tuščia vieta — tik L1–2, ten, kur buvo dingęs
          const gapAt = m.after.findIndex((o) => o === null);
          if (level <= 2) {
            expect(m.before[gapAt] && key(m.before[gapAt])).toBe(gone[0]);
          } else {
            expect(gapAt).toBe(-1);
            // tikėtina klaida: vienas variantas — daiktas, kuris dar yra
            expect(opts.filter((s) => after.includes(s))).toHaveLength(1);
          }
          expect(t.explain?.text.startsWith('Dingo ')).toBe(true);
        } else {
          expect(level).toBeGreaterThanOrEqual(4);
          expect(after).toHaveLength(N[level]);
          expect(before).toHaveLength(N[level] - 1);
          const added = after.filter((s) => !before.includes(s));
          expect(added).toHaveLength(1);
          const chosen = m.after.find((o) => o?.id === sol.optionId)!;
          expect(key(chosen.item)).toBe(added[0]);
          expect(m.options).toHaveLength(0);
          expect(t.explain?.text.startsWith('Atsirado ')).toBe(true);
        }
        if (level === 5) {
          // dauguma panašūs: ≥ 4 iš vienos grupės, ir klausiamas daiktas — iš jos
          const all = m.mode === 'missing' ? before : after;
          const counts = new Map<string, number>();
          for (const s of all) {
            counts.set(groupOf(s)!, (counts.get(groupOf(s)!) ?? 0) + 1);
          }
          expect(Math.max(...counts.values())).toBeGreaterThanOrEqual(4);
        }
      }
      expect([...modes].toSorted()).toEqual(level >= 4 ? ['added', 'missing'] : ['missing']);
    }
  });
});
