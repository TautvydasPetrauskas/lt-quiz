import { expect, test } from '@playwright/test';

import { ready } from './layout';

/**
 * Ekrano nuotraukų palyginimas @visual: pakeitimas viename ekrane neturi netyčia sugadinti kito.
 * Tik deterministiniai ekranai (sesija — atsitiktinė, todėl per /dev/task su seed).
 * Etalonai: `pnpm test:e2e:update`.
 */
const SCREENS: [string, string][] = [
  ['pradzia', '/'],
  ['temos', '/temos'],
  ['lenta', '/piesti/lenta'],
  ['spalvinimas', '/piesti/house'],
  ['uzduotis-sudetis', '/dev/task?embed=1&g=addition&l=1&s=1'],
  ['uzduotis-rusiavimas', '/dev/task?embed=1&g=sort-by-shape&l=5&s=1'],
  ['uzduotis-skaiciavimas', '/dev/task?embed=1&g=count-objects&l=5&s=2'],
];

for (const [name, url] of SCREENS) {
  test(`@visual ${name}`, async ({ page }) => {
    await ready(page, url);
    await page.waitForTimeout(300);
    await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true });
  });
}
