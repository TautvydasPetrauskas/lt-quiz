import { describe, expect, it } from 'vitest';

import { GOAL_TEMPLATES, GOALS_PHRASES, remainingSay, STICKERS } from '@/content/goals';
import {
  addDays,
  createGoal,
  dayKey,
  daysBetween,
  isComplete,
  markDay,
  MAX_DAYS,
  openDays,
  remaining,
  sanitizeGoal,
  stickerCount,
  todayState,
  unmarkDay,
  visibleGoals,
} from '@/engine/goals';

const base = (days = 3) =>
  createGoal(
    { id: 'g1', templateId: 'teeth', title: ' Dantukai ', icon: '🪥', days, prize: null },
    '2026-12-17',
    1,
  );

describe('tikslai', () => {
  it('datos — vietinės, per mėnesio ir metų ribą', () => {
    expect(dayKey(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
    expect(daysBetween('2026-03-28', '2026-04-02')).toBe(5); // per vasaros laiko perėjimą
  });

  it('vienas lipdukas per dieną; praleista diena nieko neatima', () => {
    let g = base(3);
    expect(g.title).toBe('Dantukai');
    expect(todayState(g, '2026-12-17')).toBe('can-mark');
    g = markDay(g, '2026-12-17', 'heart', 2);
    expect(openDays(g, '2026-12-17')).toEqual(['2026-12-16']); // ir už vakar
    g = markDay(g, '2026-12-16', 'heart', 2);
    expect(todayState(g, '2026-12-17')).toBe('marked-today');
    g = unmarkDay(g, '2026-12-16');
    g = markDay(g, '2026-12-17', 'star', 3); // persigalvojo — pakeičia, ne prideda
    expect(stickerCount(g)).toBe(1);
    g = markDay(g, '2026-12-20', 'cat', 4); // 3 dienos praleistos — vis tiek 2
    expect(stickerCount(g)).toBe(2);
    expect(remaining(g)).toBe(1);
    // liko vienas — siūloma tik viena diena (šiandien), ne dvi
    expect(openDays(g, '2026-12-22')).toEqual(['2026-12-22']);
  });

  it('pilna lenta — įvykdyta, naujų dienų nebeprideda; tėvai gali pataisyti', () => {
    let g = base(2);
    g = markDay(g, '2026-12-17', 'heart', 5);
    g = markDay(g, '2026-12-18', 'heart', 6);
    expect(isComplete(g)).toBe(true);
    expect(g.completedAt).toBe(6);
    expect(todayState(g, '2026-12-19')).toBe('complete');
    expect(markDay(g, '2026-12-19', 'heart', 7)).toBe(g);
    g = unmarkDay(g, '2026-12-18');
    expect(isComplete(g)).toBe(false);
    expect(g.completedAt).toBeNull();
  });

  it('sanitizeGoal: sugadinti įrašai atmetami, trūkstami laukai — numatyti', () => {
    expect(sanitizeGoal(null)).toBeNull();
    expect(sanitizeGoal({ v: 2 })).toBeNull();
    const g = sanitizeGoal({ ...base(), days: 999, marks: { bad: 'x', '2026-12-17': 'heart' } });
    expect(g?.days).toBe(MAX_DAYS);
    expect(g?.marks).toEqual({ '2026-12-17': 'heart' });
  });

  it('vaikas mato tik neišarchyvuotus, naujausius pirmus', () => {
    const a = { ...base(), id: 'a', createdAt: 1 };
    const b = { ...base(), id: 'b', createdAt: 2 };
    const c = { ...base(), id: 'c', createdAt: 3, archived: true };
    expect(visibleGoals([a, b, c]).map((g) => g.id)).toEqual(['b', 'a']);
  });

  it('frazės: likę lipdukai su teisingu linksniu, visos frazės įgarsinamos', () => {
    expect(remainingSay(1, true)).toBe('Iki prizo liko vienas lipdukas.');
    expect(remainingSay(3, true)).toBe('Iki prizo liko trys lipdukai.');
    expect(remainingSay(10, false)).toBe('Iki tikslo liko dešimt lipdukų.');
    expect(remainingSay(21, true)).toBe('Iki prizo liko dvidešimt vienas lipdukas.');
    for (let n = 1; n <= MAX_DAYS; n++) {
      expect(GOALS_PHRASES).toContain(remainingSay(n, true));
    }
    for (const t of GOAL_TEMPLATES) {
      expect(GOALS_PHRASES).toEqual(expect.arrayContaining([t.say, t.praise]));
    }
    expect(new Set(STICKERS.map((s) => s.id)).size).toBe(STICKERS.length);
  });
});
