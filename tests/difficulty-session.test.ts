import { describe, expect, it } from 'vitest';

import { NEW_TOPICS, sessionIntro, TOPIC_GENERATORS, TOPICS } from '@/content/catalog';
import {
  initialSkillState,
  sessionLevel,
  sessionLevelChange,
  stumbled,
  updateSkill,
} from '@/engine/difficulty';
import { GENERATORS, getGenerator } from '@/engine/generators';
import {
  emptyProgress,
  loadProgress,
  memoryStore,
  recordAttempt,
  recordSessionDone,
  saveProgress,
} from '@/engine/progress';
import { nextTask, taskWhat } from '@/engine/session';
import type { Task } from '@/engine/types';

describe('greitesnis kritimas (founderis 2026-12-14)', () => {
  it('2 klaidos iš eilės — likusi sesija vienu lygiu žemiau; pavienės klaidos — ne', () => {
    expect(stumbled([true, false, true, false])).toBe(false);
    expect(stumbled([true, false, false])).toBe(true);
    expect(sessionLevel(3, [false, false])).toBe(2);
    expect(sessionLevel(3, [false, false, true, true])).toBe(2); // per sesiją atgal nekyla
    expect(sessionLevel(1, [false, false])).toBe(1);
    expect(sessionLevel(4, [false, true])).toBe(4);
  });
  it('suklupus pabaigoje −1, nebent vis tiek ≥ 75 %', () => {
    expect(sessionLevelChange(8, 5, true)).toBe(-1);
    expect(sessionLevelChange(8, 6, true)).toBe(0);
    expect(sessionLevelChange(8, 5, false)).toBe(0);
  });
  it('nextTask: suklupus įgūdyje kita užduotis — žemesnio lygio', () => {
    const plan = { topicId: 'skaiciai', length: 8, seed: 42 };
    const skills = { 'number-recognition': initialSkillState(4) };
    const fails = [
      { skillId: 'number-recognition', firstTry: false },
      { skillId: 'number-recognition', firstTry: false },
    ];
    for (let i = 0; i < 12; i++) {
      const t = nextTask(plan, i, skills, [], {}, [], fails);
      if (t.skillId === 'number-recognition') {
        expect(t.level).toBe(3);
      }
    }
  });
});

describe('adaptyvus lygis — keičiasi tik sesijos pabaigoje (founderis 2026-11-29)', () => {
  it('per sesiją lygis nekinta, kad ir kiek teisingų iš eilės', () => {
    let s = initialSkillState(1);
    for (let i = 0; i < 20; i++) {
      s = updateSkill(s, true);
    }
    expect(s.level).toBe(1);
    expect(s.totalCorrectFirstTry).toBe(20);
  });
  it('8 užduotys: ≥ 6 iš pirmo karto → +1, 4–5 → lieka, ≤ 3 → −1', () => {
    expect(sessionLevelChange(8, 8)).toBe(1);
    expect(sessionLevelChange(8, 6)).toBe(1);
    expect(sessionLevelChange(8, 5)).toBe(0);
    expect(sessionLevelChange(8, 4)).toBe(0);
    expect(sessionLevelChange(8, 3)).toBe(-1);
    expect(sessionLevelChange(8, 0)).toBe(-1);
  });
  it('mažai užduočių: 1 — nekeičia; 2 — abi gerai +1, abi blogai −1', () => {
    expect(sessionLevelChange(1, 1)).toBe(0);
    expect(sessionLevelChange(1, 0)).toBe(0);
    expect(sessionLevelChange(2, 2)).toBe(1);
    expect(sessionLevelChange(2, 1)).toBe(0);
    expect(sessionLevelChange(2, 0)).toBe(-1);
  });
  it('sesijos pabaiga: kyla daugiausia vienu lygiu, ne virš 5 ir ne žemiau 1', () => {
    const results = (skillId: string, oks: boolean[]) =>
      oks.map((firstTry) => ({ skillId, firstTry }));
    let p = emptyProgress();
    const all = results(
      'money',
      Array.from({ length: 8 }, () => true),
    );
    let r = recordSessionDone(p, all);
    expect(r.progress.skills.money?.level).toBe(2);
    expect(r.leveledUp).toEqual(['money']);
    p = { ...r.progress, skills: { money: { ...initialSkillState(5) } } };
    r = recordSessionDone(p, all);
    expect(r.progress.skills.money?.level).toBe(5);
    expect(r.leveledUp).toEqual([]);
    r = recordSessionDone(emptyProgress(), results('money', [false, false, false, true]));
    expect(r.progress.skills.money?.level).toBe(1);
  });
  it('mišri sesija: kiekvienas įgūdis vertinamas atskirai', () => {
    const r = recordSessionDone(emptyProgress(), [
      { skillId: 'counting', firstTry: true },
      { skillId: 'counting', firstTry: true },
      { skillId: 'shapes', firstTry: false },
      { skillId: 'shapes', firstTry: false },
      { skillId: 'logic', firstTry: true },
    ]);
    expect(r.progress.skills.counting?.level).toBe(2);
    expect(r.progress.skills.shapes?.level).toBe(1);
    expect(r.progress.skills.logic?.level).toBe(1);
    expect(r.leveledUp).toEqual(['counting']);
  });
});

describe('sesija', () => {
  it.each(TOPICS.map((t) => t.id))(
    'tema %s: 8 užduotys, be 3 to paties generatoriaus iš eilės',
    (topicId) => {
      for (let seed = 1; seed < 50; seed++) {
        const history: Task[] = [];
        for (let i = 0; i < 8; i++) {
          history.push(nextTask({ topicId, length: 8, seed }, i, {}, history));
        }
        expect(history).toHaveLength(8);
        for (let i = 2; i < history.length; i++) {
          const g = history.slice(i - 2, i + 1).map((t) => t.generatorId);
          expect(g[0] === g[1] && g[1] === g[2]).toBe(false);
        }
      }
    },
  );
});

describe('🔁 kartojimas', () => {
  const run = (
    skills: Record<string, ReturnType<typeof initialSkillState>>,
    played: Record<string, number>,
    seed: number,
  ) => {
    const hist: Task[] = [];
    for (let i = 0; i < 8; i++) {
      hist.push(nextTask({ topicId: 'kartojimas', length: 8, seed }, i, skills, hist, played));
    }
    return hist.map((t) => t.generatorId);
  };
  it('tik jau žaisti tipai; tas pats ne iš eilės', () => {
    const played = { 'connect-dots': 3, 'number-maze': 2, shop: 4, 'number-pairs': 1 };
    for (let seed = 1; seed < 30; seed++) {
      const ids = run({}, played, seed);
      expect(ids.every((id) => id in played)).toBe(true);
      for (let i = 1; i < ids.length; i++) {
        expect(ids[i]).not.toBe(ids[i - 1]);
      }
    }
  });
  it('nieko nežaista — imami visi tipai (ne klaida)', () => {
    expect(run({}, {}, 1)).toHaveLength(8);
  });
  it('žaista 1, 2 ar 3 tipai — kartojami TIK jie (Codex auditas 2026-12-15)', () => {
    const histories: Record<string, number>[] = [
      { 'find-letter': 8 },
      { 'find-letter': 8, shop: 2 },
      { 'find-letter': 8, shop: 2, clock: 1 },
    ];
    for (const played of histories) {
      for (let seed = 1; seed < 20; seed++) {
        expect(run({}, played, seed).every((id) => id in played)).toBe(true);
      }
    }
  });
  it('tipo statistika svarbiau nei įgūdžio: seniai žaistas tipas su klaidomis — pirmas', () => {
    const old = new Date(Date.now() - 10 * 86_400_000).toISOString();
    const fresh = new Date().toISOString();
    // tas pats įgūdis „reading“: Perskaityk seniai ir su klaidomis, Perskaityk ir paspausk — ką tik ir gerai
    const types = {
      'read-word': { attempts: 10, firstTry: 3, lastPlayedAt: old },
      'read-count': { attempts: 10, firstTry: 10, lastPlayedAt: fresh },
      'build-word': { attempts: 10, firstTry: 10, lastPlayedAt: fresh },
      'find-letter': { attempts: 10, firstTry: 10, lastPlayedAt: fresh },
    };
    const played = Object.fromEntries(Object.keys(types).map((k) => [k, 10]));
    let first = 0;
    for (let seed = 1; seed <= 30; seed++) {
      const t = nextTask(
        { topicId: 'kartojimas', length: 8, seed },
        0,
        {},
        [],
        played,
        [],
        [],
        types,
      );
      first += t.generatorId === 'read-word' ? 1 : 0;
    }
    expect(first).toBeGreaterThan(5);
  });
  it('pirmiausia — įgūdis su daugiau klaidų ir seniau žaistas', () => {
    const old = new Date(Date.now() - 10 * 86_400_000).toISOString();
    const skills = {
      money: {
        ...initialSkillState(2),
        totalAttempts: 10,
        totalCorrectFirstTry: 3,
        lastPlayedAt: old,
      },
      'number-order': {
        ...initialSkillState(2),
        totalAttempts: 10,
        totalCorrectFirstTry: 10,
        lastPlayedAt: new Date().toISOString(),
      },
    };
    const played = {
      shop: 5,
      'connect-dots': 5,
      'ordinal-position': 5,
      'number-maze': 5,
      'shadow-match': 5,
      patterns: 5,
    };
    let shopFirst = 0;
    for (let seed = 1; seed < 60; seed++) {
      if (run(skills, played, seed)[0] === 'shop') {
        shopFirst++;
      }
    }
    // 6 kandidatai: atsitiktinai shop pirmas būtų ~1/6 (≈ 10 iš 59); su prioritetu — ~1/3 (≈ 20)
    expect(shopFirst).toBeGreaterThan(14);
  });
});

describe('progresas', () => {
  it('išsaugo ir užkrauna', () => {
    const store = memoryStore();
    let p = emptyProgress();
    p = recordAttempt(p, 'counting', true);
    saveProgress(store, p);
    expect(loadProgress(store).skills.counting?.totalAttempts).toBe(1);
    expect(loadProgress(store).stars).toBe(1);
  });
  it('sugadinti duomenys → tuščias progresas, ne crash', () => {
    const store = memoryStore();
    store.set('uzduoteles:progress', '{blogas json');
    expect(loadProgress(store).v).toBe(1);
  });
});

describe('sesijos įvairovė (founderis 2026-11-29: „naujų nematau“)', () => {
  const run = (topicId: string, seed: number, played: Record<string, number> = {}) => {
    const hist: Task[] = [];
    for (let i = 0; i < 8; i++) {
      hist.push(nextTask({ topicId, length: 8, seed }, i, {}, hist, played));
    }
    return hist.map((t) => t.generatorId);
  };

  it.each(NEW_TOPICS.map((t) => [t.id, t.generatorId]))(
    'naujos užduotys: kortelė %s — tik %s',
    (topicId, generatorId) => {
      for (let seed = 1; seed < 20; seed++) {
        expect(run(topicId, seed).every((id) => id === generatorId)).toBe(true);
      }
    },
  );

  it('tas pats klausimas nesikartoja iš eilės, kol yra kitų (kortelė „Kelintas eilėje?“)', () => {
    for (const level of [1, 3, 5] as const) {
      const skills = { 'number-order': { ...initialSkillState(), level } };
      for (let seed = 1; seed < 40; seed++) {
        const hist: Task[] = [];
        for (let i = 0; i < 8; i++) {
          hist.push(nextTask({ topicId: 'kelintas', length: 8, seed }, i, skills, hist));
        }
        const prompts = hist.map((t) => t.prompt.text);
        for (let i = 1; i < prompts.length; i++) {
          expect(prompts[i]).not.toBe(prompts[i - 1]);
        }
        // 5 lygyje 5 skirtingi klausimai — pirmi penki visi skirtingi
        if (level === 5) {
          expect(new Set(prompts.slice(0, 5)).size).toBe(5);
        }
      }
    }
  });

  it('kai tipų ≥ 8 — sesijoje visi skirtingi', () => {
    for (let seed = 1; seed < 50; seed++) {
      const ids = run('skaiciai', seed);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('niekada nespręsti tipai pirmi', () => {
    const played = { 'find-number': 9, 'count-objects': 9, 'compare-groups': 9 };
    for (let seed = 1; seed < 50; seed++) {
      // 10 tipų, 3 jau žaisti → pirmos 7 — visos dar nematytos
      expect(
        run('skaiciai', seed, played)
          .slice(0, 7)
          .some((id) => id in played),
      ).toBe(false);
    }
  });

  it('tas pats tipas ne du kartus iš eilės (ir mažoje temoje)', () => {
    for (let seed = 1; seed < 50; seed++) {
      const ids = run('sudetis-atimtis', seed);
      expect(ids.every((id, i) => i === 0 || id !== ids[i - 1])).toBe(true);
    }
  });
});

// founderis 2026-12-14: „tam pačiam lygy kartais trys tokie pat — reikia įvairovės“
describe('sesijoje užduotys nesikartoja (paveikslėlis / žodis / atsakymas)', () => {
  const single = Object.entries(TOPIC_GENERATORS).filter(([, ids]) => ids.length === 1);
  it.each(single)(
    '%s: 8 užduočių sesijoje kiekviename lygyje — be pasikartojimų',
    (topicId, ids) => {
      const gen = getGenerator(ids[0]!);
      const report: string[] = [];
      for (const level of gen.levels) {
        // kiek iš viso skirtingų šiame lygyje
        const possible = new Set(
          Array.from({ length: 400 }, (_, s) => taskWhat(gen.generate(s + 1, level))),
        ).size;
        for (const seed of [1, 2, 3]) {
          const history: Task[] = [];
          const skills = { [gen.skillId]: { ...initialSkillState(level) } };
          for (let i = 0; i < 8; i++) {
            history.push(nextTask({ topicId, length: 8, seed }, i, skills, history));
          }
          const unique = new Set(history.map(taskWhat)).size;
          if (unique < Math.min(8, possible)) {
            report.push(`L${level} s${seed}: ${unique} skirtingų iš 8 (galima ${possible})`);
          }
        }
      }
      expect(report).toEqual([]);
    },
    20_000,
  );
});

describe('kita sesija toje pačioje kortelėje — kiti piešiniai', () => {
  it('sujunk taškus ★★★★: antra sesija nekartoja pirmos, kai yra iš ko rinktis', () => {
    const gen = getGenerator('connect-dots');
    const skills = { [gen.skillId]: { ...initialSkillState(4) } };
    const play = (seed: number, recent: Task[]) => {
      const h: Task[] = [];
      for (let i = 0; i < 4; i++) {
        h.push(nextTask({ topicId: 'sujunk-taskus', length: 4, seed }, i, skills, h, {}, recent));
      }
      return h;
    };
    const first = play(11, []);
    const second = play(12, first);
    const firstWhat = new Set(first.map(taskWhat));
    // ★★★★ — 9 paveikslėliai, 4 + 4 telpa be pasikartojimų
    expect(second.filter((t) => firstWhat.has(taskWhat(t)))).toEqual([]);
  });
});

/**
 * Kiekvienas generatorius kiekviename lygyje — ≥ 8 skirtingos užduotys (`taskWhat`), kad 8 užduočių sesijoje
 * nesikartotų (founderis 2026-12-14). Mažesnis — tik čia, su priežastimi (turinio riba, ne tingėjimas).
 */
const SMALL_POOLS: Record<string, { levels: number[]; why: string }> = {
  'find-number': { levels: [1], why: 'skaičiai 1–5 — tik 5' },
  'compare-numbers': { levels: [1], why: 'iki 3 — tik tiek porų' },
  'missing-in-set': {
    levels: [1, 3],
    why: 'mažas skaičių rinkinys; maišosi su kitais Skaičių tipais',
  },
  'number-pairs': {
    levels: [1, 2, 3, 4],
    why: 'iki 5/7/10 tiek porų rūšių; kortelių vieta keičiasi',
  },
  'sequence-order': { levels: [1, 2], why: 'lengvų istorijų 5–7' },
  'size-order': { levels: [1, 2], why: '3 daiktai × 2 dydžiai' },
  'connect-dots': { levels: [1], why: 'paprastų (4–7 taškų) paveikslėlių 7' },
};

describe('kiekvienas generatorius — pakankamai skirtingų užduočių kiekviename lygyje', () => {
  it.each(GENERATORS.map((g) => [g.id, g] as const))('%s', (id, g) => {
    const low: string[] = [];
    for (const level of g.levels) {
      const n = new Set(Array.from({ length: 400 }, (_, s) => taskWhat(g.generate(s + 1, level))))
        .size;
      if (n < 8 && !SMALL_POOLS[id]?.levels.includes(level)) {
        low.push(`L${level}: ${n}`);
      }
    }
    expect(low).toEqual([]);
  });
});

describe('sesijos pradžia: pavadinimas nekartojamas (founderis 2026-12-15)', () => {
  it('atskiro tipo kortelėje — tik užduotis; temoje — pavadinimas ir užduotis', () => {
    const prompt = { text: 'Kur suklydo? Paspausk tą, kuris netinka.', audioKey: 'x' };
    const card = NEW_TOPICS.find((t) => t.id === 'kur-suklydo');
    expect(sessionIntro(card, prompt)).toEqual([prompt]);
    const theme = TOPICS.find((t) => t.id === 'skaiciai')!;
    expect(sessionIntro(theme, prompt).map((s) => s.text)).toEqual(['Skaičiai.', prompt.text]);
    const starts = { text: 'Skaičiai — rask didžiausią.', audioKey: 'y' };
    expect(sessionIntro(theme, starts)).toEqual([starts]);
  });
});
