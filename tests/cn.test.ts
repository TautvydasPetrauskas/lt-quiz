import { describe, expect, it } from 'vitest';

import { cn } from '@/lib/cn';

describe('cn (tailwind-merge su savais tokenais)', () => {
  it('neišmeta kontūro pločio ir spalvos kartu', () => {
    expect(cn('border-chunky border-line')).toBe('border-chunky border-line');
  });
  it('šrifto dydžio tokenas nekonfliktuoja su spalva', () => {
    expect(cn('text-number text-ink')).toBe('text-number text-ink');
  });
  it('tie patys tokenai vis dar perrašomi', () => {
    expect(cn('shadow-press', 'shadow-press-sm')).toBe('shadow-press-sm');
    expect(cn('bg-surface', 'bg-primary')).toBe('bg-primary');
  });
});
