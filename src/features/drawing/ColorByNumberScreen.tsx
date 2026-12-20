'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

import { AudioButton } from '@/components/AudioButton';
import { HomeButton } from '@/components/HomeButton';
import { Confetti, Pulse, Shake } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { getPicture } from '@/content/coloring';
import { type PaintId, paintHex } from '@/content/drawing';
import {
  CBN_UI,
  type CbnTask,
  checkPaint,
  createCbn,
  isCbnDone,
  legendSay,
} from '@/engine/color-by-number';
import { speak } from '@/engine/speech';
import type { Level } from '@/engine/types';
import { actions, useAppState } from '@/features/progress/store';
import { SoundToggle } from '@/features/session/SoundToggle';
import { audio } from '@/lib/audio';
import { cn } from '@/lib/cn';

import { ColoringSvg } from './ColoringSvg';
import { paintCursor } from './cursors';
import type { Fills } from './storage';

const HELP_AFTER = 3;
const SAY = {
  intro: speak(CBN_UI.intro),
  introMath: speak(CBN_UI.introMath),
  wrong: speak(CBN_UI.wrong),
  done: speak(CBN_UI.done),
};
const newSeed = () => Math.floor(Math.random() * 1e9);

/**
 * „Spalvink pagal skaičių“ — spalvinimo knygelės paveikslėlis su skaičiais plotuose ir legenda apačioje.
 * Lygis — iš „Skaičių pažinimo“; L4+ dideliuose plotuose — „1+2“ / „4−1“. Ar spalva tinka — `checkPaint`.
 * Išsaugoti nereikia: kaskart naujas paveikslėlis ir naujos skaičių–spalvų poros.
 */
export function ColorByNumberScreen() {
  const { progress, loaded } = useAppState();
  const level = (progress.skills['number-recognition']?.level ?? 1) as Level;
  // `avoid` — ką tik nuspalvintas paveikslėlis („Dar!“ duoda kitą)
  const [run, setRun] = useState<{ seed: number; avoid?: string } | null>(null);

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- atsitiktinis seed tik kliente (SSR — vienodas HTML)
    setRun({ seed: newSeed() });
  }, []);

  const task = useMemo(
    () => (run === null ? null : createCbn(run.seed, level, run.avoid)),
    [run, level],
  );
  if (!loaded || !task) {
    return <main className="h-full" />;
  }
  return (
    <ColorByNumber
      key={run!.seed}
      task={task}
      onAgain={() => setRun({ seed: newSeed(), avoid: task.pictureId })}
    />
  );
}

/** Kur rašyti užrašą: centras ir šrifto dydis (viewBox vienetais). */
type LabelPos = { x: number; y: number; size: number };

/** Tinklelio žingsnis (viewBox 200 → 100×100 langelių). */
const CELL = 2;
const N = 200 / CELL;
/** mažiau nei 7 vaikas telefone nebeįžiūri */
const SIZES = [26, 22, 18, 15, 12, 10, 8, 7];

/**
 * Užrašų vietos: kiekvienam plotui — vieta, kur **visas** užrašas („3“ ar „4−1“) telpa plote, neužlipa ant
 * viršutinių plotų, detalių (akys, linijos) ir jau padėtų užrašų. Didžiausias tilpęs šriftas, arčiau centro.
 * Pirmiau mažiausi plotai (jiems mažiau vietos), paskui dideli.
 */
function findLabelSpots(
  svg: SVGSVGElement,
  labels: Record<string, { text: string }>,
): Record<string, LabelPos> {
  const out: Record<string, LabelPos> = {};
  const shapes = [...svg.querySelectorAll<SVGGeometryElement>('[data-region]')];
  const details = [...svg.querySelectorAll<SVGGeometryElement>('[data-detail]')];
  const taken = new Uint8Array(N * N);
  const order = Object.keys(labels)
    .map((id) => ({ id, el: shapes.find((s) => s.dataset.region === id) }))
    .filter((x): x is { id: string; el: SVGGeometryElement } => !!x.el)
    .map((x) => ({ ...x, box: x.el.getBBox() }))
    .toSorted((a, b) => a.box.width * a.box.height - b.box.width * b.box.height);

  for (const { id, el, box } of order) {
    const above = shapes.slice(shapes.indexOf(el) + 1);
    const pt = new DOMPoint();
    // laisvi langeliai šio ploto ribose + suminė lentelė greitam „ar visas stačiakampis laisvas“
    const x0 = Math.max(0, Math.floor(box.x / CELL));
    const y0 = Math.max(0, Math.floor(box.y / CELL));
    const x1 = Math.min(N, Math.ceil((box.x + box.width) / CELL));
    const y1 = Math.min(N, Math.ceil((box.y + box.height) / CELL));
    const w = x1 - x0;
    const h = y1 - y0;
    const sum = new Int32Array((w + 1) * (h + 1));
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) {
        pt.x = (x0 + i + 0.5) * CELL;
        pt.y = (y0 + j + 0.5) * CELL;
        const free =
          !taken[(y0 + j) * N + x0 + i] &&
          el.isPointInFill(pt) &&
          !el.isPointInStroke(pt) &&
          !above.some((a) => a.isPointInFill(pt)) &&
          !details.some(
            (d) => d.isPointInStroke(pt) || (d.dataset.detail === 'fill' && d.isPointInFill(pt)),
          );
        sum[(j + 1) * (w + 1) + i + 1] =
          (free ? 1 : 0) +
          sum[j * (w + 1) + i + 1]! +
          sum[(j + 1) * (w + 1) + i]! -
          sum[j * (w + 1) + i]!;
      }
    }
    const allFree = (i0: number, j0: number, i1: number, j1: number) =>
      i0 >= 0 &&
      j0 >= 0 &&
      i1 <= w &&
      j1 <= h &&
      sum[j1 * (w + 1) + i1]! -
        sum[j0 * (w + 1) + i1]! -
        sum[j1 * (w + 1) + i0]! +
        sum[j0 * (w + 1) + i0]! ===
        (i1 - i0) * (j1 - j0);

    const len = labels[id]!.text.length;
    const cx = w / 2;
    const cy = h / 2;
    type Spot = { i: number; j: number; hw: number; hh: number; size: number };
    let best = null as Spot | null;
    for (const size of SIZES) {
      // teksto stačiakampis (pusės, langeliais) + mažas tarpas
      const pad = size >= 10 ? 1 : 0;
      const hw = Math.ceil((len * 0.62 * size) / 2 / CELL) + pad;
      const hh = Math.ceil((0.78 * size) / 2 / CELL) + pad;
      let bestD = Infinity;
      for (let j = hh; j <= h - hh; j++) {
        for (let i = hw; i <= w - hw; i++) {
          const d = (i - cx) ** 2 + (j - cy) ** 2;
          if (d < bestD && allFree(i - hw, j - hh, i + hw, j + hh)) {
            bestD = d;
            best = { i, j, hw, hh, size };
          }
        }
      }
      if (best) {
        break;
      }
    }
    if (!best) {
      // niekur netelpa (labai mažas plotas) — mažas skaitmuo ploto viduje, arčiausiai centro
      let d0 = Infinity;
      for (let j = 0; j < h; j++) {
        for (let i = 0; i < w; i++) {
          pt.x = (x0 + i + 0.5) * CELL;
          pt.y = (y0 + j + 0.5) * CELL;
          const d = (i - cx) ** 2 + (j - cy) ** 2;
          if (d < d0 && el.isPointInFill(pt) && !above.some((a) => a.isPointInFill(pt))) {
            d0 = d;
            best = { i, j, hw: 0, hh: 0, size: 7 };
          }
        }
      }
    }
    if (!best) {
      continue;
    }
    out[id] = { x: (x0 + best.i) * CELL, y: (y0 + best.j) * CELL, size: best.size };
    for (let j = best.j - best.hh; j < best.j + best.hh; j++) {
      for (let i = best.i - best.hw; i < best.i + best.hw; i++) {
        taken[(y0 + j) * N + x0 + i] = 1;
      }
    }
  }
  return out;
}

function ColorByNumber({ task, onAgain }: { task: CbnTask; onAgain: () => void }) {
  const router = useRouter();
  const picture = getPicture(task.pictureId)!;
  const [tool, setTool] = useState<PaintId>(task.legend[0]!.color);
  const [fills, setFills] = useState<Fills>({});
  const fillsRef = useRef(fills);
  const [mistakes, setMistakes] = useState(0);
  const [shake, setShake] = useState(0);
  const [spots, setSpots] = useState<Record<string, LabelPos>>({});
  const svgRef = useRef<SVGSVGElement>(null);
  const done = isCbnDone(task, fills);
  const math = Object.values(task.labels).some((l) => l.text.length > 1);
  const intro = math ? SAY.introMath : SAY.intro;

  useLayoutEffect(() => {
    if (svgRef.current) {
      // matuojama tik vieną kartą (paveikslėlis nesikeičia); geometrija — tik naršyklėje
      // oxlint-disable-next-line react/set-state-in-effect -- skaičių vietos randamos iš SVG geometrijos
      setSpots(findLabelSpots(svgRef.current, task.labels));
    }
  }, [task]);

  useEffect(() => {
    if (audio.unlocked) {
      void audio.say(intro);
    }
  }, [intro]);

  // pagalba: po 3 klaidų legendoje pulsuoja spalva, kurios trūksta pirmam nenuspalvintam plotui
  const missing = Object.entries(task.labels).find(
    ([id]) => checkPaint(task, id, fills[id] as PaintId) !== 'correct',
  );
  const helpColor =
    mistakes >= HELP_AFTER && missing
      ? task.legend.find((l) => l.n === missing[1].n)?.color
      : undefined;

  const paint = (regionId: string) => {
    if (done) {
      return;
    }
    audio.unlock();
    const result = checkPaint(task, regionId, tool);
    if (result === 'wrong') {
      audio.sfx('wrong');
      setShake((n) => n + 1);
      setMistakes((n) => n + 1);
      void audio.say(SAY.wrong);
      return;
    }
    const cur = fillsRef.current;
    if (cur[regionId] === tool) {
      return;
    }
    const next: Fills = { ...cur, [regionId]: tool };
    fillsRef.current = next;
    setFills(next);
    if (result === 'correct') {
      setMistakes(0);
      if (isCbnDone(task, next)) {
        audio.sfx('fanfare');
        void audio.say(SAY.done);
        return;
      }
      audio.sfx('correct');
    }
  };

  return (
    <main className="flex h-full flex-col gap-3 p-2 min-[400px]:p-3 md:p-5">
      <header className="flex items-center justify-between gap-2">
        <HomeButton />
        <AudioButton speech={intro} beforeSay={() => actions.ensureSoundOn()} />
        <SoundToggle />
      </header>

      <div className="flex min-h-0 flex-1 flex-col items-center gap-4 landscape:flex-row landscape:justify-center">
        <Shake
          tick={shake}
          className="aspect-square max-h-full min-h-0 w-full max-w-full flex-1 overflow-hidden rounded-card border-chunky border-line bg-surface landscape:h-full landscape:w-auto landscape:flex-none"
        >
          <ColoringSvg
            picture={picture}
            fills={fills}
            onRegion={paint}
            svgRef={svgRef}
            className="size-full"
            cursor={paintCursor(tool)}
          >
            {Object.entries(task.labels).map(([id, l]) => {
              const at = spots[id];
              if (!at || fills[id]) {
                return null;
              }
              return (
                <text
                  key={id}
                  data-label={id}
                  data-n={l.n}
                  x={at.x}
                  y={at.y}
                  fontSize={at.size}
                  fontWeight={900}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="var(--color-line)"
                  stroke="var(--color-surface)"
                  strokeWidth={2.5}
                  paintOrder="stroke"
                >
                  {l.text}
                </text>
              );
            })}
          </ColoringSvg>
        </Shake>

        {done ? (
          <div className="flex flex-col items-center gap-3" data-testid="cbn-done">
            <Confetti />
            <Pressable
              size="hero"
              tone="primary"
              aria-label="Dar vienas paveikslėlis"
              onClick={onAgain}
            >
              🔁 Dar!
            </Pressable>
            <Pressable size="icon" aria-label="Į temas" onClick={() => router.push('/temos')}>
              🏠
            </Pressable>
          </div>
        ) : (
          <nav
            aria-label="Spalvos"
            className="flex flex-wrap justify-center gap-2 md:gap-gutter-sm landscape:max-w-60 landscape:flex-col"
          >
            {task.legend.map((l) => (
              <Pulse key={l.color} active={helpColor === l.color}>
                <Pressable
                  size="free"
                  tone={tool === l.color ? 'hint' : 'surface'}
                  aria-pressed={tool === l.color}
                  aria-label={`${l.n}`}
                  data-testid="cbn-color"
                  data-color={l.color}
                  data-n={l.n}
                  className={cn(
                    'min-h-16 min-w-24 gap-2 rounded-full px-3 text-3xl font-black md:min-h-20 md:text-4xl',
                    tool === l.color && '-translate-y-1 shadow-lift',
                  )}
                  onClick={() => {
                    audio.unlock();
                    setTool(l.color);
                    void audio.say(legendSay(l.color, l.n));
                  }}
                >
                  <span
                    aria-hidden
                    className="size-10 rounded-full border-chunky border-line md:size-12"
                    style={{ background: paintHex(l.color) }}
                  />
                  {l.n}
                </Pressable>
              </Pulse>
            ))}
          </nav>
        )}
      </div>
    </main>
  );
}
