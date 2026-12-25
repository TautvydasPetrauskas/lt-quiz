import type { ReactNode } from 'react';

import { Coin } from '@/components/Coin';
import { ItemView } from '@/components/ItemView';
import { Pop } from '@/components/motion';
import { hundredPath, tenFrameHelp } from '@/engine/help';
import type { Task } from '@/engine/types';
import { cn } from '@/lib/cn';

import { ScatterField } from '../interactions/ScatterField';
import { itemSize } from '../layout';
import { ChartView } from './ChartView';
import { Equation } from './Equation';
import { HundredView } from './HundredView';
import { ItemGroup } from './ItemGroup';
import { NumberLine } from './NumberLine';
import { Sequence } from './Sequence';
import { SignGap } from './SignGap';
import { Stack } from './Stack';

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
  help = false,
  mark,
  markTick = 0,
}: {
  task: Task;
  /** užuomina pagal klaidą — paryškinamas šis žodis (`Task.wrongHints`); `markTick` — pulsuoja po kiekvienos klaidos */
  mark?: string;
  markTick?: number;
  /** po 2 klaidų — tarpinė pagalba (dešimtukas lygybei, `engine/help.ts`) */
  help?: boolean;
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
          // laikrodis — vienas, didelis (skaičiai ant jo turi būti įskaitomi)
          size={
            v.item.kind === 'clock'
              ? 'size-44 md:size-64 short:size-40'
              : v.item.kind === 'digital'
                ? 'text-7xl md:text-9xl short:text-6xl'
                : v.item.kind === 'flag'
                  ? 'h-32 w-52 md:h-48 md:w-80 short:h-20 short:w-32'
                  : v.item.kind === 'letter'
                    ? 'text-9xl md:text-[12rem] short:text-8xl'
                    : v.item.kind === 'number' && v.count === 1
                      ? 'text-8xl md:text-9xl short:text-7xl'
                      : // vienas paveikslėlis (šešėlis, „Rask tokį patį“, „Kokia raide prasideda?“) — didelis,
                        // ne mažas daiktelis tuščio ekrano viduryje (founderis 2026-12-14: „pagražinti“)
                        v.count === 1
                        ? 'size-32 md:size-52 short:size-28'
                        : undefined
          }
          // skaičiukai (1, 2, 3…) — tik skaičiavimui; šešėlis / „Rask tokį patį“ — vienas paveikslėlis, ne kiekis
          // (founderis 2026-11-29: „kam tas skaičiukas?“)
          countUp={celebrate && task.skillId === 'counting'}
        />
      );
    case 'chart':
      return <ChartView columns={v.columns} />;
    case 'hundred':
      return <HundredView rows={v.rows} />;
    case 'signGap':
      return <SignGap v={v} slot={slot} help={help} />;
    case 'equation': {
      const path = help ? hundredPath(task) : undefined;
      const eq = (
        <Equation
          v={v}
          slot={slot}
          celebrate={celebrate}
          help={help ? tenFrameHelp(task) : undefined}
        />
      );
      // iki 100 — šimtalentės kelias po lygybe (+10 — skaičius, +1 — tuščias langelis, gale „?“)
      return path ? (
        <div
          className="flex flex-col items-center gap-3 md:gap-5 short:gap-1"
          data-testid="hundred-path"
        >
          {eq}
          <HundredView rows={[path]} />
        </div>
      ) : (
        eq
      );
    }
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
    case 'coins':
      // piniginė: monetos ant odinės „piniginės“ — vaikas suskaičiuoja pats
      return (
        <div
          className="flex max-w-md flex-wrap items-center justify-center gap-2 rounded-card border-chunky border-line bg-coin-copper/30 p-3 md:max-w-xl md:gap-3 md:p-5"
          data-testid="wallet"
        >
          {v.coins.map((c, i) => (
            <Coin key={i} value={c} className="size-14 md:size-20 short:size-12" />
          ))}
        </div>
      );
    case 'word':
      // skaitymui — didelės raidės, plačiai (vaikas veda pirštu po raidę)
      return (
        <span
          className={cn(
            'rounded-card border-chunky border-line bg-surface px-6 py-3 font-black text-ink md:px-10 md:py-5 short:py-1',
            // sakinys („MEŠKIUKAS ANT KĖDĖS“) — mažiau tarpų, kad ilgas žodis tilptų 320–375 px telefone
            v.text.includes(' ')
              ? 'max-w-full px-4 text-center text-4xl tracking-wide max-[380px]:text-3xl md:text-6xl short:text-3xl'
              : 'text-5xl tracking-widest md:text-7xl short:text-4xl',
          )}
          data-testid="read-word"
        >
          {mark ? <MarkedText text={v.text} mark={mark} tick={markTick} /> : v.text}
        </span>
      );
    case 'story':
      return (
        <div
          className="w-full max-w-2xl rounded-card border-chunky border-line bg-surface px-4 py-3 text-left text-2xl leading-snug font-extrabold text-ink max-[380px]:px-3 max-[380px]:py-2 max-[380px]:text-lg md:px-8 md:py-5 md:text-4xl short:px-3 short:py-2 short:text-xl"
          data-testid="read-story"
        >
          {v.sentences.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
      );
    case 'gapWord':
      // „Trūkstama raidė“: paveikslėlis + žodis su □ (KA□Ė) — □ ta pati numetimo vieta kaip lygtyje
      return (
        <div className="flex flex-col items-center gap-4 md:gap-8 short:flex-row short:gap-6">
          <ItemView
            item={v.picture}
            className="size-40 max-[380px]:size-28 md:size-44 short:size-28"
          />
          <span
            className="flex items-center gap-1 rounded-card border-chunky border-line bg-surface px-4 py-3 text-5xl font-black tracking-widest text-ink max-[380px]:px-2 max-[380px]:text-4xl md:gap-2 md:px-8 md:py-5 md:text-7xl short:py-1 short:text-4xl"
            data-testid="gap-word"
          >
            {v.before ? <span>{v.before}</span> : null}
            {slot}
            {v.after ? <span>{v.after}</span> : null}
          </span>
        </div>
      );
    case 'stack':
      return <Stack items={v.items} compact={task.interaction.kind === 'orderSlots'} />;
    case 'overlay':
      // dvi permatomos kortelės: A + B = ?
      return (
        <div className="flex items-center gap-2 md:gap-4" data-testid="overlay">
          <ItemView item={v.a} className="size-28 max-[380px]:size-24 md:size-44 short:size-24" />
          <span className="text-4xl font-black md:text-6xl short:text-3xl">+</span>
          <ItemView item={v.b} className="size-28 max-[380px]:size-24 md:size-44 short:size-24" />
        </div>
      );
    case 'compare':
    case 'none':
      return null;
  }
}

/** Sakinys su paryškintu žodžiu („KATĖ **ANT** LOVOS“): geltonas fonas + trumpas „pop“ po kiekvienos klaidos. */
function MarkedText({ text, mark, tick }: { text: string; mark: string; tick: number }) {
  const words = text.split(' ');
  const at = words.indexOf(mark);
  if (at < 0) {
    return text;
  }

  return words.map((w, i) => (
    <span key={i}>
      {i > 0 && ' '}
      {i === at ? (
        <Pop key={tick} active className="inline-block">
          <mark className="rounded-xl bg-hint px-1 text-ink" data-testid="read-mark">
            {w}
          </mark>
        </Pop>
      ) : (
        w
      )}
    </span>
  ));
}
