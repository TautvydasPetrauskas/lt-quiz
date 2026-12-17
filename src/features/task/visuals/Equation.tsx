import type { ReactNode } from 'react';

import { Appear, Fade, Merge } from '@/components/motion';
import { NumberTile } from '@/components/NumberTile';
import type { FrameCell } from '@/engine/help';
import type { Visual } from '@/engine/types';

import { ItemGroup } from './ItemGroup';
import { TenFrameHelp } from './TenFrame';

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
  // paveikslėlių eilutėje: kairė grupė + dešinė arba rezultatas („kiek trūksta“)
  const shown = v.left + (v.hidden === 'right' ? v.result : v.right);
  if (shown <= 6) {
    return 'size-12 md:size-24';
  }
  if (shown <= 12) {
    return 'size-10 md:size-16';
  }

  return 'size-8 md:size-12';
}

/**
 * a ○ b = □. **Arba paveikslėliai, arba skaičiai — ne abu** (founderis 2026-11-29: „jei skaičiai — tai skaičiai,
 * jei vaisiai — tai vaisiai“; anksčiau po paveikslėliais buvo dar ir skaičių eilutė):
 *  - su objektais sudėtis ir atimtis atrodo VIENODAI (founderis 2026-11-29): „🍎 + 🍎🍎 = □“, „🍓🍓 − 🍓 = □“.
 *    Teisingai: sudėtyje grupės susijungia (Merge); atimtyje „− 🍓“ išnyksta, o kairėje tiek pat
 *    paskutinių perbraukiama ✕ ir lieka vietoje (motion.md) — matosi, kiek liko;
 *  - „kiek trūksta“ su objektais: „🌸 + □ = 🌸🌸🌸🌸🌸“;
 *  - be objektų — tik skaičių eilutė „3 − 2 = □“.
 */
export function Equation({
  v,
  slot,
  celebrate = false,
  help,
}: {
  v: Eq;
  slot: ReactNode;
  /** po 2 klaidų — lygybė dešimtukuose po skaičiais (tik be paveikslėlių) */
  help?: readonly FrameCell[];
  /** teisingai: sudėtyje su objektais abi grupės „susijungia“ (Merge), ženklas tarp jų išnyksta */
  celebrate?: boolean;
}) {
  const merging = celebrate && v.op === '+' && Boolean(v.item) && v.hidden === 'result';
  const removing = celebrate && v.op === '-' && Boolean(v.item) && v.hidden === 'result';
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

  if (!v.item || v.hidden === 'left' || (v.hidden === 'right' && v.op === '-')) {
    return help ? (
      <div className="flex flex-col items-center gap-4 md:gap-gutter short:gap-2">
        {numbers}
        <Appear>
          <TenFrameHelp cells={help} />
        </Appear>
      </div>
    ) : (
      numbers
    );
  }

  // „Kiek trūksta“ su paveikslėliais: 🌸 + □ = 🌸🌸🌸🌸🌸
  if (v.hidden === 'right') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm md:gap-gutter">
        <ItemGroup item={v.item} count={v.left} size={size} />
        <Sign>+</Sign>
        {slot}
        <Sign>=</Sign>
        <ItemGroup item={v.item} count={v.result} size={size} />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-wrap items-center justify-center gap-gutter-sm md:gap-gutter">
        <Merge active={merging} toward={1}>
          <ItemGroup
            item={v.item}
            count={v.left}
            size={size}
            faded={removing ? v.right : 0}
            crossDelay={0}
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
        ) : (
          <>
            <Fade hidden={removing}>
              <Sign>−</Sign>
            </Fade>
            <Fade hidden={removing}>
              <ItemGroup item={v.item} count={v.right} size={size} />
            </Fade>
          </>
        )}
        {/* „= □“ kartu — telefone nesiskiria į dvi eilutes */}
        <span className="inline-flex items-center gap-gutter-sm md:gap-gutter">
          <Sign>=</Sign>
          {slot}
        </span>
      </div>
    </div>
  );
}
