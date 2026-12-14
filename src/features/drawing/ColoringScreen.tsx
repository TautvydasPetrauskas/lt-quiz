'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { Confetti } from '@/components/motion';
import { Pressable } from '@/components/Pressable';
import { COLORING_PICTURES, getPicture } from '@/content/coloring';
import { COLORING_PHRASE } from '@/content/drawing';
import type { Paint } from '@/content/drawing';
import { speak } from '@/engine/speech';
import { audio } from '@/lib/audio';
import { useHydrated } from '@/lib/useHydrated';

import { ColoringSvg } from './ColoringSvg';
import { paintCursor, SPONGE_CURSOR } from './cursors';
import { GalleryButton } from './GalleryButton';
import { Palette } from './Palette';
import { UndoIcon } from './UndoIcon';

type Tool = Paint | 'eraser';
import { downloadPng, type Fills, loadFills, saveFills } from './storage';

const INTRO = speak(COLORING_PHRASE);
const DONE = speak('Valio!');
const EXPORT_PX = 1024;

/** Paspaustas plotas nusidažo pasirinkta spalva; trintukas — vėl baltas. Viskas išsaugoma iškart. */
export function ColoringScreen({ pictureId }: { pictureId: string }) {
  const hydrated = useHydrated();
  // spalva išlieka pereinant prie kito paveikslėlio
  const [tool, setTool] = useState<Tool>('red');

  return hydrated ? (
    <Coloring key={pictureId} pictureId={pictureId} tool={tool} setTool={setTool} />
  ) : (
    <main className="h-full" />
  );
}

function Coloring({
  pictureId,
  tool,
  setTool,
}: {
  pictureId: string;
  tool: Tool;
  setTool: (t: Tool) => void;
}) {
  const router = useRouter();
  const picture = getPicture(pictureId);
  const [fills, setFills] = useState<Fills>(() => loadFills(pictureId));
  // greiti paspaudimai iš eilės (ar keli pirštai) — visada nuo naujausios būsenos
  const fillsRef = useRef(fills);
  const [history, setHistory] = useState<Fills[]>([]);
  const [celebrate, setCelebrate] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (audio.unlocked) {
      void audio.say(INTRO);
    }
  }, []);

  if (!picture) {
    return null;
  }

  const index = COLORING_PICTURES.indexOf(picture);
  const go = (delta: number) => {
    const n = COLORING_PICTURES.length;
    router.replace(`/piesti/${COLORING_PICTURES[(index + delta + n) % n]!.id}`);
  };

  const paint = (regionId: string) => {
    const cur = fillsRef.current;
    const next: Fills = { ...cur };
    if (tool === 'eraser') {
      delete next[regionId];
    } else {
      next[regionId] = tool;
    }
    if (next[regionId] === cur[regionId]) {
      return;
    }
    setHistory((h) => [...h.slice(-50), cur]);
    fillsRef.current = next;
    setFills(next);
    saveFills(picture.id, next);
    // Šventimas — kai nuspalvinti visi plotai (fono nereikia); tik tuo momentu, ne kas paspaudimą
    const done = (f: Fills) => picture.regions.every((r) => r.bg || f[r.id]);
    if (done(next) && !done(cur)) {
      audio.sfx('fanfare');
      void audio.say(DONE);
      setCelebrate((c) => c + 1);
    }
  };

  const undo = () => {
    const prev = history.at(-1);
    if (prev) {
      setHistory((h) => h.slice(0, -1));
      fillsRef.current = prev;
      setFills(prev);
      saveFills(picture.id, prev);
    }
  };

  const save = () => {
    const svg = svgRef.current;
    if (!svg) {
      return;
    }
    // CSS kintamieji atskirame SVG paveikslėlyje nesuveikia — įrašom tikras spalvas
    const css = getComputedStyle(document.documentElement);
    const src = new XMLSerializer()
      .serializeToString(svg)
      .replaceAll('var(--color-line)', css.getPropertyValue('--color-line').trim())
      .replaceAll('var(--color-surface)', css.getPropertyValue('--color-surface').trim());
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = EXPORT_PX;
      c.height = EXPORT_PX;
      c.getContext('2d')?.drawImage(img, 0, 0, EXPORT_PX, EXPORT_PX);
      downloadPng(c, picture.title);
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(src)}`;
  };

  return (
    <main className="flex h-full flex-col gap-3 p-2 min-[400px]:p-3 md:p-5">
      {/* 5 mygtukai po 56 px — 320 px ekrane telpa tik su mažesniais tarpais */}
      <header className="flex flex-wrap items-center justify-between gap-1 min-[400px]:gap-2 md:gap-gutter-sm">
        <GalleryButton />
        <div className="flex gap-1 min-[400px]:gap-2 md:gap-gutter-sm">
          <Pressable size="icon" aria-label="Ankstesnis paveikslėlis" onClick={() => go(-1)}>
            ◀
          </Pressable>
          <Pressable size="icon" aria-label="Kitas paveikslėlis" onClick={() => go(1)}>
            ▶
          </Pressable>
        </div>
        <div className="flex gap-1 min-[400px]:gap-2 md:gap-gutter-sm">
          <Pressable
            size="icon"
            aria-label="Atšaukti"
            className="disabled:opacity-40"
            disabled={!history.length}
            onClick={undo}
          >
            <UndoIcon className="size-8 md:size-9" />
          </Pressable>
          <Pressable size="icon" aria-label="Išsaugoti paveikslėlį" onClick={save}>
            💾
          </Pressable>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col items-center gap-4 landscape:flex-row landscape:justify-center">
        <div className="aspect-square max-h-full min-h-0 w-full max-w-full flex-1 overflow-hidden rounded-card border-chunky border-line bg-surface landscape:h-full landscape:w-auto landscape:flex-none">
          <ColoringSvg
            picture={picture}
            fills={fills}
            onRegion={paint}
            svgRef={svgRef}
            className="size-full"
            cursor={tool === 'eraser' ? SPONGE_CURSOR : paintCursor(tool)}
          />
        </div>
        <Palette tool={tool} onTool={setTool} className="max-w-sm landscape:max-w-60" />
      </div>
      {celebrate > 0 && <Confetti key={celebrate} />}
    </main>
  );
}
