import { skillsForTopic } from '@/content/catalog';

import { initialSkillState, type SkillState } from './difficulty';
import { generatorsForSkill } from './generators';
import { createRng } from './rng';
import type { Level, Task } from './types';

/**
 * Sesija = trumpas rinkinys (default 8 užduotėlės), po kurio — šventimas ir pertrauka.
 * Užduotys generuojamos po vieną (lazy), kad kitos užduoties lygis atsižvelgtų į ką tik duotą atsakymą.
 *
 * Taisyklės:
 *  - įgūdžiai kaitaliojami (interleaving) — ne 8 to paties tipo iš eilės;
 *  - tas pats generatorius ne daugiau 2 kartų iš eilės;
 *  - lygis imamas iš `skillStates` (adaptyvus), naujam įgūdžiui — 1.
 */
export type SessionPlan = { topicId: string; length: number; seed: number };

export const DEFAULT_SESSION_LENGTH = 8;

export function nextTask(
  plan: SessionPlan,
  index: number,
  skillStates: Record<string, SkillState>,
  history: Task[],
): Task {
  const rng = createRng(plan.seed + index * 7919);
  const skills = skillsForTopic(plan.topicId);
  if (skills.length === 0) {
    throw new Error(`Tema be įgūdžių: ${plan.topicId}`);
  }

  const last2 = history.slice(-2).map((t) => t.generatorId);
  const candidates = skills
    .flatMap((s) => generatorsForSkill(s.id))
    .filter((g) => !(last2.length === 2 && last2[0] === g.id && last2[1] === g.id));
  // Pirmenybė įgūdžiui, kuris šioje sesijoje rodytas mažiausiai
  const shownCount = (skillId: string) => history.filter((t) => t.skillId === skillId).length;
  const minShown = Math.min(...candidates.map((g) => shownCount(g.skillId)));
  const pool = candidates.filter((g) => shownCount(g.skillId) === minShown);
  const gen = rng.pick(pool.length ? pool : candidates);

  const state = skillStates[gen.skillId] ?? initialSkillState();
  const level = clampToSupported(state.level, gen.levels);
  return gen.generate(rng.int(1, 2 ** 31 - 1), level);
}

function clampToSupported(level: Level, supported: Level[]): Level {
  if (supported.includes(level)) {
    return level;
  }
  const lower = supported.filter((l) => l <= level);
  return (lower.length ? Math.max(...lower) : Math.min(...supported)) as Level;
}
