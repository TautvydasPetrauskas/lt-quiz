import { describe, expect, it } from 'vitest';

import {
  availableStickers,
  GOAL_TEMPLATES,
  GOALS_PHRASES,
  recordSay,
  remainingSay,
  STICKERS,
  unlockedBy,
} from '@/content/goals';
import {
  addDays,
  createGoal,
  dayKey,
  daysBetween,
  editGoal,
  completedCount,
  isComplete,
  justRestarted,
  markDay,
  MAX_DAYS,
  openDays,
  record,
  remaining,
  restartGoal,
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
  it('iš naujo: lipdukai nuimami, bandymas lieka rekordu; vakar (nepavykusi) diena neklijuojama', () => {
    let g = base(5);
    g = markDay(g, '2026-12-17', 'heart', 2);
    g = markDay(g, '2026-12-18', 'star', 3);
    g = markDay(g, '2026-12-19', 'star', 4);
    expect(restartGoal(base(5), '2026-12-20')).toEqual(base(5)); // tuščio nėra ką nulinti
    const r = restartGoal(g, '2026-12-20');
    expect(stickerCount(r)).toBe(0);
    expect(r.tries).toEqual([{ end: '2026-12-20', count: 3 }]);
    expect(record(r)).toBe(3);
    expect(justRestarted(r, '2026-12-20')).toBe(true);
    expect(justRestarted(r, '2026-12-21')).toBe(false);
    expect(openDays(r, '2026-12-20')).toEqual(['2026-12-20']);
    // antras bandymas trumpesnis — rekordas lieka didžiausias
    const r2 = restartGoal(markDay(r, '2026-12-20', 'heart', 5), '2026-12-21');
    expect(r2.tries.map((t) => t.count)).toEqual([3, 1]);
    expect(record(r2)).toBe(3);
    // seni įrašai be `tries` — tušti
    const { tries: _t, ...old } = g;
    expect(sanitizeGoal(old)?.tries).toEqual([]);
    expect(sanitizeGoal(r2)?.tries).toEqual(r2.tries);
  });

  it('nauji lipdukai atsirakina po vieną už pasiektą tikslą', () => {
    const done = markDay(base(1), '2026-12-17', 'heart', 2);
    expect(completedCount([base(), done, { ...done, archived: true }])).toBe(2);
    expect(availableStickers(0)).toHaveLength(STICKERS.length);
    expect(availableStickers(2)).toHaveLength(STICKERS.length + 2);
    expect(unlockedBy(1)?.id).toBe('dragon');
    expect(unlockedBy(99)).toBeNull();
  });

  it('balsas: prizas vardu, rekordas', () => {
    const prize = { id: 'icecream', icon: '🍦', title: 'Ledai' };
    expect(remainingSay(2, prize)).toBe('Iki ledų liko du lipdukai.');
    expect(remainingSay(1, { id: null, icon: '🎁', title: 'x' })).toBe(
      'Iki prizo liko vienas lipdukas.',
    );
    expect(remainingSay(3, null)).toBe('Iki tikslo liko trys lipdukai.');
    expect(recordSay(3)).toBe('Tavo rekordas – trys lipdukai. Pabandyk daugiau!');
    expect(recordSay(12)).toBe('Tavo rekordas – dvylika lipdukų. Pabandyk daugiau!');
    for (let n = 1; n <= MAX_DAYS; n++) {
      expect(GOALS_PHRASES).toContain(remainingSay(n, prize));
      expect(GOALS_PHRASES).toContain(recordSay(n));
    }
  });

  it('redagavimas: ikona/prizas keičiasi, lipdukai lieka, lenta ne trumpesnė nei priklijuota', () => {
    let g = markDay(markDay(base(5), '2026-12-17', 'heart', 2), '2026-12-18', 'star', 3);
    const edit = { templateId: null, title: ' Sausa lova ', icon: '🛏️', days: 5, prize: null };
    const e = editGoal(g, { ...edit, prize: { id: 'icecream', icon: '🍦', title: 'Ledai' } }, 9);
    expect(e).toMatchObject({ id: 'g1', title: 'Sausa lova', icon: '🛏️', startDay: '2026-12-17' });
    expect(e.marks).toEqual(g.marks);
    expect(e.prize?.icon).toBe('🍦');
    expect(editGoal(g, { ...edit, days: 1 }, 9).days).toBe(2);
    g = editGoal(g, { ...edit, days: 2 }, 9);
    expect(isComplete(g)).toBe(true);
    expect(g.completedAt).toBe(9);
    g = editGoal(g, { ...edit, days: 7 }, 10);
    expect(g.completedAt).toBeNull();
  });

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
    // tikslas sukurtas šiandien — „vakar“ nesiūloma (tikslo tada dar nebuvo)
    expect(openDays(g, '2026-12-17')).toEqual([]);
    expect(todayState(g, '2026-12-17')).toBe('marked-today');
    // kitą dieną pamiršo — siūloma ir už vakar
    expect(openDays(base(3), '2026-12-18')).toEqual(['2026-12-17', '2026-12-18']);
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
