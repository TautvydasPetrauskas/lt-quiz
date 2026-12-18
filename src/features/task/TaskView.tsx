'use client';

import { AudioButton } from '@/components/AudioButton';
import { actions } from '@/features/progress/store';

import { BuildTask } from './interactions/BuildTask';
import { BundleTask } from './interactions/BundleTask';
import { ChoiceTask } from './interactions/ChoiceTask';
import { CompareTask } from './interactions/CompareTask';
import { ConnectDotsTask } from './interactions/ConnectDotsTask';
import { DragToSlotTask } from './interactions/DragToSlotTask';
import { GridPathTask } from './interactions/GridPathTask';
import { HopTask } from './interactions/HopTask';
import { MakeCountTask } from './interactions/MakeCountTask';
import { MarkLineTask } from './interactions/MarkLineTask';
import { MultiSelectTask } from './interactions/MultiSelectTask';
import { OrderSlotsTask } from './interactions/OrderSlotsTask';
import { PairsTask } from './interactions/PairsTask';
import { PayTask } from './interactions/PayTask';
import { PlaceTask } from './interactions/PlaceTask';
import { SelectCountTask } from './interactions/SelectCountTask';
import { SortToBinsTask } from './interactions/SortToBinsTask';
import type { TaskViewProps } from './types';

/**
 * Parenka renderį pagal task.interaction.kind (+ visual.kind, kai vaizdas pats yra mygtukai).
 * Tekstas — papildomai prie balso (vaikas girdi užduotį, kids-ux.md 1); founderio sprendimu — gerai įskaitomas.
 */
export function TaskView(props: TaskViewProps) {
  const { task } = props;
  const ia = task.interaction;
  const v = task.visual;

  return (
    <div className="flex min-h-0 flex-1 flex-col items-stretch gap-6 md:gap-8 short:gap-2">
      {/* 🔊 prie pat teksto: vaikas neskaito — paspaudęs išgirsta užduotį (kids-ux.md 1).
          Užduotims be vaizdo didelis 🔊 yra ekrano centre — antro nerodom. */}
      <div className="flex items-center justify-center gap-3 md:gap-4 short:gap-2">
        {!(ia.kind === 'choice' && v.kind === 'none' && !ia.layout) && (
          <AudioButton speech={task.prompt} beforeSay={() => actions.ensureSoundOn()} />
        )}
        <p className="text-xl font-bold text-ink-soft md:text-3xl short:text-base">
          {task.prompt.text}
        </p>
      </div>
      {/* žemame ekrane (telefonas gulsčiai) — vaizdas kairėje, variantai dešinėje */}
      <div className="flex min-h-0 flex-1 flex-col gap-6 md:gap-8 short:flex-row short:items-center short:gap-4">
        {ia.kind === 'choice' && v.kind === 'compare' ? (
          <CompareTask {...props} v={v} />
        ) : ia.kind === 'choice' ? (
          <ChoiceTask {...props} ia={ia} />
        ) : ia.kind === 'dragToSlot' ? (
          <DragToSlotTask {...props} ia={ia} />
        ) : ia.kind === 'connectDots' ? (
          <ConnectDotsTask {...props} ia={ia} />
        ) : ia.kind === 'orderSlots' ? (
          <OrderSlotsTask {...props} ia={ia} />
        ) : ia.kind === 'makeCount' ? (
          <MakeCountTask {...props} ia={ia} />
        ) : ia.kind === 'gridPath' ? (
          <GridPathTask {...props} ia={ia} />
        ) : ia.kind === 'pay' ? (
          <PayTask {...props} ia={ia} />
        ) : ia.kind === 'pairs' ? (
          <PairsTask {...props} ia={ia} />
        ) : ia.kind === 'place' ? (
          <PlaceTask {...props} ia={ia} />
        ) : ia.kind === 'hop' ? (
          <HopTask {...props} ia={ia} />
        ) : ia.kind === 'bundle' ? (
          <BundleTask {...props} ia={ia} />
        ) : ia.kind === 'build' ? (
          <BuildTask {...props} ia={ia} />
        ) : ia.kind === 'markLine' ? (
          <MarkLineTask {...props} ia={ia} />
        ) : v.kind !== 'scatter' ? (
          <Unsupported />
        ) : ia.kind === 'multiSelect' ? (
          <MultiSelectTask {...props} v={v} />
        ) : ia.kind === 'selectCount' ? (
          <SelectCountTask {...props} v={v} ia={ia} />
        ) : (
          <SortToBinsTask {...props} v={v} ia={ia} />
        )}
      </div>
    </div>
  );
}

/** multiSelect / selectCount / sortToBins be scatter vaizdo — generatoriaus klaida (dev'ui matosi iškart). */
const Unsupported = () => <p className="text-center text-ink-soft">Ši užduotis dar nepalaikoma.</p>;
