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
  bestCount,
  boardDays,
  clearMissed,
  createGoal,
  dayKey,
  dayLabel,
  daysBetween,
  editGoal,
  completedCount,
  isComplete,
  justRestarted,
  markDay,
  markMissed,
  MAX_DAYS,
  MAX_DAYS_SHOWN,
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
  it('pradžia praeityje: lipdukai už praėjusias dienas (founderis 2026-12-21)', () => {
    const input = {
      id: 'g2',
      templateId: null,
      title: 'Sausa lova',
      icon: '🛏️',
      days: 12,
      prize: null,
    };
    const g = createGoal({ ...input, startDay: '2026-12-10' }, '2026-12-21', 1);
    expect(g.startDay).toBe('2026-12-10');
    expect(g.days).toBe(12); // savas skaičius
    // ateities pradžia ir sugadinta data → šiandien
    expect(createGoal({ ...input, startDay: '2026-12-30' }, '2026-12-21', 1).startDay).toBe(
      '2026-12-21',
    );
    expect(createGoal({ ...input, startDay: 'vakar' }, '2026-12-21', 1).startDay).toBe(
      '2026-12-21',
    );
    const m = markDay(markDay(g, '2026-12-10', 'heart', 2), '2026-12-12', 'star', 3);
    expect(stickerCount(m)).toBe(2);
    // keičiant pradžią vėliau už lipduką — lipdukas neišmetamas už lentos
    const edit = { templateId: null, title: 'Sausa lova', icon: '🛏️', days: 12, prize: null };
    expect(editGoal(m, { ...edit, startDay: '2026-12-15' }, 4).startDay).toBe('2026-12-10');
    expect(editGoal(base(3), { ...edit, startDay: '2026-12-01' }, 4).startDay).toBe('2026-12-01');
    expect(editGoal(base(3), edit, 4).startDay).toBe('2026-12-17');
  });

  it('pradžia perkelta prieš „iš naujo“ — bandymas sujungiamas, dienos neskaičiuojamos dukart', () => {
    let g = createGoal(
      { id: 'g3', templateId: null, title: 'Sausa lova', icon: '🛏️', days: 6, prize: null },
      '2026-12-17',
      1,
    );
    for (const d of ['2026-12-17', '2026-12-18', '2026-12-19']) {
      g = markDay(g, d, 'heart', 2);
    }
    g = restartGoal(g, '2026-12-21');
    expect(record(g)).toBe(3);
    const edit = { templateId: null, title: 'Sausa lova', icon: '🛏️', days: 6, prize: null };
    // pradžia nepakeista — bandymas lieka
    expect(editGoal(g, edit, 3).tries).toHaveLength(1);
    const e = editGoal(g, { ...edit, startDay: '2026-12-17' }, 3);
    expect(e.tries).toEqual([]);
    expect(bestCount(markDay(e, '2026-12-17', 'heart', 4))).toBe(1);
    // seni duomenys (pradžia jau perkelta ankstesne versija) pataisomi įkeliant
    expect(sanitizeGoal({ ...g, startDay: '2026-12-17' })?.tries).toEqual([]);
    expect(sanitizeGoal(g)?.tries).toHaveLength(1);
  });

  it('vaiko lenta — tos pačios dienos kaip tėvų zonoje, su data (founderis 2026-12-21)', () => {
    const edit3 = { id: 'g4', templateId: null, title: 'X', icon: '⭐', days: 5, prize: null };
    let g = markDay(base(5), '2026-12-19', 'star', 2);
    g = markDay(g, '2026-12-17', 'heart', 3);
    g = markMissed(g, '2026-12-18');
    // tuščia diena (sekmadienis 20) irgi matosi savo vietoje (founderis: „kur sekmadienis?“)
    expect(boardDays(g, '2026-12-21')).toEqual([
      { day: '2026-12-17', sticker: 'heart', missed: false },
      { day: '2026-12-18', sticker: null, missed: true },
      { day: '2026-12-19', sticker: 'star', missed: false },
      { day: '2026-12-20', sticker: null, missed: false },
      { day: '2026-12-21', sticker: null, missed: false },
    ]);
    // ilga istorija — tik paskutinės MAX_DAYS_SHOWN dienos
    const old = createGoal({ ...edit3, startDay: '2026-01-01' }, '2026-12-21', 1);
    expect(boardDays(old, '2026-12-21')).toHaveLength(MAX_DAYS_SHOWN);
    expect(dayLabel('2026-12-17')).toBe('Kt 17');
    expect(dayLabel('2026-12-20')).toBe('Sk 20');
  });

  it('„neįvykdyta“ diena: be lipduko, tikslas tęsiasi, vaikas jos neklijuoja (founderis 2026-12-21)', () => {
    let g = markDay(base(5), '2026-12-17', 'heart', 2);
    g = markMissed(g, '2026-12-18');
    expect(g.missed).toEqual(['2026-12-18']);
    expect(stickerCount(g)).toBe(1); // nieko nenunulina
    expect(openDays(g, '2026-12-19')).toEqual(['2026-12-19']); // vakar (neįvykdyta) — ne
    expect(todayState(markMissed(g, '2026-12-19'), '2026-12-19')).toBe('marked-today');
    g = markDay(g, '2026-12-19', 'star', 3);
    expect(stickerCount(g)).toBe(2);
    // lipdukas → neįvykdyta: lipdukas nuimamas; neįvykdyta → lipdukas: žymė nuimama
    const x = markMissed(g, '2026-12-17');
    expect(x.marks['2026-12-17']).toBeUndefined();
    expect(x.missed).toEqual(['2026-12-17', '2026-12-18']);
    expect(markDay(x, '2026-12-18', 'heart', 4).missed).toEqual(['2026-12-17']);
    expect(clearMissed(x, '2026-12-18').missed).toEqual(['2026-12-17']);
    // iš naujo — žymės išvalomos; seni įrašai be `missed` — tušti
    expect(restartGoal(g, '2026-12-20').missed).toEqual([]);
    const { missed: _m, ...old } = g;
    expect(sanitizeGoal(old)?.missed).toEqual([]);
    expect(
      sanitizeGoal({ ...g, missed: ['2026-12-18', 'x', '2026-12-17', '2026-12-18'] })?.missed,
    ).toEqual(['2026-12-18']); // 17-a turi lipduką → ne „neįvykdyta“
  });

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
