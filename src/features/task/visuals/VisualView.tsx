import type { ReactNode } from 'react';

import type { Task } from '@/engine/types';

import { Equation } from './Equation';
import { ItemGroup } from './ItemGroup';
import { NumberLine } from './NumberLine';
import { Sequence } from './Sequence';

/**
 * Neinteraktyvūs vaizdai. `slot` — □ vieta (dragToSlot ją padaro „numetimo“ tikslu).
 * `compare` ir `scatter` čia nėra: ten patys objektai yra mygtukai → interactions/*.
 */
export function VisualView({
  task,
  slot,
  celebrate = false,
}: {
  task: Task;
  slot?: ReactNode;
  /** teisingai atsakyta — prasminga animacija (skaičiavimas, sudėtis) */
  celebrate?: boolean;
}) {
  const v = task.visual;
  switch (v.kind) {
    case 'group':
      return (
        <ItemGroup
          item={v.item}
          count={v.count}
          layout={v.layout}
          layoutKey={task.id}
          countUp={celebrate}
        />
      );
    case 'equation':
      return <Equation v={v} slot={slot} celebrate={celebrate} />;
    case 'sequence':
      return <Sequence v={v} slot={slot} />;
    case 'numberLine':
      return <NumberLine v={v} slot={slot} />;
    case 'compare':
    case 'scatter':
    case 'none':
      return null;
  }
}
