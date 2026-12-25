import { expect, test, type Page } from '@playwright/test';

import {
  allPlacements,
  centroid,
  distanceToPolygon,
  fitKey,
  placedPoints,
  shapeSize,
  type TanRot,
  type TanShape,
} from '../../src/content/tangram';
import { mirrorFillCells, payWay } from '../../src/engine/check';
import { getGenerator } from '../../src/engine/generators';
import { hundredPath } from '../../src/engine/help';
import { tangramStep } from '../../src/engine/tangram';
import { expectGoodLayout, ready, settle } from './layout';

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

test('trumpi sakiniai: supainiojus — paryškinamas žodis, kurį perskaitė ne taip', async ({
  page,
}) => {
  await ready(page, '/dev/task?embed=1&g=read-sentence&l=2&s=1');
  const options = page.locator('[data-option-state]');
  await expect(page.getByTestId('read-mark')).toHaveCount(0);
  for (let i = 0; i < (await options.count()); i++) {
    await options.nth(i).click();
    if ((await options.nth(i).getAttribute('data-option-state')) === 'wrong') {
      const mark = page.getByTestId('read-mark');
      await expect(mark).toHaveCount(1);
      // paryškintas žodis yra sakinyje
      const word = (await mark.textContent())!;
      expect((await page.getByTestId('read-word').textContent())!.split(' ')).toContain(word);
      await expectGoodLayout(page);
      return;
    }
  }
  throw new Error('nerado klaidingo varianto');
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

test('iki 100: po 2 klaidų — šimtalentės kelias su „?“ (atsakymas neparyškintas), telpa ekrane', async ({
  page,
}) => {
  // ilgiausias kelias (6 langeliai) — didžiausias vaizdas
  let seed = 1;
  for (; seed < 500; seed++) {
    const path = hundredPath(getGenerator('arith-100').generate(seed, 5));
    if (path?.length === 6) {
      break;
    }
  }
  await ready(page, `/dev/task?embed=1&g=arith-100&l=5&s=${seed}`);
  const task = getGenerator('arith-100').generate(seed, 5);
  const sol = task.solution;
  const ia = task.interaction;
  const wrongIndex =
    ia.kind === 'dragToSlot' && sol.kind === 'dragToSlot'
      ? ia.options.findIndex((o) => o.id !== sol.optionId)
      : -1;
  const wrong = page.locator('[data-option-state]').nth(wrongIndex);
  const help = page.getByTestId('hundred-path');
  await wrong.click();
  await expect(help).toHaveCount(0);
  await wrong.click();
  await expect(help).toBeVisible();
  await expect(help.locator('[data-cell="?"]')).toHaveCount(1);
  await expect(page.locator('[data-option-state="hint"]')).toHaveCount(0);
  await expectGoodLayout(page, { fit: true });
});

test('daugiau, mažiau ar lygu: po 2 klaidų paryškinami lyginami skaitmenys (spąstai 38 □ 83 — dešimtys)', async ({
  page,
}) => {
  let seed = 1;
  for (; seed < 500; seed++) {
    const v = getGenerator('compare-100').generate(seed, 4).visual;
    if (
      v.kind === 'signGap' &&
      String(v.left).split('').toReversed().join('') === String(v.right)
    ) {
      break;
    }
  }
  await ready(page, `/dev/task?embed=1&g=compare-100&l=4&s=${seed}`);
  const sol = getGenerator('compare-100').generate(seed, 4).solution;
  const wrong = page.locator(
    `[data-option-state]:not(:has-text("${sol.kind === 'dragToSlot' && sol.optionId === 'gt' ? '>' : '<'}"))`,
  );
  const help = page.getByTestId('sign-gap').getByTestId('sign-help');
  await wrong.first().click();
  await expect(help).toHaveCount(0);
  await wrong.first().click();
  // dešimtys skirtingos — paryškinta po vieną skaitmenį abiejuose skaičiuose
  await expect(help).toHaveCount(2);
  await expectGoodLayout(page, { fit: true });
});

test('sumokėk dviem būdais: tie patys pinigai kita tvarka netinka, kitaip — teisinga', async ({
  page,
}) => {
  const t = getGenerator('pay-twice').generate(3, 1);
  if (t.interaction.kind !== 'payTwice') {
    throw new Error('netikėta');
  }
  const { price, money } = t.interaction;
  const first = payWay(price, money);
  const second = payWay(price, money, first);
  await ready(page, '/dev/task?embed=1&g=pay-twice&l=1&s=3');
  const pay = async (list: number[]) => {
    for (const m of list) {
      await page.locator(`[data-money="${m}"]`).click();
    }
    await page.getByTestId('select-done').click();
  };
  await pay(first);
  await expect(page.getByTestId('first-way')).toBeVisible();
  await pay(first.toReversed());
  // ta pati suma, tas pats būdas — neįskaitoma, pinigai lieka lėkštelėje
  await expect(page.getByTestId('tray').locator('[data-option-state="selected"]')).toHaveCount(
    first.length,
  );
  await expect(page.getByTestId('tray')).not.toHaveClass(/bg-correct/);
  // išimam ir mokam kitaip
  while ((await page.getByTestId('tray').locator('button').count()) > 0) {
    await page.getByTestId('tray').locator('button').first().click();
  }
  await pay(second);
  await expect(page.getByTestId('tray')).toHaveClass(/bg-correct/);
  await expectGoodLayout(page, { fit: true });
});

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

// auditas 2026-12-19: iš vaiko lentos naršyklės „atgal“ grąžindavo į tikslų redagavimą be vartų
test('tėvų zona: be vartų — į pradžią; iš vaiko lentos „atgal“ neveda į redagavimą', async ({
  page,
}) => {
  await ready(page, '/');
  await page.goto('/tevams/tikslai');
  await expect(page).toHaveURL(/\/$/);

  const gate = page.getByRole('button', { name: /Tėvams/ });
  const box = (await gate.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(3300);
  await page.mouse.up();
  await expect(page.getByRole('heading', { name: 'Tėvams' })).toBeVisible();
  await page.getByRole('link', { name: /Tikslų lenta/ }).click();
  await expect(page.getByRole('heading', { name: 'Tikslų lenta' })).toBeVisible();
  await page.goto('/tikslai');
  await page.locator('main').first().waitFor();
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { name: 'Tikslų lenta' })).toHaveCount(0);
});

// auditas 2026-12-19: pasukus telefoną dešinė piešinio dalis išlįsdavo už drobės — dabar piešinys sumažinamas
test('lenta: pasukus ekraną piešinys telpa visas', async ({ page }) => {
  // plati drobė → siaura: linija dešinėje plačios drobės pusėje anksčiau visai pradingdavo
  await page.setViewportSize({ width: 1180, height: 700 });
  await ready(page, '/piesti/lenta');
  const box = (await page.locator('canvas').boundingBox())!;
  const y = box.y + box.height / 2;
  const x0 = box.x + box.width * 0.6;
  await page.mouse.move(x0, y);
  await page.mouse.down();
  for (let i = 1; i <= 20; i++) {
    await page.mouse.move(x0 + (box.width * 0.35 * i) / 20, y);
  }
  await page.mouse.up();

  const span = () =>
    page.locator('canvas').evaluate((c: HTMLCanvasElement) => {
      const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
      let min = c.width;
      let max = -1;
      for (let i = 3; i < d.length; i += 4) {
        if (d[i]! > 0) {
          const x = ((i - 3) / 4) % c.width;
          min = Math.min(min, x);
          max = Math.max(max, x);
        }
      }
      return { min: min / c.width, max: max / c.width };
    });
  const before = await span();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  const after = await span();
  // matoma visa linija: prasideda apie drobės vidurį, baigiasi prie dešinio krašto
  expect(after.max).toBeGreaterThan(0.8);
  expect(after.min).toBeGreaterThan(0.3);
  expect(after.min).toBeLessThan(0.75);
  await page.setViewportSize({ width: 1180, height: 700 });
  await page.waitForTimeout(300);
  const back = await span();
  expect(Math.abs(back.min - before.min)).toBeLessThan(0.02);
  expect(Math.abs(back.max - before.max)).toBeLessThan(0.02);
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

test('savaitės dienos: paspaustas vagonėlis pažymimas, ✓ ne ta diena — sudreba; teisinga → žalia', async ({
  page,
}) => {
  const t = getGenerator('weekdays').generate(1, 1);
  if (t.solution.kind !== 'choice') {
    throw new Error('netikėta užduotis');
  }
  const right = Number(t.solution.optionId.slice(1));
  const wrong = right === 0 ? 1 : 0;
  await ready(page, '/dev/task?embed=1&g=weekdays&l=1&s=1');
  await expect(page.getByTestId('week-marker')).toHaveCount(1);
  const cars = page.getByTestId('week').locator('[data-option-state]');
  await expect(cars).toHaveCount(7);
  const done = page.getByTestId('week-done');
  await expect(done).toBeDisabled();
  await cars.nth(wrong).click();
  await expect(cars.nth(wrong)).toHaveAttribute('data-option-state', 'selected');
  await done.click();
  await expect(cars.nth(wrong)).toHaveAttribute('data-option-state', 'wrong');
  await cars.nth(right).click();
  await done.click();
  await expect(cars.nth(right)).toHaveAttribute('data-option-state', 'correct');
});

test('kas dingo: uždenk → antklodė → atidenk → dingęs daiktas tarp variantų', async ({ page }) => {
  await ready(page, '/dev/task?embed=1&g=what-missing&l=1&s=1');
  await expect(page.getByTestId('memory-options')).toHaveCount(0);
  await page.getByTestId('memory-cover').click();
  await expect(page.getByTestId('memory-blanket')).toBeVisible();
  await expectGoodLayout(page, { fit: true });
  await page.getByTestId('memory-blanket').click();
  await expect(page.getByTestId('memory-gap')).toHaveCount(1);
  await expect(page.getByText('Kas dingo?')).toBeVisible();
  await expectGoodLayout(page, { fit: true });
  const options = page.getByTestId('memory-options').locator('[data-option-state]');
  await expect(options).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    await options.nth(i).click();
    if ((await page.locator('[data-option-state="correct"]').count()) > 0) {
      break;
    }
  }
  await expect(page.locator('[data-option-state="correct"]')).toHaveCount(1);
});

test('simetrija: ne tas langelis sudreba, po 3 klaidų — pagalba; veidrodžiu — viskas nusidažo', async ({
  page,
}) => {
  const t = getGenerator('mirror').generate(1, 3);
  if (t.interaction.kind !== 'mirror' || t.solution.kind !== 'mirror') {
    throw new Error('netikėta užduotis');
  }
  const ia = t.interaction;
  const sol = t.solution.cells;
  const fill = mirrorFillCells(ia);
  await ready(page, '/dev/task?embed=1&g=mirror&l=3&s=1');
  const cell = (i: number) => page.locator(`[data-cell="${i}"]`);
  const empty = fill.find((i) => sol[i] === null)!;
  await cell(empty).click();
  await expect(cell(empty)).toHaveAttribute('data-option-state', 'wrong');
  await cell(empty).click();
  await expect(page.locator('[data-option-state="hint"]')).toHaveCount(0);
  await cell(empty).click();
  await expect(page.locator('[data-option-state="hint"]')).toHaveCount(1);
  const want = fill.filter((i) => sol[i] !== null);
  for (const i of want) {
    await page.locator(`[data-testid="palette"] [data-color="${sol[i]}"]`).click();
    await cell(i).click();
  }
  await expect(page.locator('[data-cell][data-option-state="correct"]')).toHaveCount(want.length);
  await expect(cell(empty)).toBeDisabled();
});

test('simetrija kubeliai: ne tos spalvos kubelis nekrenta; pastačius veidrodžiu — baigta', async ({
  page,
}) => {
  const t = getGenerator('mirror').generate(1, 4);
  if (t.interaction.kind !== 'mirror' || t.solution.kind !== 'mirror' || !t.interaction.cubes) {
    throw new Error('netikėta užduotis');
  }
  const ia = t.interaction;
  const sol = t.solution.cells;
  await ready(page, '/dev/task?embed=1&g=mirror&l=4&s=1');
  const cols = [...new Set(mirrorFillCells(ia).map((i) => i % ia.cols))];
  const column = (c: number) => page.locator(`[data-col="${c}"]`);
  const swatch = (c: string) => page.locator(`[data-testid="palette"] [data-color="${c}"]`);
  const bottom = (c: number) => sol[(ia.rows - 1) * ia.cols + c]!;
  // ne ta spalva apačioje — kubelis nenukrenta
  await swatch(ia.colors.find((x) => x !== bottom(cols[0]!))!).click();
  await column(cols[0]!).click();
  await expect(column(cols[0]!)).toHaveAttribute('data-cubes', '0');
  for (const c of cols) {
    for (let r = ia.rows - 1; r >= 0 && sol[r * ia.cols + c] !== null; r--) {
      await swatch(sol[r * ia.cols + c]!).click();
      await column(c).click();
    }
    const h = Array.from({ length: ia.rows }, (_, r) => sol[r * ia.cols + c]).filter(Boolean);
    await expect(column(c)).toHaveAttribute('data-cubes', String(h.length));
  }
  await expect(column(cols[0]!)).toBeDisabled();
});

/** Dėlionė: taškas silueto vienetais → ekrano koordinatės (iš `viewBox`). */
async function boardPoint(page: Page, [bx, by]: readonly [number, number]) {
  const board = page.getByTestId('tangram-board');
  const box = (await board.boundingBox())!;
  const [minX, minY, vw, vh] = (await board.getAttribute('viewBox'))!.split(' ').map(Number);
  return {
    x: box.x + ((bx - minX!) / vw!) * box.width,
    y: box.y + ((by - minY!) / vh!) * box.height,
  };
}
type At = { x: number; y: number; rot: TanRot };
/** paspausti figūros padėties „svorio centre“ (trikampio — viduje) */
const tapAt = async (page: Page, shape: TanShape, at: At) => {
  const p = await boardPoint(page, centroid(placedPoints(shape, at.rot, at.x, at.y)));
  await page.mouse.click(p.x, p.y);
};
const ROTS: TanRot[] = [0, 1, 2, 3];

test('dėlionė: netinkama figūra lieka padėkle; paspausk figūrą → vietą — sudėliota', async ({
  page,
}) => {
  const t = getGenerator('tangram').generate(1, 1);
  if (t.interaction.kind !== 'tangram' || t.solution.kind !== 'tangram') {
    throw new Error('netikėta užduotis');
  }
  const ia = t.interaction;
  const sol = t.solution.placement;
  const shapeOf = (id: string) => ia.pieces.find((p) => p.id === id)!.shape;
  await ready(page, '/dev/task?embed=1&g=tangram&l=1&s=1');
  const placed = page.locator('[data-placed]');
  const piece = (id: string) => page.locator(`[data-piece="${id}"]`);
  // figūra ten, kur kita (jokia jos padėtis, dengianti tą tašką, netinka) — lieka padėkle
  const bad = ia.pieces
    .flatMap((p) => Object.entries(sol).map(([id, at]) => [p, shapeOf(id), at] as const))
    .find(([p, shape, at]) => {
      const pt = centroid(placedPoints(shape, at.rot, at.x, at.y));
      return !allPlacements(p.shape, ia.w, ia.h).some(
        (q) =>
          fitKey(p.shape, q.rot) === fitKey(p.shape, p.rot) &&
          distanceToPolygon(pt, placedPoints(p.shape, q.rot, q.x, q.y)) <= 0.2 &&
          tangramStep(t, {}, p.id, q),
      );
    });
  expect(bad).toBeDefined();
  await piece(bad![0].id).click();
  await tapAt(page, bad![1], bad![2]);
  await expect(placed).toHaveCount(0);
  await expect(piece(bad![0].id)).toBeVisible();
  // visos: paspausk figūrą → paspausk vietą
  let n = 0;
  for (const [pieceId, at] of Object.entries(sol)) {
    await piece(pieceId).click();
    await tapAt(page, shapeOf(pieceId), at);
    await expect(placed).toHaveCount(++n);
  }
  await expect(page.locator('[data-piece]')).toHaveCount(0);
});

test('dėlionė ★★★★: 🔄 pasuka figūrą — tada tinka; tempiant irgi prisitraukia', async ({
  page,
}) => {
  const seed = 2;
  const t = getGenerator('tangram').generate(seed, 4);
  if (t.interaction.kind !== 'tangram' || t.solution.kind !== 'tangram') {
    throw new Error('netikėta užduotis');
  }
  const ia = t.interaction;
  await ready(page, `/dev/task?embed=1&g=tangram&l=4&s=${seed}`);
  const placed = page.locator('[data-placed]');
  let n = 0;
  let rotated = 0;
  for (const [pieceId, at] of Object.entries(t.solution.placement)) {
    const { shape, rot: start } = ia.pieces.find((x) => x.id === pieceId)!;
    // kiek kartų spausti 🔄, kad figūra būtų pasukta kaip reikia
    const turns = ROTS.find(
      (k) => fitKey(shape, ((start + k) % 4) as TanRot) === fitKey(shape, at.rot),
    )!;
    // ankstesnė figūra dar „prisitraukia“ (animacija) — palaukti, kitaip paspaudimas kartais pražūva
    await settle(page);
    const tile = page.locator(`[data-piece="${pieceId}"]`);
    await tile.click();
    for (let k = 0; k < turns; k++) {
      await page.getByTestId('tangram-rotate').click();
    }
    rotated += turns;
    if (n === 0) {
      // pirmąją — tempiant (paleidžiama, kai figūros centras virš vietos centro)
      const size = shapeSize(shape, at.rot);
      const from = (await tile.boundingBox())!;
      const to = await boardPoint(page, [at.x + size.w / 2, at.y + size.h / 2]);
      await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
      await page.mouse.down();
      await page.mouse.move(from.x + from.width / 2 + 20, from.y + from.height / 2, { steps: 4 });
      await page.mouse.move(to.x, to.y, { steps: 12 });
      await page.mouse.up();
    } else {
      await tapAt(page, shape, at);
    }
    await expect(placed).toHaveCount(++n);
  }
  expect(rotated).toBeGreaterThan(0);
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

// Iškyla (prototipas, founderis 2026-12-19): draugai → turgelis (keli tinkami deriniai) → atvirukas
test('iškyla: pakviečia draugus, perka už visus pinigus, gauna atviruką', async ({ page }) => {
  await ready(page, '/iskyla');
  const friends = page.getByTestId('friend');
  await expect(friends.first()).toBeVisible();
  await expectGoodLayout(page, { fit: true });
  // kiek draugų — tiek bus pirkinių; pakviečiam, kol atsiranda turgelis
  let invited = 0;
  while ((await page.getByTestId('snack').count()) === 0 && invited < 3) {
    await friends.nth(invited).click();
    invited++;
    await page.waitForTimeout(800);
  }
  await expect(page.getByTestId('snack').first()).toBeVisible();
  await expectGoodLayout(page, { fit: true });

  const budget = Number((await page.getByTestId('budget').innerText()).replaceAll(/\D/g, ''));
  const snacks = page.getByTestId('snack');
  const prices = await snacks.evaluateAll((els) => els.map((e) => Number(e.dataset.price)));
  const combos: number[][] = [];
  const rec = (start: number, acc: number[]) => {
    if (acc.length === invited) {
      combos.push(acc);
      return;
    }
    for (let i = start; i < prices.length; i++) {
      rec(i + 1, [...acc, i]);
    }
  };
  rec(0, []);
  const sum = (c: number[]) => c.reduce((a, i) => a + prices[i]!, 0);
  const good = combos.find((c) => sum(c) === budget)!;
  const bad = combos.find((c) => sum(c) !== budget)!;
  expect(good).toBeDefined();

  // klaida: krepšelis lieka, galima išimti ir bandyti kitaip
  for (const i of bad) {
    await snacks.nth(i).click();
  }
  await expect(page.getByTestId('postcard')).toHaveCount(0);
  for (const i of bad) {
    await snacks.nth(i).click();
  }
  for (const i of good) {
    await snacks.nth(i).click();
  }
  await expect(page.getByTestId('postcard')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Dar viena iškyla' })).toBeVisible();
  await expectGoodLayout(page, { fit: true });
});

// Meškiuko lobis (lobių paieška namuose, Notion 2026-12-19): surask → „Radau!“ → atsakyk paveikslėliu, ×3
test('lobis: trys etapai namuose, „Neturime“ duoda kitą daiktą, lobis rastas', async ({ page }) => {
  await ready(page, '/lobis');
  const find = page.getByTestId('hunt-find');
  await expect(find).toHaveAttribute('data-kind', 'count');
  await expectGoodLayout(page, { fit: true });

  // „Neturime“ — tas pats etapas, kitas daiktas
  const before = await find.innerHTML();
  await page.getByRole('button', { name: /Neturime/ }).click();
  await expect(find).toHaveAttribute('data-kind', 'count');
  await expect.poll(() => find.innerHTML()).not.toBe(before);

  for (const kind of ['count', 'letter', 'place']) {
    await expect(find).toHaveAttribute('data-kind', kind);
    await page.getByRole('button', { name: kind === 'place' ? /Padėjau/ : /Radau/ }).click();
    const options = page.getByTestId('hunt-option');
    await expect(options.first()).toBeVisible();
    await expectGoodLayout(page, { fit: true });
    // atsakymo nežinom — spaudžiam iš eilės, kol etapas baigiasi (klaida nieko neatima)
    const n = await options.count();
    for (let i = 0; i < n; i++) {
      await options.nth(i).click();
      await page.waitForTimeout(150);
      if ((await options.count()) === 0) {
        break;
      }
    }
    await expect(options).toHaveCount(0);
  }
  await expect(page.getByTestId('hunt-done')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Dar vienas lobis' })).toBeVisible();
  await expectGoodLayout(page, { fit: true });
});

// Spalvink pagal skaičių (scope.md: piešimas → „spalvink pagal skaičių“): ne ta spalva nenusidažo, visa — „Dar!“
test('spalvink pagal skaičių: ne ta spalva netinka, visi plotai — pabaiga', async ({ page }) => {
  await ready(page, '/spalvink');
  const labels = page.locator('text[data-label]');
  await expect(labels.first()).toBeVisible();
  await expectGoodLayout(page, { fit: true });

  const colors = page.getByTestId('cbn-color');
  const clickLabel = async (id: string) => {
    const box = (await page.locator(`text[data-label="${id}"]`).boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  };

  // klaida: kita spalva — plotas lieka baltas, skaičius lieka
  const first = labels.first();
  const id = (await first.getAttribute('data-label'))!;
  const n = (await first.getAttribute('data-n'))!;
  await colors.locator(`xpath=self::*[not(@data-n="${n}")]`).first().click();
  await clickLabel(id);
  await expect(page.locator(`text[data-label="${id}"]`)).toBeVisible();

  // teisingai — visi plotai iš eilės (kol lieka skaičių)
  for (let guard = 0; guard < 40 && (await labels.count()) > 0; guard++) {
    const l = labels.first();
    const lid = (await l.getAttribute('data-label'))!;
    await colors.and(page.locator(`[data-n="${await l.getAttribute('data-n')}"]`)).click();
    await clickLabel(lid);
    await expect(page.locator(`text[data-label="${lid}"]`)).toHaveCount(0);
  }
  await expect(page.getByTestId('cbn-done')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Dar vienas paveikslėlis' })).toBeVisible();
  await expectGoodLayout(page, { fit: true });
});

// Codex patikra 2026-12-20: antras draugas paspaustas ir per 700 ms atšauktas — turgus neturi atsidaryti
test('iškyla: greitai atšaukus draugą turgus neatsidaro, vėl pakvietus — atsidaro', async ({
  page,
}) => {
  await ready(page, '/iskyla');
  const friends = page.getByTestId('friend');
  await expect(friends.first()).toBeVisible();
  // naujas profilis — „Pinigai“ L1: du draugai
  const need = 2;
  for (let i = 0; i < need; i++) {
    await friends.nth(i).click();
  }
  await friends.nth(need - 1).click(); // persigalvojo
  await page.waitForTimeout(900);
  await expect(page.getByTestId('snack')).toHaveCount(0);
  await expect(friends.first()).toBeVisible();
  await friends.nth(need - 1).click();
  await expect(page.getByTestId('snack').first()).toBeVisible();
});

test('Kūno dalys – nosies centras ir kraštai', async ({ page, hasTouch }) => {
  // Taškai iliustracijoje, nepriklausomi nuo nematomų spaudimo sričių.
  for (const [x, y] of [
    [244, 154],
    [234, 154],
    [254, 154],
    [244, 144],
    [244, 164],
  ] as const) {
    await ready(page, '/dev/task?embed=1&g=body-parts&l=1&s=16');
    const figure = page.getByTestId('body-figure');
    await expect(figure.locator('image')).toBeAttached();
    const point = await figure.evaluate(
      (svg, coords) => {
        const matrix = (svg as SVGSVGElement).getScreenCTM()!;
        const p = new DOMPoint(...coords).matrixTransform(matrix);
        return { x: p.x, y: p.y };
      },
      [x, y] as const,
    );
    if (hasTouch) {
      await page.touchscreen.tap(point.x, point.y);
    } else {
      await page.mouse.click(point.x, point.y);
    }
    await expect(page.locator('nav'), `Taškas (${x}, ${y})`).toContainText(
      'klaidų: 0 · ✔ teisingai',
    );
  }
});

test('robotukas: rodyklės → ▶; užkliuvo — grįžta, programa lieka; pataisius — nueina', async ({
  page,
}) => {
  const t = getGenerator('robot-path').generate(7, 3);
  if (t.interaction.kind !== 'program' || t.solution.kind !== 'program') {
    throw new Error('program');
  }
  const sol = t.solution.steps;
  await ready(page, '/dev/task?embed=1&g=robot-path&l=3&s=7');
  const pad = (d: string) => page.locator(`[data-testid="program"] ~ div [data-dir="${d}"]`);
  // pirma rodyklė neteisinga (priešinga kryptis), kitos — teisingos
  const opposite = { up: 'down', down: 'up', left: 'right', right: 'left' } as const;
  await pad(opposite[sol[0]!]).click();
  for (const d of sol.slice(1)) {
    await pad(d).click();
  }
  await page.getByTestId('run').click();
  await expect(page.getByTestId('robot-grid')).toHaveAttribute('data-done', 'false');
  await expect(
    page.locator(`[data-cell="${t.interaction.start}"] [data-testid="robot"]`),
  ).toBeVisible();
  // pataisom pirmą vietą
  await page.locator('[data-slot="0"]').click();
  await pad(sol[0]!).click();
  await expect(page.locator('[data-slot="0"]')).toHaveAttribute('data-dir', sol[0]!);
  await page.getByTestId('run').click();
  await expect(page.getByTestId('robot-grid')).toHaveAttribute('data-done', 'true');
  await expect(
    page.locator(`[data-cell="${t.interaction.goal}"] [data-testid="robot"]`),
  ).toBeVisible();
});

test('robotukas ★★★★★: pakeiti netinkamą rodyklę → nueina', async ({ page }) => {
  const t = getGenerator('robot-path').generate(7, 5);
  if (t.interaction.kind !== 'program' || t.solution.kind !== 'program') {
    throw new Error('program');
  }
  const sol = t.solution.steps;
  const at = t.interaction.given!.findIndex((d, i) => d !== sol[i]);
  await ready(page, '/dev/task?embed=1&g=robot-path&l=5&s=7');
  await page.locator(`[data-slot="${at}"]`).click();
  await page.locator(`[data-testid="program"] ~ div [data-dir="${sol[at]}"]`).click();
  await page.getByTestId('run').click();
  await expect(page.getByTestId('robot-grid')).toHaveAttribute('data-done', 'true');
});
