import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge turi žinoti savus tokenus (globals.css @theme), kitaip pvz. `border-chunky`
 * (plotis) ir `border-line` (spalva) laikomi konfliktu ir vienas išmetamas.
 * Pridėjus naują tokeną į @theme — pridėti ir čia.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['number', 'number-sm'],
      radius: ['tile', 'card'],
      shadow: ['press', 'press-sm', 'lift'],
      spacing: ['target', 'target-sm', 'icon-btn', 'icon-btn-sm', 'gutter', 'gutter-sm'],
    },
    classGroups: {
      'border-w': [{ border: ['chunky'] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
