import { describe, expect, it } from 'vitest';

import { NEW_TOPICS, TOPICS } from '@/content/catalog';
import { initialSkillState, sessionLevelChange, updateSkill } from '@/engine/difficulty';
import {
  emptyProgress,
  loadProgress,
  memoryStore,
  recordAttempt,
  recordSessionDone,
  saveProgress,
} from '@/engine/progress';
import { nextTask } from '@/engine/session';
import type { Task } from '@/engine/types';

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
