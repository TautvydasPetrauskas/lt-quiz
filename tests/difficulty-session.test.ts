import { describe, expect, it } from 'vitest';

import { NEW_TOPICS, TOPICS } from '@/content/catalog';
import { initialSkillState, type SkillState, updateSkill } from '@/engine/difficulty';
import {
  emptyProgress,
  loadProgress,
  memoryStore,
  recordAttempt,
  saveProgress,
} from '@/engine/progress';
import { nextTask } from '@/engine/session';
import type { Task } from '@/engine/types';

const answer = (s: SkillState, results: boolean[]) =>
  results.reduce((acc, ok) => updateSkill(acc, ok), s);

describe('adaptyvus lygis', () => {
  it('greitas startas: naujas įgūdis be klaidų — po 2 teisingų +2 lygiai', () => {
    const s = answer(initialSkillState(1), [true, true]);
    expect(s.level).toBe(3);
    expect(answer(s, [true, true]).level).toBe(5);
  });
  it('greitas startas baigiasi po pirmos klaidos — toliau +1', () => {
    const s = answer(initialSkillState(1), [false, true, true]);
    expect(s.level).toBe(2);
  });
  it('greitas startas baigiasi po 6 bandymų — toliau +1', () => {
    // jau 6 bandymai (net ir be klaidų) — greitas startas nebegalioja, kyla +1
    const veteran: SkillState = {
      ...initialSkillState(2),
      totalAttempts: 6,
      totalCorrectFirstTry: 6,
    };
    expect(answer(veteran, [true, true]).level).toBe(3);
  });
  it('2 teisingi iš eilės → aukštyn; vienas — ne', () => {
    const veteran: SkillState = {
      ...initialSkillState(2),
      totalAttempts: 10,
      totalCorrectFirstTry: 7,
    };
    expect(answer(veteran, [true]).level).toBe(2);
    expect(answer(veteran, [true, true]).level).toBe(3);
    expect(answer(veteran, [true, false, true]).level).toBe(2);
  });
  it('greitas startas neperšoka max lygio', () => {
    expect(answer(initialSkillState(4), [true, true]).level).toBe(5);
    expect(answer(initialSkillState(1), [true, true]).level).toBeLessThanOrEqual(5);
  });
  it('2 klaidos iš eilės → žemyn, bet ne žemiau 1', () => {
    let s = initialSkillState(2);
    s = updateSkill(updateSkill(s, false), false);
    expect(s.level).toBe(1);
    s = updateSkill(updateSkill(s, false), false);
    expect(s.level).toBe(1);
  });
  it('neviršija max lygio', () => {
    let s = initialSkillState(5);
    for (let i = 0; i < 10; i++) {
      s = updateSkill(s, true);
    }
    expect(s.level).toBe(5);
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
