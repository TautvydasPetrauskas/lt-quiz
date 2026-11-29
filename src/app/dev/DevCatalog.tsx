'use client';

import { useState } from 'react';

import { ItemView } from '@/components/ItemView';
import { SKILLS } from '@/content/catalog';
import { COLOR_IDS, SHAPE_IDS, SPRITE_IDS } from '@/content/sprites';
import { GENERATORS } from '@/engine/generators';
import { PRAISE, speak, TRY_AGAIN } from '@/engine/speech';
import { audio, type SfxName } from '@/lib/audio';

const SFX: SfxName[] = ['tap', 'correct', 'wrong', 'fanfare'];
/** Pažymėti 🆕 sąraše — nauji tipai (2026-11-29). */
const NEW_IDS = new Set([
  'tap-n-objects',
  'make-count',
  'ordinal-position',
  'connect-dots',
  'size-order',
  'shadow-match',
  'word-problems',
  'tap-result',
  'number-maze',
]);

export function DevCatalog() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <main className="flex flex-col gap-8 p-8">
      <h1 className="text-3xl font-black">Katalogas (dev)</h1>

      <section className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          className="rounded-tile border-chunky border-line bg-primary px-6 py-3 font-bold shadow-press"
          onClick={() => {
            audio.unlock();
            setUnlocked(true);
          }}
        >
          {unlocked ? '🔊 Garsas atrakintas' : '🔇 Atrakinti garsą'}
        </button>
        {SFX.map((n) => (
          <button
            key={n}
            type="button"
            className="rounded-tile border-chunky border-line bg-surface px-4 py-3 shadow-press-sm"
            onClick={() => audio.sfx(n)}
          >
            sfx: {n}
          </button>
        ))}
        {[PRAISE[0], TRY_AGAIN[0]].map((t) => (
          <button
            key={t}
            type="button"
            className="rounded-tile border-chunky border-line bg-surface px-4 py-3 shadow-press-sm"
            onClick={() => void audio.say(speak(t))}
          >
            balsas: {t}
          </button>
        ))}
      </section>

      {/* Visos užduotys — paspaudus atsidaro tas tipas tuo lygiu (founderiui: „naujų nematau“) */}
      <section>
        <h2 className="mb-3 text-xl font-bold">Užduotys ({GENERATORS.length})</h2>
        <ul className="flex flex-col gap-2">
          {GENERATORS.map((g) => (
            <li key={g.id} className="flex flex-wrap items-center gap-2">
              <span className="min-w-64 font-bold">
                {NEW_IDS.has(g.id) ? '🆕 ' : ''}
                {g.title}
              </span>
              <span className="min-w-36 text-sm text-ink-soft">
                {SKILLS.find((s) => s.id === g.skillId)?.title}
              </span>
              {g.levels.map((l) => (
                <a
                  key={l}
                  href={`/dev/task?g=${g.id}&l=${l}`}
                  className="rounded-tile border-chunky border-line bg-surface px-3 py-1 font-bold shadow-press-sm"
                >
                  L{l}
                </a>
              ))}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Sprite&apos;ai ({SPRITE_IDS.length})</h2>
        <div className="flex flex-wrap gap-gutter">
          {SPRITE_IDS.map((id) => (
            <figure key={id} className="flex flex-col items-center gap-1">
              <ItemView item={{ kind: 'sprite', sprite: id }} className="size-20" />
              <figcaption className="text-sm text-ink-soft">{id}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Figūros × spalvos</h2>
        <div className="flex flex-col gap-3">
          {SHAPE_IDS.map((shape) => (
            <div key={shape} className="flex flex-wrap gap-gutter">
              {COLOR_IDS.map((color) => (
                <ItemView key={color} item={{ kind: 'shape', shape, color }} className="size-16" />
              ))}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Skaičiai</h2>
        <div className="flex flex-wrap gap-gutter">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 16, 19, 20].map((n) => (
            <div
              key={n}
              className="flex size-target items-center justify-center rounded-tile border-chunky border-line bg-surface shadow-press"
            >
              <ItemView item={{ kind: 'number', value: n }} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
