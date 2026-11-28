import { describe, expect, it } from 'vitest';

import { COLORING_PICTURES } from '@/content/coloring';
import { DRAWING_PHRASES, PALETTE } from '@/content/drawing';

describe('spalvinimo paveikslėliai', () => {
  it('unikalūs id, kiekvienas turi ≥ 3 spalvinamus plotus', () => {
    const ids = COLORING_PICTURES.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of COLORING_PICTURES) {
      const regionIds = p.regions.map((r) => r.id);
      expect(new Set(regionIds).size).toBe(regionIds.length);
      expect(p.regions.filter((r) => !r.bg).length).toBeGreaterThanOrEqual(3);
    }
  });

  it('„lenta“ neužimta paveikslėlio id (maršrutas /piesti/lenta)', () => {
    expect(COLORING_PICTURES.some((p) => p.id === 'lenta')).toBe(false);
  });
});

describe('paletė', () => {
  it('unikalios spalvos, kiekviena turi balso frazę', () => {
    expect(new Set(PALETTE.map((p) => p.id)).size).toBe(PALETTE.length);
    for (const p of PALETTE) {
      expect(DRAWING_PHRASES).toContain(p.label);
    }
  });
});
