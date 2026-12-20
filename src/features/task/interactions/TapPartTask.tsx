'use client';

import { type SVGProps, useState } from 'react';

import { Shake } from '@/components/motion';
import { BODY_HOTSPOTS, BODY_IMAGE, BODY_REGIONS, type BodyPart } from '@/content/body';
import type { SvgShape } from '@/content/coloring-kit';

import type { TaskViewProps } from '../types';
import { useWrongIds } from './useWrongIds';

function Shape({ s, ...rest }: { s: SvgShape } & SVGProps<SVGElement>) {
  const p = rest as Record<string, unknown>;
  switch (s.tag) {
    case 'path':
      return <path d={s.d} {...p} />;
    case 'circle':
      return <circle cx={s.cx} cy={s.cy} r={s.r} {...p} />;
    case 'ellipse':
      return <ellipse cx={s.cx} cy={s.cy} rx={s.rx} ry={s.ry} {...p} />;
    case 'rect':
      return <rect x={s.x} y={s.y} width={s.width} height={s.height} rx={s.rx} {...p} />;
    case 'polygon':
      return <polygon points={s.points} {...p} />;
  }
}

/**
 * „Kūno dalys“: didelė vaiko figūra, spausk dalį. Mažoms dalims (nosis, alkūnė) — nematomas didesnis pataikymo
 * ratas. Ne ta dalis — figūra sudreba; po 3 klaidų tinkamos dalys apvedamos geltonai. Tikrina `checkAnswer`.
 */
export function TapPartTask({ task, phase, hint, onAnswer }: TaskViewProps) {
  const [wrong, addWrong] = useWrongIds();
  const part = task.solution.kind === 'tapPart' ? (task.solution.part as BodyPart) : null;
  const shakes = [...wrong.values()].reduce((a, b) => a + b, 0);

  const tap = (region: string) => {
    if (phase !== 'task') {
      return;
    }
    if (!onAnswer({ kind: 'tapPart', region })) {
      addWrong(region);
    }
  };
  const target = (id: string) => BODY_REGIONS.find((r) => r.id === id)?.parts.includes(part!);
  // iliustracija (founderis 2026-12-20: „reikės geresnių images“); neužsikrovė — piešta figūra
  const [imageOk, setImageOk] = useState(true);
  const press = (id: string) => (e: React.PointerEvent) => {
    e.preventDefault();
    tap(id);
  };

  if (imageOk) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center">
        <Shake tick={shakes} className="flex h-full max-h-full items-center justify-center">
          <svg
            viewBox={BODY_IMAGE.viewBox}
            className="h-[min(62vh,34rem)] w-auto max-w-full touch-manipulation select-none short:h-[58vh]"
            role="img"
            aria-label="Vaikas"
            data-testid="body-figure"
          >
            <image
              href={BODY_IMAGE.src}
              x={0}
              y={0}
              width={512}
              height={512}
              onError={() => setImageOk(false)}
            />
            {BODY_HOTSPOTS.map((h) => {
              const on = (hint || phase === 'correct') && target(h.id);
              return (
                <Shape
                  key={h.id}
                  s={h}
                  data-region={h.id}
                  fill="transparent"
                  stroke={on ? 'var(--color-hint-deep)' : 'none'}
                  strokeWidth={on ? 4 : 0}
                  strokeDasharray={on ? '6 4' : undefined}
                  className="cursor-pointer"
                  onPointerDown={press(h.id)}
                />
              );
            })}
          </svg>
        </Shake>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 items-center justify-center">
      <Shake tick={shakes} className="flex h-full max-h-full items-center justify-center">
        <svg
          viewBox="0 0 200 290"
          className="h-[min(62vh,34rem)] w-auto max-w-full touch-manipulation select-none short:h-[58vh]"
          role="img"
          aria-label="Vaikas"
          data-testid="body-figure"
        >
          {BODY_REGIONS.map((r) => {
            const on = (hint || phase === 'correct') && target(r.id);
            return (
              <Shape
                key={r.id}
                s={r}
                data-region={r.id}
                fill={r.fill}
                stroke={on ? 'var(--color-hint-deep)' : 'var(--color-line)'}
                strokeWidth={on ? 6 : 3}
                strokeLinejoin="round"
                className="cursor-pointer"
                onPointerDown={(e) => {
                  e.preventDefault();
                  tap(r.id);
                }}
              />
            );
          })}
          {/* mažų dalių pataikymo ratai — nematomi, viršuje */}
          {BODY_REGIONS.filter((r) => r.hit).map((r) => (
            <circle
              key={`hit-${r.id}`}
              cx={r.hit!.cx}
              cy={r.hit!.cy}
              r={r.hit!.r}
              fill="transparent"
              data-hit={r.id}
              className="cursor-pointer"
              onPointerDown={(e) => {
                e.preventDefault();
                tap(r.id);
              }}
            />
          ))}
        </svg>
      </Shake>
    </div>
  );
}
