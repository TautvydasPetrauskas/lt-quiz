import { skillsForTopic, TOPIC_GENERATORS } from '@/content/catalog';

import { initialSkillState, type SkillState } from './difficulty';
import { generatorsForSkill, getGenerator } from './generators';
import { createRng } from './rng';
import type { Level, Task } from './types';

/**
 * Sesija = trumpas rinkinys (default 8 užduotėlės), po kurio — šventimas ir pertrauka.
 * Užduotys generuojamos po vieną (lazy), kad kitos užduoties lygis atsižvelgtų į ką tik duotą atsakymą.
 *
 * Taisyklės (founderis 2026-11-29: „tos pačios, naujų nematau“ — įvairovė svarbiausia):
 *  - sesijoje pirmiausia **dar nerodyti šioje sesijoje** užduočių tipai (ne įgūdžiai — kitaip įgūdis su
 *    vienu tipu, pvz. „Rask skaičių“, iškrisdavo 4× dažniau nei „Sujunk taškus“);
 *  - tarp jų — **mažiausiai kartų išspręsti apskritai** (`played`), t. y. nauji tipai iškart pasirodo;
 *  - tas pats tipas ne 2 kartus iš eilės; kai tipų mažiau nei užduočių — kartojasi tolygiai;
 *  - lygis imamas iš `skillStates` (adaptyvus), naujam įgūdžiui — 1.
 */
export type SessionPlan = { topicId: string; length: number; seed: number };

export const DEFAULT_SESSION_LENGTH = 8;

export function nextTask(
  plan: SessionPlan,
  index: number,
  skillStates: Record<string, SkillState>,
  history: Task[],
  /** Kiek kartų kiekvienas tipas išspręstas apskritai (progress.played). */
  played: Record<string, number> = {},
): Task {
  const rng = createRng(plan.seed + index * 7919);
  const listed = TOPIC_GENERATORS[plan.topicId];
  const all = listed
    ? listed.map(getGenerator)
    : skillsForTopic(plan.topicId).flatMap((s) => generatorsForSkill(s.id));
  if (all.length === 0) {
    throw new Error(`Tema be užduočių: ${plan.topicId}`);
  }

  const last = history.at(-1)?.generatorId;
  const candidates = all.length > 1 ? all.filter((g) => g.id !== last) : all;
  const shown = (id: string) => history.filter((t) => t.generatorId === id).length;
  const minShown = Math.min(...candidates.map((g) => shown(g.id)));
  const fresh = candidates.filter((g) => shown(g.id) === minShown);
  const minPlayed = Math.min(...fresh.map((g) => played[g.id] ?? 0));
  const gen = rng.pick(fresh.filter((g) => (played[g.id] ?? 0) === minPlayed));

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
