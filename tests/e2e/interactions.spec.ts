import { expect, test } from '@playwright/test';

import { getGenerator } from '../../src/engine/generators';
import { expectGoodLayout, ready } from './layout';

/** Sąveika: tai, ką vaikas daro pirštu / pele. */

test('užduotis: neteisingas → sudreba, teisingas → žalias', async ({ page }) => {
  await ready(page, '/dev/task?embed=1&g=find-number&l=1&s=1');
  const options = page.locator('[data-option-state]');
  const n = await options.count();
  expect(n).toBeGreaterThanOrEqual(3);
  // spaudžiam iš eilės, kol vienas tampa teisingas
  for (let i = 0; i < n; i++) {
    await options.nth(i).click();
    if ((await page.locator('[data-option-state="correct"]').count()) > 0) {
      break;
    }
  }
  await expect(page.locator('[data-option-state="correct"]')).toHaveCount(1);
});

test('užduotis: po 3 klaidų — paryškinamas teisingas', async ({ page }) => {
  await ready(page, '/dev/task?embed=1&g=compare-numbers&l=5&s=3');
  const options = page.locator('[data-option-state]');
  // randam vieną klaidingą variantą ir spaudžiam jį: po 2 klaidų pagalbos dar nėra, po 3 — yra
  let wrongOption = null;
  for (let i = 0; i < (await options.count()); i++) {
    await options.nth(i).click();
    if ((await page.locator('[data-option-state="correct"]').count()) > 0) {
      return; // pataikėm iš karto — pagalbos nereikia
    }
    if ((await options.nth(i).getAttribute('data-option-state')) === 'wrong') {
      wrongOption = options.nth(i);
      break;
    }
  }
  await wrongOption!.click();
  await expect(page.locator('[data-option-state="hint"]')).toHaveCount(0);
  await wrongOption!.click();
  await expect(page.locator('[data-option-state="hint"]')).toHaveCount(1);
});

for (const [g, l] of [
  ['addition', 5],
  ['subtraction', 5],
  ['number-bonds', 4],
] as const) {
  test(`${g}: po 2 klaidų — dešimtukas (atsakymas dar neparyškintas), telpa ekrane`, async ({
    page,
  }) => {
    // seed su perėjimu per dešimtį (du dešimtukai) — didžiausias vaizdas
    let seed = 1;
    for (; seed < 200; seed++) {
      const v = getGenerator(g).generate(seed, l).visual;
      if (v.kind === 'equation' && !v.item && (v.op === '+' ? v.result : v.left) > 10) {
        break;
      }
      if (g === 'number-bonds' && v.kind === 'equation' && !v.item) {
        break;
      }
    }
    await ready(page, `/dev/task?embed=1&g=${g}&l=${l}&s=${seed}`);
    const options = page.locator('[data-option-state]');
    const task = getGenerator(g).generate(seed, l);
    const sol = task.solution;
    const ia = task.interaction;
    const wrongIndex =
      ia.kind === 'dragToSlot' && sol.kind === 'dragToSlot'
        ? ia.options.findIndex((o) => o.id !== sol.optionId)
        : -1;
    const wrong = options.nth(wrongIndex);
    const help = page.getByTestId('ten-frame-help');
    await wrong.click();
    await expect(help).toHaveCount(0);
    await wrong.click();
    await expect(help).toBeVisible();
    await expect(page.locator('[data-option-state="hint"]')).toHaveCount(0);
    await expectGoodLayout(page, { fit: true });
    await wrong.click();
    await expect(page.locator('[data-option-state="hint"]')).toHaveCount(1);
  });
}

test('sesija: kortelė → užduotis su garsiakalbiu, 🏠 grąžina', async ({ page }) => {
  await ready(page, '/temos');
  await page
    .getByTestId('cards')
    .getByRole('button', { name: /Skaičiai/ })
    .click();
  await expect(page).toHaveURL(/\/sesija\/skaiciai/);
  await expect(page.getByRole('button', { name: 'Paklausyk užduoties' }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Į pradžią' }).click();
  await expect(page).toHaveURL(/\/temos/);
});

test('tėvų vartai: trumpas paspaudimas nieko, laikymas 3 s → tėvų zona', async ({ page }) => {
  await ready(page, '/');
  const gate = page.getByRole('button', { name: /Tėvams/ });
  await gate.click();
  await expect(page).toHaveURL(/\/$/);
  const box = (await gate.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(3300);
  await page.mouse.up();
  await expect(page).toHaveURL(/\/tevams/);
});

test('lenta: piešiu → atšaukti → tuščia; spalvų langas atsidaro ir užsidaro', async ({ page }) => {
  await ready(page, '/piesti/lenta');
  const undo = page.getByRole('button', { name: 'Atšaukti' });
  await expect(undo).toBeDisabled();
  const box = (await page.locator('canvas').boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 40);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) {
    await page.mouse.move(box.x + 40 + i * 15, box.y + 40 + i * 8);
  }
  await page.mouse.up();
  await expect(undo).toBeEnabled();
  // kažkas nupiešta: drobėje yra nepermatomų taškų
  const painted = await page.locator('canvas').evaluate((c: HTMLCanvasElement) => {
    const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 4) {
      n += d[i]! > 0 ? 1 : 0;
    }
    return n;
  });
  expect(painted).toBeGreaterThan(100);
  await undo.click();
  await expect(undo).toBeDisabled();

  // spalvos: telefone — „Spalvos“ juostoje; didesniame — „Daugiau spalvų“ paletėje
  const open = page
    .getByRole('button', { name: /^(Spalvos|Daugiau spalvų)$/ })
    .filter({ visible: true })
    .first();
  await open.click();
  await expect(page.getByRole('button', { name: '#9BE08A' })).toBeVisible();
  await page.getByRole('button', { name: '#9BE08A' }).click();
  await expect(page.getByRole('button', { name: '#9BE08A' })).toHaveCount(0);
});

test('lenta: lipdukas padedamas ir atšaukiamas', async ({ page }) => {
  await ready(page, '/piesti/lenta');
  await page.getByRole('button', { name: 'Lipdukai' }).filter({ visible: true }).first().click();
  await page.getByRole('button', { name: '😎' }).click();
  const box = (await page.locator('canvas').boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(page.getByRole('button', { name: 'Atšaukti' })).toBeEnabled();
});

test('spalvinimas: paspaudus plotą nusidažo, atšaukti grąžina; ← ▦ veda į visus', async ({
  page,
}) => {
  await ready(page, '/piesti/house');
  const walls = page.locator('[data-region="walls"]');
  const before = await walls.getAttribute('fill');
  // spaudžiam sienos tašką, kurio neuždengia durys / langai (kairė apačia)
  const b = (await walls.boundingBox())!;
  await page.mouse.click(b.x + b.width * 0.08, b.y + b.height * 0.9);
  await expect(walls).not.toHaveAttribute('fill', before!);
  await page.getByRole('button', { name: 'Atšaukti' }).click();
  await expect(walls).toHaveAttribute('fill', before!);
  await page.getByRole('button', { name: 'Visi piešinėliai' }).click();
  await expect(page).toHaveURL(/\/piesti$/);
});

test('spalvinimas: ◀ ▶ pereina tarp paveikslėlių', async ({ page }) => {
  await ready(page, '/piesti/house');
  await page.getByRole('button', { name: 'Kitas paveikslėlis' }).click();
  await expect(page).not.toHaveURL(/\/piesti\/house$/);
  await page.getByRole('button', { name: 'Ankstesnis paveikslėlis' }).click();
  await expect(page).toHaveURL(/\/piesti\/house$/);
});

test('paspausk N: per daug → ✓ nepriima; nuimi vieną → ✓ teisinga', async ({ page }) => {
  const t = getGenerator('make-count').generate(1, 4);
  if (t.solution.kind !== 'selectCount' || t.visual.kind !== 'scatter') {
    throw new Error('netikėta užduotis');
  }
  const { validIds, count } = t.solution;
  const index = (id: string) =>
    t.visual.kind === 'scatter' ? t.visual.items.findIndex((x) => x.id === id) : -1;
  await ready(page, '/dev/task?embed=1&g=make-count&l=4&s=1');
  const tiles = page.locator('[data-option-state]');
  const done = page.getByTestId('select-done');
  await expect(done).toBeDisabled();
  // kitokios rūšies objektas — nepažymimas
  const other = t.visual.items.find((x) => !validIds.includes(x.id));
  if (other) {
    await tiles.nth(index(other.id)).click();
    await expect(tiles.nth(index(other.id))).toHaveAttribute('data-option-state', 'wrong');
  }
  for (const id of validIds.slice(0, count + 1)) {
    await tiles.nth(index(id)).click();
  }
  await expect(page.locator('[data-option-state="selected"]')).toHaveCount(count + 1);
  await done.click();
  await expect(page.locator('[data-option-state="correct"]')).toHaveCount(0);
  // nuimam vieną
  await tiles.nth(index(validIds[0]!)).click();
  await done.click();
  await expect(page.locator('[data-option-state="correct"]')).toHaveCount(count);
});

test('sujunk taškus: klaidinantis sudreba, iš eilės — visi žali, atsiranda detalės', async ({
  page,
}) => {
  const t = getGenerator('connect-dots').generate(3, 5);
  if (t.interaction.kind !== 'connectDots' || t.solution.kind !== 'order') {
    throw new Error('netikėta užduotis');
  }
  const ia = t.interaction;
  const sol = t.solution.ids;
  const label = (id: string) => ia.dots.find((d) => d.id === id)!.label;
  const decoy = ia.dots.find((d) => !sol.includes(d.id))!;
  await ready(page, '/dev/task?embed=1&g=connect-dots&l=5&s=3');
  const dot = (n: number) => page.locator(`[data-dot="${n}"]`);
  await dot(decoy.label).click();
  await expect(dot(decoy.label)).toHaveAttribute('data-option-state', 'wrong');
  for (const id of sol) {
    await dot(label(id)).click();
  }
  await expect(page.locator('[data-dot][data-option-state="correct"]')).toHaveCount(sol.length);
  await expect(page.getByTestId('dots-details').locator('path').first()).toBeAttached();
});

test('namelis: įdedi per mažai → ✓ nepriima; pridedi — priima', async ({ page }) => {
  const t = getGenerator('make-count').generate(2, 2);
  if (t.interaction.kind !== 'makeCount') {
    throw new Error('netikėta užduotis');
  }
  const roof = t.interaction.roof;
  await ready(page, '/dev/task?embed=1&g=make-count&l=2&s=2');
  const cells = page.getByTestId('house').locator('[data-option-state]');
  for (let i = 0; i < roof - 1; i++) {
    await cells.nth(i).click();
  }
  await page.getByTestId('select-done').click();
  await expect(cells.nth(0)).toHaveAttribute('data-option-state', 'selected');
  await cells.nth(roof - 1).click();
  // paspaudus pilną — išimama, ir vėl įdedama
  await cells.nth(0).click();
  await expect(cells.nth(0)).toHaveAttribute('data-option-state', 'idle');
  await cells.nth(0).click();
  await page.getByTestId('select-done').click();
  await expect(page.getByTestId('select-done')).toBeDisabled();
});

test('labirintas: ne tas skaičius sudreba, keliu — iki pintinės; grįžti galima', async ({
  page,
}) => {
  const t = getGenerator('number-maze').generate(2, 3);
  if (t.interaction.kind !== 'gridPath' || t.solution.kind !== 'path') {
    throw new Error('netikėta užduotis');
  }
  const g = t.interaction;
  const path = t.solution.cells;
  await ready(page, '/dev/task?embed=1&g=number-maze&l=3&s=2');
  const cell = (i: number) => page.locator(`[data-cell="${i}"]`);
  const wrongCell = g.cells.findIndex((v) => v !== null && v !== g.target);
  await cell(wrongCell).click();
  await expect(cell(wrongCell)).toHaveAttribute('data-option-state', 'wrong');
  await cell(path[0]!).click();
  await cell(path[1]!).click();
  // grįžtam į pirmą — antras nebe kelyje
  await cell(path[0]!).click();
  await expect(cell(path[1]!)).not.toHaveAttribute('data-option-state', 'correct');
  for (const i of path.slice(1)) {
    await cell(i).click();
  }
  await expect(page.locator('[data-cell][data-option-state="correct"]')).toHaveCount(path.length);
  await expect(cell(path[0]!)).toBeDisabled();
});

test('parduotuvė: per daug → ✓ nepriima; grąžini monetą → priima', async ({ page }) => {
  const t = getGenerator('shop').generate(1, 1);
  if (t.interaction.kind !== 'pay') {
    throw new Error('netikėta užduotis');
  }
  const price = t.interaction.price;
  await ready(page, '/dev/task?embed=1&g=shop&l=1&s=1');
  const coin = page.getByRole('button', { name: 'Moneta 1 ct' });
  const done = page.getByTestId('select-done');
  await expect(done).toBeDisabled();
  // L1 kainos ≥ 2 — mokam vien 1 ct monetomis
  for (let i = 0; i < price + 1; i++) {
    await coin.click();
  }
  await done.click();
  await expect(page.getByTestId('tray')).not.toHaveClass(/bg-correct/);
  // grąžinam vieną monetą iš lėkštelės
  await page.getByTestId('tray').getByRole('button').first().click();
  await done.click();
  await expect(page.getByTestId('tray')).toHaveClass(/bg-correct/);
});

test('rask poras: netinkama pora sudreba; visos poros → teisinga', async ({ page }) => {
  const t = getGenerator('number-pairs').generate(1, 3);
  if (t.interaction.kind !== 'pairs') {
    throw new Error('netikėta užduotis');
  }
  const { cards, target } = t.interaction;
  await ready(page, '/dev/task?embed=1&g=number-pairs&l=3&s=1');
  const btn = (id: string) =>
    page.locator('[data-testid="cards"] button').nth(cards.findIndex((c) => c.id === id));
  // netinkama pora
  const a = cards[0]!;
  const bad = cards.find((c) => c.id !== a.id && c.value + a.value !== target)!;
  await btn(a.id).click();
  await btn(bad.id).click();
  await expect(btn(a.id)).toHaveAttribute('data-option-state', 'idle');
  // visos teisingos poros
  const left = [...cards];
  while (left.length > 0) {
    const x = left.shift()!;
    const i = left.findIndex((c) => c.value + x.value === target);
    const y = left.splice(i, 1)[0]!;
    await btn(x.id).click();
    await btn(y.id).click();
  }
  await expect(page.locator('[data-option-state="correct"]')).toHaveCount(cards.length);
});

test('varlytė: ne tas skaičius sudreba; teisingas → varlytė nušoka ir sužaliuoja', async ({
  page,
}) => {
  const t = getGenerator('number-line-hop').generate(1, 4);
  if (t.interaction.kind !== 'hop' || t.solution.kind !== 'hop') {
    throw new Error('netikėta užduotis');
  }
  const end = t.solution.value;
  const { start } = t.interaction;
  await ready(page, '/dev/task?embed=1&g=number-line-hop&l=4&s=1');
  const tile = (n: number) => page.locator(`[data-testid="hop-line"] button[data-value="${n}"]`);
  await tile(start).click();
  await expect(tile(end)).toHaveAttribute('data-option-state', 'idle');
  await tile(end).click();
  await expect(tile(end)).toHaveAttribute('data-option-state', 'correct');
});

test('sudėk žodį: klaidinantis skiemuo sudreba; iš eilės — žodis susideda', async ({ page }) => {
  const t = getGenerator('build-word').generate(3, 2);
  if (t.interaction.kind !== 'orderSlots' || t.solution.kind !== 'order') {
    throw new Error('netikėta užduotis');
  }
  const ia = t.interaction;
  const order = t.solution.ids;
  const label = (id: string) => {
    const it = ia.options.find((o) => o.id === id)!.item;
    return it.kind === 'letter' ? it.value : '';
  };
  await ready(page, '/dev/task?embed=1&g=build-word&l=2&s=3');
  const tile = (id: string) =>
    page.locator('[data-option-state]').filter({ hasText: new RegExp(`^${label(id)}$`) });
  const extra = ia.options.find((o) => !order.includes(o.id))!;
  await tile(extra.id).click();
  await expect(tile(extra.id)).toHaveAttribute('data-option-state', 'wrong');
  for (const id of order) {
    await tile(id).click();
  }
  await expect(page.getByTestId('slots')).toHaveText(order.map(label).join(''));
});

test('perskaityk / skiemenys / rask raidę: teisingas atsakymas sužaliuoja', async ({ page }) => {
  for (const g of ['read-word', 'find-syllable', 'find-letter', 'first-letter']) {
    const t = getGenerator(g).generate(5, 1);
    if (t.interaction.kind !== 'choice' || t.solution.kind !== 'choice') {
      throw new Error('netikėta užduotis');
    }
    const idx = t.interaction.options.findIndex(
      (o) => t.solution.kind === 'choice' && o.id === t.solution.optionId,
    );
    await ready(page, `/dev/task?embed=1&g=${g}&l=1&s=5`);
    await page.locator('[data-option-state]').nth(idx).click();
    await expect(page.locator('[data-option-state="correct"]')).toHaveCount(1);
  }
});

test('kur padėti: ne ta vieta — daiktas grįžta; paspausk daiktą → vietą ir tempk — abu padėti', async ({
  page,
}) => {
  const t = getGenerator('place-item').generate(1, 5);
  if (t.interaction.kind !== 'place' || t.solution.kind !== 'sortToBins') {
    throw new Error('netikėta užduotis');
  }
  const want = t.solution.placement;
  const wrongSpot = t.interaction.spots.find((s) => !Object.values(want).includes(s.id))!.id;
  await ready(page, '/dev/task?embed=1&g=place-item&l=5&s=1');
  const tray = page.getByTestId('place-tray').locator('button');
  const spot = (id: string) => page.locator(`[data-spot="${id}"]`);
  await expect(tray).toHaveCount(2);
  // pirmas daiktas → ne ta vieta: lieka padėkle
  await tray.nth(0).click();
  await spot(wrongSpot).click();
  await expect(tray).toHaveCount(2);
  await expect(page.locator('[data-placed]')).toHaveCount(0);
  // pirmas daiktas → teisinga vieta (paspausk-paspausk)
  await tray.nth(0).click();
  await spot(want.i0!).click();
  await expect(page.locator('[data-placed]')).toHaveCount(1);
  // antras — tempiant
  const from = (await tray.nth(0).boundingBox())!;
  const to = (await spot(want.i1!).boundingBox())!;
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(from.x + from.width / 2 + 20, from.y + from.height / 2, { steps: 4 });
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 12 });
  await page.mouse.up();
  await expect(page.locator('[data-placed]')).toHaveCount(2);
});

test('surišk dešimtį: variantai užrakinti, kol nesurišta; 10 paspaudimų → ryšulys, teisingas sužaliuoja', async ({
  page,
}) => {
  const t = getGenerator('bundle-tens').generate(1, 3);
  if (t.interaction.kind !== 'bundle' || t.solution.kind !== 'choice') {
    throw new Error('netikėta užduotis');
  }
  const ia = t.interaction;
  const sol = t.solution;
  const idx = ia.options.findIndex((o) => o.id === sol.optionId);
  await ready(page, '/dev/task?embed=1&g=bundle-tens&l=3&s=1');
  const options = page.locator('[data-option-state]');
  await expect(options.first()).toBeDisabled();
  for (let i = 0; i < 10; i++) {
    await page.getByTestId('pile').click();
  }
  await expect(page.getByTestId('pile')).toHaveAttribute('data-count', String(ia.loose - 10));
  await expect(page.getByTestId('bundles').locator('svg')).toHaveCount(ia.bundles + 1);
  await expect(options.first()).toBeEnabled();
  await options.nth(idx).click();
  await expect(page.locator('[data-option-state="correct"]')).toHaveCount(1);
});

test('sudėliok skaičių: ne tiek → ✓ sudreba; paspaudus kilimėlį nuimama; teisingai — žalia', async ({
  page,
}) => {
  const t = getGenerator('tens-ones').generate(1, 1);
  if (t.solution.kind !== 'build') {
    throw new Error('netikėta užduotis');
  }
  const { tens, ones } = t.solution;
  await ready(page, '/dev/task?embed=1&g=tens-ones&l=1&s=1');
  for (let i = 0; i < tens + 1; i++) {
    await page.getByTestId('add-ten').click();
  }
  for (let i = 0; i < ones; i++) {
    await page.getByTestId('add-one').click();
  }
  await page.getByTestId('select-done').click();
  await expect(page.getByTestId('mat-tens')).toHaveAttribute('data-count', String(tens + 1));
  await page.getByTestId('mat-tens').click();
  await expect(page.getByTestId('mat-tens')).toHaveAttribute('data-count', String(tens));
  await page.getByTestId('select-done').click();
  await expect(page.getByTestId('select-done')).toBeDisabled();
});

test('kur skaičius tiesėje: paspaudus tiesę varlytė nušoka ant brūkšnelio; teisingai — skaičius', async ({
  page,
}) => {
  const t = getGenerator('line-place').generate(1, 2);
  if (t.interaction.kind !== 'markLine' || t.solution.kind !== 'hop') {
    throw new Error('netikėta užduotis');
  }
  const { from, step } = t.interaction;
  const k = (t.solution.value - from) / step;
  await ready(page, '/dev/task?embed=1&g=line-place&l=2&s=1');
  const box = (await page.getByTestId('mark-line').boundingBox())!;
  // brūkšnelis k — 7 % + k × 8,6 % pločio (MarkLineTask EDGE)
  const x = (i: number) => box.x + box.width * ((7 + (i * 86) / 10) / 100);
  const wrong = k === 1 ? 2 : k - 1;
  await page.mouse.click(x(wrong), box.y + box.height * 0.66);
  await expect(page.getByTestId('frog')).toHaveAttribute('data-value', String(from + wrong * step));
  await page.getByTestId('select-done').click();
  await expect(page.getByTestId('select-done')).toBeEnabled();
  await page.mouse.click(x(k), box.y + box.height * 0.66);
  await expect(page.getByTestId('frog')).toHaveAttribute('data-value', String(t.solution.value));
  await page.getByTestId('select-done').click();
  await expect(page.getByTestId('select-done')).toBeDisabled();
});
