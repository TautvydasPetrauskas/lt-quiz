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
  // paveikslėlių eilutėje: kairė grupė (+ dešinė sudėtyje)
  const shown = v.left + (v.op === '+' ? v.right : 0);
  if (shown <= 6) {
    return 'size-12 md:size-20';
  }
  if (shown <= 12) {
    return 'size-10 md:size-14';
  }

  return 'size-8 md:size-11';
}

/**
 * a ○ b = □. Su objektais (žemi lygiai): **viršuje paveikslėliai**, **apačioje skaičiais** „3 − 2 = □“
 * (founderis 2026-11-28: vaikas nesuprato, kad grupė su perbrauktais yra „3 − 2“).
 *  - atimtis: viena grupė, `right` paskutinių perbraukta ✕;
 *  - sudėtis: dvi grupės su „+“; teisingai — susijungia (Merge).
 * Be objektų — tik skaičių eilutė.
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

  const num = (k: 'left' | 'right' | 'result') =>
    v.hidden === k ? slot : <NumberTile value={v[k]} className="text-number-sm md:text-number" />;

  const numbers = (
    <div className="flex flex-wrap items-center justify-center gap-gutter-sm md:gap-gutter">
      {num('left')}
      <Sign>{v.op === '+' ? '+' : '−'}</Sign>
      {num('right')}
      <Sign>=</Sign>
      {num('result')}
    </div>
  );

  if (!v.item) {
    return numbers;
  }

  return (
    <div className="flex flex-col items-center gap-4 md:gap-6 short:gap-2">
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm md:gap-gutter">
        <Merge active={merging} toward={1}>
          <ItemGroup
            item={v.item}
            count={v.left}
            size={size}
            faded={v.op === '-' && v.animateRemoval ? v.right : 0}
          />
        </Merge>
        {v.op === '+' ? (
          <>
            <Fade hidden={merging}>
              <Sign>+</Sign>
            </Fade>
            <Merge active={merging} toward={-1}>
              <ItemGroup item={v.item} count={v.right} size={size} />
            </Merge>
          </>
        ) : null}
      </div>
      {numbers}
    </div>
  );
}
