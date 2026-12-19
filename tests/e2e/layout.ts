import { expect, type Page } from '@playwright/test';

/**
 * Bendros išdėstymo patikros (kids-ux.md 2, 8):
 *  - nėra horizontalaus slinkimo;
 *  - joks mygtukas neišlenda už ekrano krašto (`fit` — ir vertikaliai: ekranas be slinkimo);
 *  - mygtukai nepersidengia (> 25 % mažesniojo ploto — pasukti/padidinti „aktyvūs“ leidžiami);
 *  - taikiniai ≥ MIN_TARGET (vaiko ekranuose; tėvų zona — suaugusiems, netikrinama).
 */
export const MIN_TARGET = 56;

type Opts = {
  /** visas turinys telpa ekrane be vertikalaus slinkimo (sesija, lenta, spalvinimas) */
  fit?: boolean;
  /** tikrinti taikinių dydį */
  targets?: boolean;
};

export async function expectGoodLayout(page: Page, { fit = false, targets = true }: Opts = {}) {
  await settle(page);
  // Viskas page.evaluate viduje vykdoma naršyklėje — pagalbinės funkcijos turi būti čia pat
  const issues = await page.evaluate(
    ({ fit: fitY, targets: checkSize, MIN }) => {
      const out: string[] = [];
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const doc = document.scrollingElement ?? document.documentElement;
      if (doc.scrollWidth > vw + 1) {
        out.push(`horizontalus slinkimas: ${doc.scrollWidth} > ${vw}`);
      }
      if (fitY && doc.scrollHeight > vh + 1) {
        out.push(`vertikalus slinkimas: ${doc.scrollHeight} > ${vh}`);
      }
      // oxlint-disable-next-line unicorn/consistent-function-scoping
      const label = (el: Element) =>
        (el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 24) || el.tagName;
      // oxlint-disable-next-line unicorn/consistent-function-scoping
      const visible = (el: Element) => {
        const st = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return st.visibility !== 'hidden' && st.display !== 'none' && r.width > 0 && r.height > 0;
      };
      // Next.js dev indikatorius ir slinkimo konteinerių vidus (lipdukai, spalvos) — ne mūsų tikrinami
      // oxlint-disable-next-line unicorn/consistent-function-scoping
      const inScroller = (el: Element) => {
        let p = el.parentElement;
        while (p && p !== document.body) {
          const st = getComputedStyle(p);
          if (/(auto|scroll)/.test(st.overflowY + st.overflowX)) {
            return true;
          }
          p = p.parentElement;
        }
        return false;
      };
      const els = [...document.querySelectorAll('main button, main [role="button"], main a[href]')]
        .filter(visible)
        .filter((el) => !el.closest('[data-adult]'));
      const boxes = els.map((el) => ({
        el,
        r: el.getBoundingClientRect(),
        scroll: inScroller(el),
      }));
      for (const { el, r, scroll } of boxes) {
        if (!scroll) {
          if (r.left < -1 || r.right > vw + 1) {
            out.push(
              `už krašto (x): „${label(el)}“ ${Math.round(r.left)}..${Math.round(r.right)} / ${vw}`,
            );
          }
          if (fitY && (r.top < -1 || r.bottom > vh + 1)) {
            out.push(
              `už krašto (y): „${label(el)}“ ${Math.round(r.top)}..${Math.round(r.bottom)} / ${vh}`,
            );
          }
        }
        // tekstas neišlenda iš mygtuko (skiemuo „VAR“ kvadratinėje plytelėje — founderis 2026-12-13)
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          if (!n.textContent?.trim()) {
            continue;
          }
          const range = document.createRange();
          range.selectNodeContents(n);
          const t = range.getBoundingClientRect();
          // paslėptas tekstas (`hidden md:block`) — 0×0, ne mūsų rūpestis
          if (t.width === 0 && t.height === 0) {
            continue;
          }
          if (t.left < r.left - 2 || t.right > r.right + 2) {
            out.push(
              `tekstas išlenda: „${label(el)}“ ${Math.round(t.left)}..${Math.round(t.right)} > mygtukas ${Math.round(r.left)}..${Math.round(r.right)}`,
            );
          }
        }
        if (checkSize && (r.width < MIN - 1 || r.height < MIN - 1)) {
          out.push(`per mažas: „${label(el)}“ ${Math.round(r.width)}×${Math.round(r.height)}`);
        }
      }
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i]!;
          const b = boxes[j]!;
          if (a.el.contains(b.el) || b.el.contains(a.el)) {
            continue;
          }
          const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
          const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
          if (w > 0 && h > 0) {
            const small = Math.min(a.r.width * a.r.height, b.r.width * b.r.height);
            if ((w * h) / small > 0.25) {
              out.push(`persidengia: „${label(a.el)}“ ir „${label(b.el)}“`);
            }
          }
        }
      }
      return out;
    },
    { fit, targets, MIN: MIN_TARGET },
  );
  expect(issues, issues.join('\n')).toEqual([]);
}

/** Palaukti, kol klientinė dalis užsikrovė (hidratacija + localStorage). */
export async function ready(page: Page, url: string) {
  if (url.startsWith('/tevams')) {
    await unlockParentZone(page);
  }
  await page.goto(url);
  await page.locator('html[data-hydrated]').waitFor({ timeout: 30_000 });
  await page.locator('main').first().waitFor();
}

/** Palaukti, kol baigsis atsiradimo animacijos (StaggerIn ir pan.) — kitaip matuojam pusiau išaugusius objektus. */
export async function settle(page: Page) {
  await page.waitForTimeout(400);
  await page.waitForFunction(
    () => document.getAnimations().every((a) => a.playState !== 'running'),
    undefined,
    { timeout: 10_000 },
  );
  await page.waitForTimeout(200);
}

/** Tėvų zona atrakinama tik per vartus (`features/parent/unlock.ts`); testams, kurie atidaro ją tiesiai. */
export async function unlockParentZone(page: Page) {
  await page.addInitScript(() => {
    sessionStorage.setItem('parent-unlocked-until', String(Date.now() + 60 * 60 * 1000));
  });
}
