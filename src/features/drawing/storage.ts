import type { PaintId } from '@/content/drawing';
import { store } from '@/lib/storage';

/**
 * Piešiniai ir nuspalvinti paveikslėliai — tik localStorage (privacy.md: niekas neišeina iš įrenginio).
 * Sugadinti / per dideli duomenys → tiesiog pradedama iš naujo, be klaidų vaikui.
 */

export type Stroke = {
  /** null — trintukas, 'rainbow' — vaivorykštės pieštukas */
  color: PaintId | 'rainbow' | null;
  size: number;
  /** [x0, y0, x1, y1, …] CSS px nuo drobės kampo */
  pts: number[];
};
/** Lipdukas (emoji) — centras x, y ir dydis CSS px. */
export type StickerOp = { sticker: string; x: number; y: number; size: number };
/** „Išvalyti“ irgi yra veiksmas — kad būtų galima atšaukti. */
export type BoardOp = Stroke | StickerOp | { clear: true };

const BOARD_KEY = 'uzduoteles:board';
const coloringKey = (id: string) => `uzduoteles:coloring:${id}`;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = store.get(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const loadBoard = (): BoardOp[] => read<BoardOp[]>(BOARD_KEY, []);
export const saveBoard = (ops: BoardOp[]) => store.set(BOARD_KEY, JSON.stringify(ops));

export type Fills = Record<string, PaintId>;
export const loadFills = (id: string): Fills => read<Fills>(coloringKey(id), {});
export const saveFills = (id: string, fills: Fills) =>
  store.set(coloringKey(id), JSON.stringify(fills));

/** Atsisiųsti PNG (tėvams / vaikui „išsaugoti“). Tik vietinis failas, niekur nesiunčiama. */
export function downloadPng(canvas: HTMLCanvasElement, name: string) {
  canvas.toBlob((blob) => {
    if (!blob) {
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
}
