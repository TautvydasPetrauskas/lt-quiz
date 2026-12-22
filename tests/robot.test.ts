import { describe, expect, it } from 'vitest';

import { checkAnswer } from '@/engine/check';
import { robotPath, runProgram, shortestPath } from '@/engine/generators/robot';
import type { Level } from '@/engine/types';

const SEEDS = Array.from({ length: 300 }, (_, i) => i * 7919 + 3);
const LEVELS: Level[] = [1, 2, 3, 4, 5];

const gen = (seed: number, level: Level) => {
  const t = robotPath.generate(seed, level);
  if (t.interaction.kind !== 'program' || t.solution.kind !== 'program') {
    throw new Error('program');
  }
  return { t, ia: t.interaction, sol: t.solution.steps };
};

describe('Nuvesk robotuką', () => {
  it('sprendimas — trumpiausias kelias, nuveda iki žvaigždutės, vietų tiek pat', () => {
    for (const level of LEVELS) {
      for (const seed of SEEDS) {
        const { ia, sol } = gen(seed, level);
        const run = runProgram(ia, sol);
        expect(run.stuck).toBe(-1);
        expect(run.end).toBe(ia.goal);
        expect(sol.length).toBe(ia.slots);
        expect(shortestPath(ia, ia.start, ia.goal)!.length).toBe(sol.length);
        expect(ia.rocks).not.toContain(ia.start);
        expect(ia.rocks).not.toContain(ia.goal);
      }
    }
  });

  it('lygiai: ★ tiesiai 2, ★★ 3 su posūkiu, ★★★–★★★★ akmenys trukdo, ★★★★★ ilgis 4–6', () => {
    for (const seed of SEEDS) {
      const l1 = gen(seed, 1);
      expect(l1.sol.length).toBe(2);
      expect(new Set(l1.sol).size).toBe(1);
      const l2 = gen(seed, 2);
      expect(l2.sol.length).toBe(3);
      expect(new Set(l2.sol).size).toBe(2);
      for (const level of [3, 4] as Level[]) {
        const { ia, sol } = gen(seed, level);
        expect(ia.rocks.length).toBeGreaterThan(0);
        expect(sol.length).toBeGreaterThanOrEqual(level === 3 ? 3 : 5);
        expect(sol.length).toBeLessThanOrEqual(level === 3 ? 4 : 6);
      }
      expect(gen(seed, 5).sol.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('kitokia programa, irgi nuvedanti tiek pat žingsnių, priimama; per trumpa / užkliūnanti — ne', () => {
    for (const seed of SEEDS) {
      const { t, ia, sol } = gen(seed, 2);
      // ★★: dvi kryptys — sukeitus tvarką (→→↓ vs ↓→→) irgi tinka, jei kelias laisvas
      const other = sol.toReversed();
      expect(checkAnswer(t, { kind: 'program', steps: other }).correct).toBe(
        runProgram(ia, other).end === ia.goal,
      );
      expect(checkAnswer(t, { kind: 'program', steps: sol.slice(1) }).correct).toBe(false);
    }
  });

  it('★★★★★ „Pataisyk“: duota programa netinka, skiriasi nuo sprendimo viena rodykle', () => {
    for (const seed of SEEDS) {
      const { t, ia, sol } = gen(seed, 5);
      expect(ia.given).not.toBeNull();
      const given = ia.given!;
      expect(checkAnswer(t, { kind: 'program', steps: given }).correct).toBe(false);
      expect(given.filter((d, i) => d !== sol[i]).length).toBe(1);
    }
  });

  it('kiekviename lygyje ≥ 8 skirtingi žemėlapiai', () => {
    for (const level of LEVELS) {
      const maps = new Set(SEEDS.slice(0, 40).map((s) => gen(s, level).t.variety));
      expect(maps.size).toBeGreaterThanOrEqual(8);
    }
  });
});
