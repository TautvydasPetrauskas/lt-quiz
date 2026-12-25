import { GENERATORS } from '@/engine/generators';
import type { ProgressV1, TypeStats } from '@/engine/progress';

import { ALL_CATEGORIES, NEW_TOPICS } from './catalog';

/**
 * Pažangos ataskaita tėvams (07 dok. 6 punktas, 2026-12-24). Remiasi TIK tuo, kas jau saugoma įrenginyje
 * (`progress.types`): kiek kartų žaista, kiek iš pirmo karto, kiek kartų paryškintas teisingas (`hinted`).
 * Skaičiai — per visą laiką, ne per paskutinę savaitę: jei pradžioje sekėsi sunkiai, procentas kyla lėtai.
 *
 *  - **Sekasi be pagalbos:** ≥ `MIN_ATTEMPTS` bandymų ir ≥ 75 % iš pirmo karto (ta pati riba kaip lygiui kilti).
 *  - **Dažniau reikia pagalbos:** < 50 % iš pirmo karto arba ≥ ketvirtadalyje užduočių paryškintas teisingas.
 *  - **Išbandyti toliau:** dar nežaistos atskiros kortelės, pirmiausia iš skirtukų, kuriuose vaikas jau žaidžia.
 */
export const MIN_ATTEMPTS = 4;
export const GOOD_RATIO = 0.75;
export const WEAK_RATIO = 0.5;
export const HINT_RATIO = 0.25;
/** Mažiau nei tiek bandymų iš viso — ataskaita dar nieko nepasakytų. */
export const MIN_TOTAL = 8;
const LIST_MAX = 5;
const NEXT_MAX = 3;

export type ReportLine = {
  generatorId: string;
  title: string;
  attempts: number;
  firstTry: number;
  hinted: number;
};
export type ProgressReport = {
  total: number;
  enoughData: boolean;
  independent: ReportLine[];
  needsHelp: ReportLine[];
  tryNext: { cardId: string; title: string; category: string }[];
};

/** Tėvams rodomas pavadinimas — kortelės (ką vaikas spaudžia), jei tipas turi savo kortelę. */
const cardTitle = new Map(NEW_TOPICS.map((t) => [t.generatorId, t.title]));
const genTitle = new Map(GENERATORS.map((g) => [g.id, g.title]));

const line = (generatorId: string, s: TypeStats): ReportLine => ({
  generatorId,
  title: cardTitle.get(generatorId) ?? genTitle.get(generatorId) ?? generatorId,
  attempts: s.attempts,
  firstTry: s.firstTry,
  hinted: s.hinted ?? 0,
});

export function progressReport(progress: Pick<ProgressV1, 'types'>): ProgressReport {
  const types = progress.types ?? {};
  const lines = Object.entries(types)
    .filter(([id]) => genTitle.has(id))
    .map(([id, s]) => line(id, s));
  const total = lines.reduce((n, l) => n + l.attempts, 0);
  const rated = lines.filter((l) => l.attempts >= MIN_ATTEMPTS);
  const ratio = (l: ReportLine) => l.firstTry / l.attempts;
  const weak = (l: ReportLine) => ratio(l) < WEAK_RATIO || l.hinted / l.attempts >= HINT_RATIO;

  const independent = rated
    .filter((l) => ratio(l) >= GOOD_RATIO && !weak(l))
    .toSorted((a, b) => b.attempts - a.attempts)
    .slice(0, LIST_MAX);
  const needsHelp = rated
    .filter(weak)
    .toSorted((a, b) => ratio(a) - ratio(b) || b.attempts - a.attempts)
    .slice(0, LIST_MAX);

  const byId = new Map(NEW_TOPICS.map((t) => [t.id, t]));
  const played = (cardId: string) => {
    const t = byId.get(cardId);
    return t !== undefined && (types[t.generatorId]?.attempts ?? 0) > 0;
  };
  const singleCards = (cards: readonly string[]) => cards.filter((c) => byId.has(c));
  // pirmiausia skirtukai, kuriuose jau žaidžia (daugiausia žaistų kortelių), tada kiti — katalogo tvarka
  const categories = ALL_CATEGORIES.map((c, order) => ({
    c,
    order,
    playedCount: singleCards(c.cards).filter(played).length,
  })).toSorted((a, b) => b.playedCount - a.playedCount || a.order - b.order);
  const tryNext: ProgressReport['tryNext'] = [];
  for (const { c } of categories) {
    for (const cardId of singleCards(c.cards)) {
      if (tryNext.length < NEXT_MAX && !played(cardId)) {
        tryNext.push({ cardId, title: byId.get(cardId)!.title, category: c.title });
        break; // po vieną iš skirtuko — kad pasiūlymai būtų įvairūs
      }
    }
  }

  return { total, enoughData: total >= MIN_TOTAL, independent, needsHelp, tryNext };
}
