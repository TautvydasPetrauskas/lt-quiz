import { describe, expect, it } from 'vitest';

import { CATEGORIES, NEW_TOPICS } from '@/content/catalog';
import { progressReport } from '@/content/report';
import { emptyProgress, recordAttempt, type TypeStats } from '@/engine/progress';

const at = '2026-12-24T10:00:00.000Z';
const s = (attempts: number, firstTry: number, hinted = 0): TypeStats => ({
  attempts,
  firstTry,
  hinted,
  lastPlayedAt: at,
});
const gen = (cardId: string) => NEW_TOPICS.find((t) => t.id === cardId)!.generatorId;

describe('Pažangos ataskaita tėvams', () => {
  it('be duomenų — per mažai, siūlo pradėti', () => {
    const r = progressReport(emptyProgress());
    expect(r.enoughData).toBe(false);
    expect(r.independent).toEqual([]);
    expect(r.needsHelp).toEqual([]);
    expect(r.tryNext.length).toBe(3);
  });

  it('skirsto: sekasi / reikia pagalbos; mažai bandymų — niekur', () => {
    const r = progressReport({
      types: {
        [gen('robotukas')]: s(8, 7),
        [gen('jausmai')]: s(8, 3),
        [gen('misles')]: s(8, 7, 2), // daug iš pirmo karto, bet 2 iš 8 paryškinta → pagalbos
        [gen('skesta')]: s(3, 0),
      },
    });
    expect(r.enoughData).toBe(true);
    expect(r.independent.map((l) => l.title)).toEqual(['Nuvesk robotuką']);
    expect(r.needsHelp.map((l) => l.generatorId)).toEqual([gen('jausmai'), gen('misles')]);
    expect(JSON.stringify(r)).not.toContain(gen('skesta') + '"');
  });

  it('siūlo nežaistas korteles pirmiausia iš skirtuko, kuriame vaikas žaidžia', () => {
    const r = progressReport({ types: { [gen('jausmai')]: s(8, 8) } });
    const asIrKiti = CATEGORIES.find((c) => c.id === 'as-ir-kiti')!;
    expect(r.tryNext[0]?.category).toBe(asIrKiti.title);
    expect(r.tryNext.map((t) => t.cardId)).not.toContain('jausmai');
    expect(new Set(r.tryNext.map((t) => t.category)).size).toBe(r.tryNext.length);
  });

  it('nežinomi (ištrinti) tipai ignoruojami', () => {
    const r = progressReport({ types: { 'ištrintas-tipas': s(20, 1) } });
    expect(r.needsHelp).toEqual([]);
    expect(r.total).toBe(0);
  });

  it('recordAttempt skaičiuoja paryškintus', () => {
    let p = emptyProgress();
    p = recordAttempt(p, 'counting', false, 'count-objects', new Date(at), true);
    p = recordAttempt(p, 'counting', true, 'count-objects', new Date(at));
    expect(p.types?.['count-objects']).toEqual(s(2, 1, 1));
  });
});
