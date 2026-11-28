import type { ReactNode } from 'react';

import { Fade, Merge } from '@/components/motion';
import { NumberTile } from '@/components/NumberTile';
import type { Visual } from '@/engine/types';

import { ItemGroup } from './ItemGroup';

type Eq = Extract<Visual, { kind: 'equation' }>;

const Sign = ({ children }: { children: ReactNode }) => (
  <span className="text-number-sm leading-none font-black text-ink-soft md:text-number">
    {children}
  </span>
);

/**
 * Lygtyje matosi kelios grupės vienoje eilėje — dydis pagal VISŲ matomų objektų skaičių,
 * kad lygtis netrūktų į dvi eilutes planšetėje.
 */
function equationItemSize(v: Eq): string {
  const shown =
    (v.hidden === 'left' ? 0 : v.left) +
    (v.hidden === 'result' ? 0 : v.result) +
    (v.hidden === 'right' || v.op === '-' ? 0 : v.right);
  if (shown <= 6) {
    return 'size-12 md:size-20';
  }
  if (shown <= 12) {
    return 'size-10 md:size-14';
  }

  return 'size-8 md:size-11';
}

/**
 * a ○ b = □. Su objektais (žemi lygiai) — grupės; be jų — skaičiai.
 * Atimtyje su objektais: kairėje visa grupė, iš kurios `right` paskutinių „išnykę“; dešinėje — skaičius.
 */
export function Equation({
  v,
  slot,
  celebrate = false,
}: {
  v: Eq;
  slot: ReactNode;
  /** teisingai: sudėtyje su objektais abi grupės „susijungia“ (Merge), ženklas tarp jų išnyksta */
  celebrate?: boolean;
}) {
  const merging = celebrate && v.op === '+' && Boolean(v.item) && v.hidden === 'result';
  const size = equationItemSize(v);

  const part = (k: 'left' | 'right' | 'result') => {
    if (v.hidden === k) {
      return slot;
    }
    const n = v[k];
    if (!v.item || (v.op === '-' && k === 'right')) {
      return <NumberTile value={n} className="text-number-sm md:text-number" />;
    }

    return (
      <ItemGroup
        item={v.item}
        count={n}
        size={size}
        faded={v.op === '-' && k === 'left' && v.animateRemoval ? v.right : 0}
      />
    );
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-gutter-sm md:gap-gutter">
      <Merge active={merging} toward={1}>
        {part('left')}
      </Merge>
      <Fade hidden={merging}>
        <Sign>{v.op === '+' ? '+' : '−'}</Sign>
      </Fade>
      <Merge active={merging} toward={-1}>
        {part('right')}
      </Merge>
      <Sign>=</Sign>
      {part('result')}
    </div>
  );
}
