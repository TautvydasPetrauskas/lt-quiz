import { expect, type Page, test } from '@playwright/test';

import { addDays, createGoal, dayKey, type Goal, markDay } from '../../src/engine/goals';
import { expectGoodLayout, ready } from './layout';

/** Tikslų lenta: tėvai sukuria, vaikas klijuoja; išdėstymas visuose įrenginiuose. */

async function seed(page: Page, goals: Goal[]) {
  await page.goto('/');
  await page.evaluate(
    (list) =>
      new Promise<void>((resolve, reject) => {
        const req = indexedDB.open('uzduoteles', 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains('goals')) {
            req.result.createObjectStore('goals', { keyPath: 'id' });
          }
        };
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const tx = req.result.transaction('goals', 'readwrite');
          const st = tx.objectStore('goals');
          st.clear();
          for (const g of list) {
            st.put(g);
          }
          tx.oncomplete = () => {
            req.result.close();
            resolve();
          };
        };
      }),
    goals,
  );
}

const today = dayKey(new Date());

function goal(id: string, days: number, marked: number, prize = true): Goal {
  let g = createGoal(
    {
      id,
      templateId: 'bedtime',
      title: 'Eiti miegoti laiku',
      icon: '🛏️',
      days,
      prize: prize ? { id: 'icecream', icon: '🍦', title: 'Ledai' } : null,
    },
    addDays(today, -30),
    Date.now() - 1000,
  );
  for (let i = 0; i < marked; i++) {
    g = markDay(g, addDays(today, -(i + 1) * 2), 'heart', Date.now());
  }
  return g;
}

test('tikslai: vaikas priklijuoja lipduką, antrą kartą šiandien — 🌙', async ({ page }) => {
  await seed(page, [goal('a', 5, 2)]);
  await ready(page, '/');
  await page.getByRole('button', { name: 'Mano tikslai' }).click();
  await expect(page).toHaveURL(/\/tikslai/);
  await expectGoodLayout(page, { fit: true });

  await page.getByRole('button', { name: 'Uždėti lipduką', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Pasirink lipduką' })).toBeVisible();
  await expectGoodLayout(page, { fit: true });
  await page.getByRole('button', { name: 'Vienaragis!' }).click();
  await expect(page.getByRole('region', { name: 'Pasirink lipduką' })).toBeHidden();
  await expect(page.getByLabel('Vienaragis!')).toBeVisible();

  // vakar dar tuščia — galima ir už vakar; po to — 🌙
  await page.getByRole('button', { name: 'Uždėti lipduką už vakar' }).click();
  await page.getByRole('button', { name: 'Raketa!' }).click();
  await expect(page.getByLabel('Raketa!')).toBeVisible();
  await expect(page.getByRole('button', { name: /Uždėti lipduką/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Rytoj' })).toBeVisible();

  // išlieka perkrovus (IndexedDB)
  await page.reload();
  await expect(page.getByLabel('Vienaragis!')).toBeVisible();
  await expect(page.getByText('4 iš 5')).toBeVisible();
});

test('tikslai: ilga lenta (21) ir trys tikslai telpa', async ({ page }) => {
  await seed(page, [goal('a', 21, 12), goal('b', 7, 6, false), goal('c', 3, 3)]);
  await ready(page, '/');
  await expectGoodLayout(page, { fit: true, targets: false });
  await ready(page, '/tikslai');
  await expectGoodLayout(page, { fit: true });
  for (const name of ['Eiti miegoti laiku']) {
    await expect(page.getByRole('button', { name }).first()).toBeVisible();
  }
});

test('tikslai: tėvai sukuria tikslą su prizu', async ({ page }) => {
  await seed(page, []);
  await ready(page, '/tevams/tikslai');
  await page.getByRole('button', { name: /Naujas tikslas/ }).click();
  await page.getByRole('button', { name: /Išsivalyti dantukus/ }).click();
  await page.getByRole('button', { name: /Kinas/ }).click();
  await page.getByRole('button', { name: 'Sukurti tikslą' }).click();
  await expect(page.getByText('0 iš 7 lipdukų')).toBeVisible();
  await expectGoodLayout(page, { targets: false });

  await ready(page, '/');
  await expect(page.getByRole('button', { name: 'Mano tikslai' })).toContainText('0/7');
});

// founderis 2026-12-19: „noriu pakeisti iš žvaigždės į lovą ir neina“; prizas rodomas tikru vaizdu, ne 🎁
test('tikslai: tėvai keičia tikslą, lipdukai lieka', async ({ page }) => {
  await seed(page, [{ ...goal('e', 5, 3), templateId: null, title: 'Sausa lova', icon: '⭐' }]);
  await ready(page, '/tevams/tikslai');
  await page.getByRole('button', { name: /Keisti/ }).click();
  await page.getByRole('button', { name: '🛏️', exact: true }).click();
  await page.getByRole('button', { name: /Kinas/ }).click();
  await page.getByRole('button', { name: 'Išsaugoti' }).click();
  await expect(page.getByText('🛏️ Sausa lova')).toBeVisible();
  await expect(page.getByText('3 iš 5 lipdukų · prizas: 🎬 Kinas')).toBeVisible();

  await ready(page, '/tikslai');
  await expect(page.getByRole('button', { name: 'Kinas' })).toHaveText('🎬');
});

// founderis 2026-12-21: savas dienų skaičius, pradžia praeityje, lipdukai ir „neįvykdyta“ už praėjusias dienas
test('tikslai: savas skaičius, pradžia praeityje, neįvykdyta diena', async ({ page }) => {
  await seed(page, []);
  await ready(page, '/tevams/tikslai');
  await page.getByRole('button', { name: /Naujas tikslas/ }).click();
  await page.getByRole('button', { name: /Savas tikslas/ }).click();
  await page.getByPlaceholder('pvz. Pasikabinti striukę').fill('Sausa lova');
  // founderis 2026-12-21: „spaudžiu aukštyn — nunulina“ (6 → 7 sutapdavo su mygtuku ir laukelis išsivalydavo)
  const own = page.getByLabel('Savas lipdukų skaičius');
  await own.fill('6');
  for (const want of ['7', '8', '9', '10', '11']) {
    await own.press('ArrowUp');
    await expect(own).toHaveValue(want);
  }
  await own.press('ArrowDown');
  await expect(own).toHaveValue('10');
  await expect(page.getByRole('button', { name: '10', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByRole('button', { name: '14', exact: true }).click();
  await expect(own).toHaveValue('');
  await own.pressSequentially('12'); // „1“ pakeliui nepakeičia lauko
  await expect(own).toHaveValue('12');
  await own.fill('45');
  await own.blur();
  await expect(own).toHaveValue('30');
  await own.fill('12');
  const start = addDays(today, -4);
  await page.getByLabel('Pradžios diena').fill(start);
  await page.getByRole('button', { name: 'Sukurti tikslą' }).click();
  await expect(page.getByText('0 iš 12 lipdukų')).toBeVisible();
  // 5 dienos nuo pradžios iki šiandien
  const first = page.getByRole('button', { name: new RegExp(`^${start}`) });
  await first.click();
  await expect(page.getByText('1 iš 12 lipdukų')).toBeVisible();
  await first.click();
  await expect(page.getByRole('button', { name: `${start} — neįvykdyta` })).toBeVisible();
  await expect(page.getByText('0 iš 12 lipdukų')).toBeVisible();
  await page.getByRole('button', { name: new RegExp(`^${addDays(start, 1)}`) }).click();
  await expect(page.getByText('1 iš 12 lipdukų')).toBeVisible();
  await expectGoodLayout(page, { targets: false });
});

// founderis 2026-12-20: „reikia nunulinti, nes nebuvo sausa“ + „kad nebūtų taip sausa“
test('tikslai: nepavyko – iš naujo → rekordas; pasiekus tikslą atsirakina lipdukas', async ({
  page,
}) => {
  await seed(page, [{ ...goal('s', 5, 3), templateId: null, title: 'Sausa lova', icon: '🛏️' }]);
  await ready(page, '/tevams/tikslai');
  await page.getByRole('button', { name: /Nepavyko – iš naujo/ }).click();
  await page.getByRole('button', { name: /Taip, iš naujo/ }).click();
  await expect(page.getByText('0 iš 5 lipdukų')).toBeVisible();
  await expect(page.getByTestId('tries')).toContainText('rekordas 3');

  await ready(page, '/tikslai');
  await expect(page.getByTestId('record')).toHaveText('🏅 Rekordas: 3');
  await expect(page.getByText('0 iš 5')).toBeVisible();
  await expectGoodLayout(page, { fit: true });

  // dar nieko nepasiekė — papildomų lipdukų nėra
  await page.getByRole('button', { name: 'Uždėti lipduką', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Drakonas!' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Širdelė!' }).click();

  // tikslą pasiekus (paskutinis lipdukas) — naujas lipdukas 🐉, jį galima rinktis kitame tiksle
  await seed(page, [
    { ...goal('done', 2, 1), title: 'Paskutinis' },
    { ...goal('next', 5, 0), title: 'Kitas' },
  ]);
  await ready(page, '/tikslai');
  await page.getByRole('button', { name: 'Paskutinis' }).click();
  await page.getByRole('button', { name: 'Uždėti lipduką', exact: true }).click();
  await page.getByRole('button', { name: 'Žvaigždutė!' }).click();
  await expect(page.getByText(/Naujas lipdukas/)).toContainText('🐉');
  await expectGoodLayout(page, { fit: true });
  await page.getByRole('button', { name: 'Kitas' }).click();
  await page.getByRole('button', { name: 'Uždėti lipduką', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Drakonas!' })).toBeVisible();
  await expectGoodLayout(page, { fit: true });
});
