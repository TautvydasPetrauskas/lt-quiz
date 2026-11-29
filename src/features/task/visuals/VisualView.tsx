import type { ReactNode } from 'react';

import { ItemView } from '@/components/ItemView';
import type { Task } from '@/engine/types';

import { ScatterField } from '../interactions/ScatterField';
import { itemSize } from '../layout';
import { Equation } from './Equation';
import { ItemGroup } from './ItemGroup';
import { NumberLine } from './NumberLine';
import { Sequence } from './Sequence';

/**
 * Neinteraktyvūs vaizdai. `slot` — □ vieta (dragToSlot ją padaro „numetimo“ tikslu).
 * `compare` čia nėra: ten grupės yra mygtukai → interactions/*.
 * `scatter` čia — tik kaip **nespaudžiamas** vaizdas (pvz. „Kiek obuolių?“ tarp kriaušių, atsakymas — variantai);
 * multiSelect / sortToBins savo spaudžiamą `scatter` piešia patys.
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
          // skaičiukai (1, 2, 3…) — tik skaičiavimui; šešėlis / „Rask tokį patį“ — vienas paveikslėlis, ne kiekis
          // (founderis 2026-11-29: „kam tas skaičiukas?“)
          countUp={celebrate && task.skillId === 'counting'}
        />
      );
    case 'equation':
      return <Equation v={v} slot={slot} celebrate={celebrate} />;
    case 'sequence':
      return <Sequence v={v} slot={slot} />;
    case 'numberLine':
      return <NumberLine v={v} slot={slot} />;
    case 'scatter': {
      const size = itemSize(v.items.length);
      return (
        <ScatterField
          items={v.items}
          layoutKey={task.id}
          render={({ item }) => <ItemView item={item} className={size} />}
        />
      );
    }
    case 'compare':
    case 'none':
      return null;
  }
}
