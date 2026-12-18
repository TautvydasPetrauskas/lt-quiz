'use client';

import { useEffect, useState } from 'react';

import { duration, Pop, Pulse } from '@/components/motion';
import { Stick, StickBundle } from '@/components/PlaceValue';
import { Pressable } from '@/components/Pressable';
import type { Interaction } from '@/engine/types';
import { cn } from '@/lib/cn';

import type { TaskViewProps } from '../types';
import { OptionTile, type TileState } from './OptionTile';
import { useWrongIds } from './useWrongIds';

type Props = TaskViewProps & { ia: Extract<Interaction, { kind: 'bundle' }> };

const STICK = 'h-20 max-[380px]:h-16 md:h-28 short:h-12';
const BUNDLE = 'h-24 max-[380px]:h-20 md:h-32 short:h-14';

/**
 * „Surišk dešimtį“ (1 klasė). Viršuje — ryšuliai ir gumytė su 10 vietų, apačioje — pavienių pagaliukų krūvelė.
 * `tie`: kiekvienas paspaudimas ant krūvelės perkelia vieną pagaliuką į gumytę; dešimtas — gumytė susiveržia,
 * atsiranda naujas ryšulys (Pop). `untie`: paspaudus ryšulius — vienas išsiriša į 10 pavienių.
 * Variantai (skaičiai) įjungiami tik atlikus veiksmą — atsakymas pagal tai, kas matosi. Sumos ekrane nėra.
 */
export function BundleTask({ task, ia, phase, hint, onAnswer }: Props) {
  const [wrong, addWrong] = useWrongIds();
  const [chosen, setChosen] = useState<string | null>(null);
  const [bundles, setBundles] = useState(ia.bundles);
  const [loose, setLoose] = useState(ia.loose);
  const [band, setBand] = useState(0);
  const [acted, setActed] = useState(false);
  const sol = task.solution;
  const correctId = sol.kind === 'choice' ? sol.optionId : null;

  // 10 gumytėje → trumpai pamato pilną gumytę, tada ji susiriša į ryšulį
  useEffect(() => {
    if (band < 10) {
      return;
    }
    const id = setTimeout(() => {
      setBand(0);
      setBundles((b) => b + 1);
      setActed(true);
    }, duration.pop * 1000);
    return () => clearTimeout(id);
  }, [band]);

  const tapPile = () => {
    if (acted || band >= 10 || loose === 0) {
      return;
    }
    setLoose((l) => l - 1);
    setBand((b) => b + 1);
  };

  const untie = () => {
    if (acted || bundles === 0) {
      return;
    }
    setBundles((b) => b - 1);
    setLoose((l) => l + 10);
    setActed(true);
  };

  const pick = (id: string) => {
    setChosen(id);
    if (!onAnswer({ kind: 'choice', optionId: id })) {
      addWrong(id);
    }
  };

  const stateOf = (id: string): TileState => {
    if (phase === 'correct' && id === chosen) {
      return 'correct';
    }
    if (hint && id === correctId) {
      return 'hint';
    }
    return wrong.has(id) ? 'wrong' : 'idle';
  };

  const bundleRow = (
    <span className="flex flex-wrap items-end justify-center gap-1 md:gap-2">
      {Array.from({ length: bundles }, (_, i) => (
        <Pop key={i} active={ia.action === 'tie' && acted && i === bundles - 1}>
          <StickBundle className={BUNDLE} />
        </Pop>
      ))}
    </span>
  );

  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 md:gap-8 short:gap-2">
        <div className="flex flex-wrap items-end justify-center gap-3 md:gap-6">
          {ia.action === 'untie' ? (
            // atrišti: paspausk ryšulius
            <Pulse active={!acted}>
              <Pressable
                size="free"
                tone="surface"
                disabled={acted || phase !== 'task'}
                onClick={untie}
                aria-label="Ryšuliai"
                data-testid="bundles"
                className="min-h-16 min-w-16 p-2 md:p-3"
              >
                {bundleRow}
              </Pressable>
            </Pulse>
          ) : bundles > 0 ? (
            <span data-testid="bundles" className="p-2 md:p-3">
              {bundleRow}
            </span>
          ) : null}
          {ia.action === 'tie' && !acted ? (
            // gumytė: 10 vietų (tušti — blankūs pagaliukai)
            <span
              data-testid="band"
              data-count={band}
              className={cn(
                'flex items-end gap-0.5 rounded-tile border-chunky border-dashed border-band p-1.5 md:gap-1 md:p-2',
                band === 10 ? 'bg-hint' : 'bg-surface',
              )}
            >
              {Array.from({ length: 10 }, (_, i) => (
                <Stick key={i} className={cn(STICK, i >= band && 'opacity-20')} />
              ))}
            </span>
          ) : null}
        </div>
        {/* pavieniai pagaliukai */}
        {ia.action === 'tie' ? (
          <Pulse active={!acted && phase === 'task'}>
            <Pressable
              size="free"
              tone="surface"
              disabled={acted || phase !== 'task'}
              onClick={tapPile}
              aria-label="Pagaliukai"
              data-testid="pile"
              data-count={loose}
              className="min-h-16 min-w-24 px-3 py-2 md:px-5 md:py-3"
            >
              <Sticks n={loose} />
            </Pressable>
          </Pulse>
        ) : (
          <span
            data-testid="pile"
            data-count={loose}
            className="min-h-16 rounded-tile border-chunky border-line bg-surface px-3 py-2 md:px-5 md:py-3"
          >
            <Sticks n={loose} />
          </span>
        )}
      </div>
      <div className="flex flex-wrap content-center justify-center gap-gutter-sm pb-2 md:gap-gutter short:max-w-[40%] short:pb-0">
        {ia.options.map((o) => (
          <OptionTile
            key={o.id}
            item={o.item}
            state={stateOf(o.id)}
            shake={wrong.get(o.id) ?? 0}
            disabled={!acted || phase !== 'task'}
            onClick={() => pick(o.id)}
            className={cn(!acted && 'opacity-40')}
          />
        ))}
      </div>
    </>
  );
}

/** Pavieniai pagaliukai eile (iki 19), tarpas kas 5 — lengviau suskaičiuoti. */
function Sticks({ n }: { n: number }) {
  return (
    <span className="flex min-h-12 flex-wrap items-end justify-center gap-x-1 gap-y-2 md:gap-x-1.5">
      {Array.from({ length: n }, (_, i) => (
        <Stick key={i} className={cn(STICK, i % 5 === 4 && i < n - 1 && 'mr-1.5 md:mr-3')} />
      ))}
    </span>
  );
}
