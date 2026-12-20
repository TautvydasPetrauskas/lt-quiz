import { describe, expect, it } from 'vitest';

import { READ_WORDS } from '@/content/letters';
import { SPRITES } from '@/content/sprites';
import {
  checkStage,
  createHunt,
  createStage,
  HUNT_ORDER,
  HUNT_PHRASES,
  type HuntStage,
} from '@/engine/treasure';
import type { Level } from '@/engine/types';

const wordOf = (sprite: string) => READ_WORDS.find((w) => w.sprite === sprite)!.word;

function rightAnswer(s: HuntStage) {
  return s.options.find((o) => o.id === s.answer)!;
}

describe('Meškiuko lobis', () => {
  it('tas pats seed → ta pati paieška; frazės įgarsinamos; atsakymas teisingas matematiškai', () => {
    for (const level of [1, 2, 3, 4, 5] as Level[]) {
      for (let seed = 1; seed <= 300; seed++) {
        const hunt = createHunt(seed, level);
        expect(createHunt(seed, level)).toEqual(hunt);
        expect(hunt.map((s) => s.kind)).toEqual(HUNT_ORDER);
        for (const s of hunt) {
          expect(HUNT_PHRASES).toContain(s.find.text);
          expect(HUNT_PHRASES).toContain(s.ask.text);
          expect(new Set(s.options.map((o) => JSON.stringify({ ...o, id: 0 }))).size).toBe(
            s.options.length,
          );
          expect(s.options.length).toBe(level === 1 ? 2 : 3);
          expect(checkStage(s, s.answer)).toBe(true);
          expect(s.options.filter((o) => checkStage(s, o.id))).toHaveLength(1);
          const a = rightAnswer(s);
          if (s.kind === 'count' && s.findVisual.kind === 'group' && a.kind === 'group') {
            const add = level >= 4 ? 2 : 1;
            expect(a.count).toBe(s.findVisual.count + add);
          }
          if (s.kind === 'letter' && a.kind === 'sprite') {
            expect(wordOf(a.sprite)[0]!.toUpperCase()).toBe(s.thing);
            // kiti paveikslėliai prasideda kita raide
            for (const o of s.options) {
              if (o.id !== s.answer && o.kind === 'sprite') {
                expect(wordOf(o.sprite)[0]!.toUpperCase()).not.toBe(s.thing);
              }
            }
          }
          if (s.kind === 'place' && a.kind === 'scene') {
            expect(`${a.furniture}-${a.rel}`).toBe(s.thing);
          }
          // tol kol ieško, ekranas neišduoda atsakymo
          expect(JSON.stringify(s.findVisual)).not.toContain('"rel"');
        }
      }
    }
  });

  it('„Neturime“ — kitas daiktas', () => {
    for (let seed = 1; seed <= 100; seed++) {
      for (const kind of HUNT_ORDER) {
        const a = createStage(kind, seed, 3);
        const b = createStage(kind, seed + 1, 3, a.thing);
        expect(b.thing).not.toBe(a.thing);
        expect(b.kind).toBe(kind);
        if (kind === 'place') {
          // nėra to baldo — kitas baldas, ne tik kita padėtis (Codex patikra 2026-12-20)
          expect(b.thing.split('-')[0]).not.toBe(a.thing.split('-')[0]);
        }
      }
    }
  });

  it('gramatika', () => {
    expect(HUNT_PHRASES).toContain('Surask dvi kriaušes.');
    expect(HUNT_PHRASES).toContain('Kiek bus, jei pridėsi dar dvi?');
    expect(HUNT_PHRASES).toContain('Surask vieną obuolį.');
    expect(HUNT_PHRASES).toContain('Padėk savo žaislą po kėde.');
    expect(HUNT_PHRASES).toContain('Padėk savo žaislą ant lovos.');
    expect(HUNT_PHRASES).toContain('Surask daiktą, kuris prasideda raide K.');
    expect(SPRITES.egg.noun.accPl).toBe('kiaušinius');
  });
});
