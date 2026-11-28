import { expect, test } from '@playwright/test';

import { GENERATORS } from '../../src/engine/generators';
import { expectGoodLayout, ready } from './layout';

/**
 * Kiekvienas užduoties tipas, lengviausias ir sunkiausias lygis, su tikra sesijos juosta
 * (`/dev/task?embed=1`) — turi tilpti ekrane be slinkimo visuose įrenginiuose.
 */
for (const g of GENERATORS) {
  test(`užduotis: ${g.id}`, async ({ page }) => {
    for (const level of [g.levels[0]!, g.levels.at(-1)!]) {
      for (const seed of [1, 7]) {
        await ready(page, `/dev/task?embed=1&g=${g.id}&l=${level}&s=${seed}`);
        await expect(page.getByTestId('task-screen')).toBeVisible();
        await test.step(`L${level} s${seed}`, () => expectGoodLayout(page, { fit: true }));
      }
    }
  });
}
