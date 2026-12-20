import { describe, expect, it } from 'vitest';

import { COLORING_PICTURES } from '@/content/coloring';
import {
  CBN_PHRASES,
  CBN_PICTURES,
  checkPaint,
  createCbn,
  isCbnDone,
  legendText,
} from '@/engine/color-by-number';
import type { Level } from '@/engine/types';

const LEVELS: Level[] = [1, 2, 3, 4, 5];

describe('Spalvink pagal skaičių', () => {
  it('visi plotai tikrai yra paveikslėliuose', () => {
    for (const d of CBN_PICTURES) {
      const pic = COLORING_PICTURES.find((p) => p.id === d.pictureId);
      expect(pic).toBeDefined();
      const ids = new Set(pic!.regions.map((r) => r.id));
      for (const g of d.groups) {
        for (const r of g.regions) {
          expect(ids.has(r) ? r : `${d.pictureId}:${r} nėra`).toBe(r);
        }
      }
    }
  });

  it('determinizmas; legendos skaičiai 1..k; užrašai teisingi matematiškai; frazės įgarsinamos', () => {
    for (const level of LEVELS) {
      for (let seed = 1; seed <= 300; seed++) {
        const t = createCbn(seed, level);
        expect(createCbn(seed, level)).toEqual(t);
        expect(t.legend.map((l) => l.n)).toEqual(t.legend.map((_, i) => i + 1));
        expect(new Set(t.legend.map((l) => l.color)).size).toBe(t.legend.length);
        for (const l of t.legend) {
          expect(CBN_PHRASES).toContain(legendText(l.color, l.n));
        }
        for (const { n, text } of Object.values(t.labels)) {
          // „1+2“, „4−1“ ar „3“ — visada lygu n
          const v = text.includes('+')
            ? text
                .split('+')
                .map(Number)
                .reduce((a, b) => a + b)
            : text.includes('−')
              ? Number(text.split('−')[0]) - Number(text.split('−')[1])
              : Number(text);
          expect(v).toBe(n);
          if (level <= 3) {
            expect(text).toBe(String(n));
          }
        }
      }
    }
  });

  it('skaičių ir spalvų poros keičiasi (ne visada „1 = raudona“)', () => {
    const pairs = new Set<string>();
    for (let seed = 1; seed <= 200; seed++) {
      const t = createCbn(seed, 2);
      pairs.add(`${t.pictureId}:${t.legend[0]!.color}`);
    }
    const apple = [...pairs].filter((p) => p.startsWith('apple:'));
    expect(apple.length).toBeGreaterThan(1);
  });

  it('tikrinimas: fonas laisvas, ne ta spalva — ne, pabaiga tik kai viskas teisinga', () => {
    const t = createCbn(7, 1);
    expect(checkPaint(t, 'bg', 'red')).toBe('free');
    const fills: Record<string, string> = {};
    for (const [id, { n }] of Object.entries(t.labels)) {
      const right = t.legend.find((l) => l.n === n)!.color;
      const wrong = t.legend.find((l) => l.n !== n)!.color;
      expect(checkPaint(t, id, right)).toBe('correct');
      expect(checkPaint(t, id, wrong)).toBe('wrong');
      expect(isCbnDone(t, fills)).toBe(false);
      fills[id] = right;
    }
    expect(isCbnDone(t, fills)).toBe(true);
  });

  it('„kitas“ paveikslėlis — ne tas pats', () => {
    for (let seed = 1; seed <= 100; seed++) {
      const a = createCbn(seed, 3);
      expect(createCbn(seed + 1, 3, a.pictureId).pictureId).not.toBe(a.pictureId);
    }
  });
});
