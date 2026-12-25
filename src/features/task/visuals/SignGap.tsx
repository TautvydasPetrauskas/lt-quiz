import type { ReactNode } from 'react';

import { Pop } from '@/components/motion';
import type { Visual } from '@/engine/types';
import { cn } from '@/lib/cn';

type V = Extract<Visual, { kind: 'signGap' }>;

/**
 * „47 □ 74“ (1 kl. „Daugiau, mažiau ar lygu?“). Pagalba (po klaidų): paryškinami skaitmenys, kuriuos lyginti —
 * dešimtys, o jei jos vienodos — vienetai; kai kairėje suma, po ja parodomas rezultatas („= 35“).
 */
export function SignGap({ v, slot, help = false }: { v: V; slot?: ReactNode; help?: boolean }) {
  const sameTens = Math.floor(v.left / 10) === Math.floor(v.right / 10);
  const focus = v.left === v.right ? null : sameTens ? 'ones' : 'tens';

  return (
    <div
      className="flex items-center gap-3 rounded-card border-chunky border-line bg-surface px-4 py-3 text-6xl font-black text-ink tabular-nums max-[380px]:gap-2 max-[380px]:px-2 max-[380px]:text-5xl md:gap-6 md:px-8 md:py-5 md:text-8xl short:py-1 short:text-5xl"
      data-testid="sign-gap"
    >
      {v.sum ? (
        <span className="flex flex-col items-center leading-none">
          <span className="whitespace-nowrap">
            {v.sum[0]} + {v.sum[1]}
          </span>
          {help && (
            <Pop active>
              <span
                className="mt-1 rounded-xl bg-hint px-2 text-3xl md:text-5xl"
                data-testid="sign-help"
              >
                = {v.left}
              </span>
            </Pop>
          )}
        </span>
      ) : (
        <Digits n={v.left} focus={help && !v.sum ? focus : null} />
      )}
      {slot}
      <Digits n={v.right} focus={help && !v.sum ? focus : null} />
    </div>
  );
}

function Digits({ n, focus }: { n: number; focus: 'tens' | 'ones' | null }) {
  const s = String(n);
  // vienženklis: dešimčių nėra — paryškinti nėra ko, kai lyginamos dešimtys (jo dešimtys = 0)
  const at = focus === 'tens' ? (s.length === 2 ? 0 : -1) : focus === 'ones' ? s.length - 1 : -1;
  return (
    <span className="leading-none">
      {s.split('').map((d, i) => (
        <span
          key={i}
          className={cn(i === at && 'rounded-lg bg-hint')}
          data-testid={i === at ? 'sign-help' : undefined}
        >
          {d}
        </span>
      ))}
    </span>
  );
}
