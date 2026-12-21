import { isSpriteMissing, markSpriteMissing, spriteSrc } from '@/components/Sprite';
import type { SpriteId } from '@/content/sprites';
import { dayNameSpeech } from '@/engine/generators/weekdays';
import type { Item, Task } from '@/engine/types';

import { audio } from './audio';

/** Visi užduoties garsai ir sprite'ai — kad užduotis atsirastų iškart (< 1 s, kids-ux.md). */
export function taskAssets(task: Task): { audioKeys: string[]; sprites: SpriteId[] } {
  const audioKeys = [task.prompt.audioKey];
  if (task.explain) {
    audioKeys.push(task.explain.audioKey);
  }
  if (task.again) {
    audioKeys.push(task.again.audioKey);
  }
  const items: (Item | undefined)[] = [];
  const v = task.visual;
  switch (v.kind) {
    case 'group':
      items.push(v.item);
      break;
    case 'equation':
      items.push(v.item);
      break;
    case 'compare':
      items.push(v.left.item, v.right.item);
      break;
    case 'sequence':
      items.push(...v.items.map((i) => i ?? undefined));
      break;
    case 'scatter':
      items.push(...v.items.map((i) => i.item));
      break;
    case 'numberLine':
    case 'word':
    case 'none':
      break;
  }
  const ia = task.interaction;
  if (ia.kind === 'choice' || ia.kind === 'dragToSlot') {
    items.push(...ia.options.map((o) => o.item));
  }
  if (ia.kind === 'memory') {
    audioKeys.push(ia.ask.audioKey);
    items.push(...ia.before, ...ia.after.map((o) => o?.item), ...ia.options.map((o) => o.item));
  }
  if (ia.kind === 'choice' && ia.layout === 'week') {
    // paspaudus vagonėlį balsas pasako dieną
    for (const o of ia.options) {
      if (o.item.kind === 'day') {
        audioKeys.push(dayNameSpeech(o.item.day).audioKey);
      }
    }
  }
  if (ia.kind === 'sortToBins') {
    for (const b of ia.bins) {
      audioKeys.push(b.label.audioKey);
      items.push(b.item);
    }
  }
  const sprites = new Set<SpriteId>();
  for (const it of items) {
    if (it?.kind === 'sprite') {
      sprites.add(it.sprite);
    }
  }

  return { audioKeys, sprites: [...sprites] };
}

const imageCache = new Map<SpriteId, Promise<void>>();

function preloadImage(id: SpriteId): Promise<void> {
  if (isSpriteMissing(id)) {
    return Promise.resolve();
  }
  let p = imageCache.get(id);
  if (!p) {
    p = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => {
        markSpriteMissing(id); // Sprite iškart rodys placeholder, be antro 404
        resolve();
      };
      img.src = spriteSrc(id);
    });
    imageCache.set(id, p);
  }

  return p;
}

/** Niekada nemeta klaidos ir neužtrunka ilgiau nei `timeoutMs` — UI nelaukia amžinai. */
export function preloadTask(task: Task, timeoutMs = 800): Promise<void> {
  const { audioKeys, sprites } = taskAssets(task);
  const all = Promise.all([audio.preload(audioKeys), ...sprites.map(preloadImage)]).then(
    () => undefined,
  );

  return Promise.race([all, new Promise<void>((r) => setTimeout(r, timeoutMs))]);
}
