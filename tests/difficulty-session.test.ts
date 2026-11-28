import { describe, expect, it } from 'vitest';

import { TOPICS } from '@/content/catalog';
import { initialSkillState, updateSkill } from '@/engine/difficulty';
import {
  emptyProgress,
  loadProgress,
  memoryStore,
  recordAttempt,
  saveProgress,
} from '@/engine/progress';
import { nextTask } from '@/engine/session';
import type { Task } from '@/engine/types';

describe('adaptyvus lygis', () => {
  it('3 teisingi iš eilės → aukštyn', () => {
    let s = initialSkillState(1);
    for (let i = 0; i < 3; i++) {
      s = updateSkill(s, true);
    }
    expect(s.level).toBe(2);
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
