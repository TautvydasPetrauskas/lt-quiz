import { expect, test } from '@playwright/test';

import {
  ADVENTURES,
  CATEGORIES,
  getTopic,
  GRADE1_CATEGORIES,
  NEW_TOPICS,
  TOPICS,
} from '../../src/content/catalog';
import { COLORING_PICTURES } from '../../src/content/coloring';
import { expectGoodLayout, ready } from './layout';

/** Visi ekranai × visi įrenginiai (projektai playwright.config.ts). */

test('pradžia', async ({ page }) => {
  await ready(page, '/');
  await expect(page.getByRole('button', { name: 'Darželis' })).toBeVisible();
  await expect(page.getByRole('button', { name: '1 klasė' })).toBeVisible();
  await expectGoodLayout(page, { fit: true, targets: false });
});

test('pradžia: „1 klasė“ → 1 klasės skirtukai; grįžus ir pasirinkus „Darželis“ — darželio', async ({
  page,
}) => {
  await ready(page, '/');
  await page.getByRole('button', { name: '1 klasė' }).click();
  await expect(page.getByTestId('grade-chip')).toBeVisible();
  await expect(page.locator('[data-category]')).toHaveCount(GRADE1_CATEGORIES.length);
  // įsiminta: perkrovus vis dar 1 klasė
  await page.reload();
  await expect(page.getByTestId('grade-chip')).toBeVisible();
  await ready(page, '/');
  await page.getByRole('button', { name: 'Darželis' }).click();
  await expect(page.locator('[data-category]')).toHaveCount(CATEGORIES.length);
  await expect(page.getByTestId('grade-chip')).toHaveCount(0);
});

for (const [grade, list] of [
  ['0', CATEGORIES],
  ['1', GRADE1_CATEGORIES],
] as const) {
  test(`temos (klasė ${grade}): kiekviena kategorija rodo savo korteles`, async ({ page }) => {
    await ready(page, `/temos?klase=${grade}`);
    for (const c of list) {
      await page.locator(`[data-category="${c.id}"]`).click();
      await expect(page.locator(`[data-category="${c.id}"]`)).toHaveAttribute(
        'aria-pressed',
        'true',
      );
      for (const id of c.cards) {
        const title = id === 'piesti' ? 'Piešti' : (ADVENTURES[id]?.title ?? getTopic(id)!.title);
        await expect(
          page.getByTestId('cards').getByRole('button', {
            // pavadinimas kortelės gale (prieš jį gali būti emoji); „Perskaityk“ ≠ „Perskaityk ir paspausk“
            name: new RegExp(`(^|\\s)${title.replaceAll(/[?.*+()]/g, String.raw`\$&`)}$`),
          }),
        ).toBeVisible();
      }
      // telpa be slinkimo visuose įrenginiuose (2026-12-20: iPhone SE — Raidės 49 px, gulsčiai Sudėtis 101 px)
      await test.step(c.id, () => expectGoodLayout(page, { fit: true }));
    }
  });
}

test('tėvų zona', async ({ page }) => {
  await ready(page, '/tevams');
  await expect(page.getByRole('heading', { name: 'Tėvams' })).toBeVisible();
  await expectGoodLayout(page, { targets: false });
});

for (const topic of TOPICS) {
  test(`sesija: ${topic.title}`, async ({ page }) => {
    await ready(page, `/sesija/${topic.id}`);
    await expect(page.getByRole('button', { name: 'Paklausyk užduoties' }).first()).toBeVisible();
    await expectGoodLayout(page, { fit: true });
  });
}

for (const topic of NEW_TOPICS) {
  test(`sesija: ${topic.title}`, async ({ page }) => {
    await ready(page, `/sesija/${topic.id}`);
    await expect(page.getByRole('button', { name: 'Paklausyk užduoties' }).first()).toBeVisible();
    await expectGoodLayout(page, { fit: true });
  });
}

// auditas 2026-12-19: 12 žvaigždučių + „Kitas lygis“ telefone gulsčiai — mygtukai buvo žemiau ekrano
for (const stars of [8, 12]) {
  test(`sesijos pabaiga: ${stars} žvaigždučių, kitas lygis`, async ({ page }) => {
    await ready(page, `/dev/done?stars=${stars}&up=1`);
    await expect(page.getByRole('button', { name: 'Dar kartą' })).toBeVisible();
    await expectGoodLayout(page, { fit: true });
  });
}

test('piešti: pasirinkimas', async ({ page }) => {
  await ready(page, '/piesti');
  await expect(page.getByRole('button', { name: 'Piešimo lenta' })).toBeVisible();
  await expectGoodLayout(page);
});

test('piešimo lenta', async ({ page }) => {
  await ready(page, '/piesti/lenta');
  await expect(page.locator('canvas')).toBeVisible();
  await expectGoodLayout(page, { fit: true });
  // drobė turi būti didelė — bent pusė ekrano ploto
  const box = (await page.locator('canvas').boundingBox())!;
  const vp = page.viewportSize()!;
  expect((box.width * box.height) / (vp.width * vp.height)).toBeGreaterThan(0.4);
});

for (const pic of [COLORING_PICTURES[0]!, COLORING_PICTURES.at(-1)!]) {
  test(`spalvinimas: ${pic.title}`, async ({ page }) => {
    await ready(page, `/piesti/${pic.id}`);
    await expect(page.getByRole('img', { name: pic.title })).toBeVisible();
    await expectGoodLayout(page, { fit: true });
    // paveikslėlis didelis — trumpesnioji kraštinė ≥ 45 % trumpesniosios ekrano kraštinės
    const box = (await page.getByRole('img', { name: pic.title }).boundingBox())!;
    const vp = page.viewportSize()!;
    expect(Math.min(box.width, box.height)).toBeGreaterThan(Math.min(vp.width, vp.height) * 0.45);
  });
}

test('programos klausimai pradžioje ir šaltiniai tėvams', async ({ page, hasTouch }) => {
  await ready(page, '/');
  const summary = page.locator('summary').filter({ hasText: 'Apie programą ir užduotis' });
  const title = page.getByRole('heading', { name: 'Ko vaikas mokosi žaisdamas?' });
  await expect(title).toBeHidden();
  if (hasTouch) {
    await summary.tap();
  } else {
    await summary.click();
  }
  await expect(title).toBeInViewport();
  const math = page.getByText('Kurios užduotys padeda suprasti matematiką?');
  await math.click();
  await expect(page.getByText('1 klasė · Matematika → Kur skaičius tiesėje?')).toBeVisible();
  await expect(page.locator('a[href^="https:"]')).toHaveCount(0);
  await expectGoodLayout(page, { targets: false });
  await summary.click();
  await expect(title).toBeHidden();
  await expectGoodLayout(page, { fit: true, targets: false });
  await ready(page, '/#programa');
  await expect(title).toBeInViewport();
  await ready(page, '/tevams');
  await page.getByText('Kur rasti bendrąsias programas?').click();
  // matematika, lietuvių k., priešmokyklinis, gamtos mokslai, visuomeninis ugdymas
  await expect(page.getByRole('link', { name: /Emokykla/ })).toHaveCount(5);
  await page.getByText('Ką vaikas sužino apie gamtą ir pasaulį?').click();
  await expect(page.getByText('Gyvūnai → Kur gyvena?')).toBeVisible();
});
