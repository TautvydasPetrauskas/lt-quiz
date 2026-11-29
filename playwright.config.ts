import { defineConfig, devices } from '@playwright/test';

/**
 * E2E / išdėstymo testai (founderis 2026-11-28: „mobile sustiprinti! testai plius!“).
 * Įrenginiai — tie, kuriuos vaikas realiai naudos: telefonas stačiai ir GULSČIAI, iPad abiem kryptimis, Mac.
 * Paleidimas: `pnpm test:e2e` (naudoja jau veikiantį `pnpm dev`, jei yra; kitaip paleidžia pats).
 * Nuotraukų etalonai: `pnpm test:e2e:update` → `tests/e2e/__screenshots__/` (commitinami).
 */
// E2E_URL=http://127.0.0.1:3000 pnpm test:e2e — kai localhost:3000 (IPv6) užimtas kito projekto
const baseURL = process.env.E2E_URL ?? 'http://localhost:3000';
const touch = { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } as const;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 3,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  timeout: 60_000,
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: 'disabled' } },
  snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{arg}{ext}',
  use: {
    baseURL,
    // animacijos išjungtos — stabilūs išdėstymai ir nuotraukos (prefers-reduced-motion palaikomas app'e)
    reducedMotion: 'reduce',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'iphone-se',
      use: { ...devices['Desktop Chrome'], ...touch, viewport: { width: 375, height: 667 } },
    },
    {
      name: 'iphone',
      use: { ...devices['Desktop Chrome'], ...touch, viewport: { width: 390, height: 844 } },
    },
    {
      name: 'iphone-land',
      use: { ...devices['Desktop Chrome'], ...touch, viewport: { width: 844, height: 390 } },
    },
    {
      name: 'ipad-land',
      use: { ...devices['Desktop Chrome'], ...touch, viewport: { width: 1024, height: 768 } },
    },
    {
      name: 'ipad',
      use: { ...devices['Desktop Chrome'], ...touch, viewport: { width: 768, height: 1024 } },
    },
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
    // Safari variklis (iPad) — tik „smoke“ (sąveika + išdėstymas), be nuotraukų palyginimo
    {
      name: 'ipad-safari',
      use: { ...devices['iPad (gen 7) landscape'] },
      grepInvert: /@visual/,
    },
  ],
  webServer: {
    command: 'pnpm dev',
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
