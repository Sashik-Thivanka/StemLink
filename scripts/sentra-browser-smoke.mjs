import { chromium } from 'playwright';

const BASE = 'http://127.0.0.1:4173/StemLink/';

function progressFor(step) {
  const base = {
    rateOfReaction: {
      introDone: true,
      introStep: 3,
      currentFactor: 'SA',
      factorStatus: { SA: 'in_progress', TEMP: 'not_started', CONC: 'not_started', CAT: 'not_started' },
      lessonStep: step,
      totalFactorSteps: 7,
      completedFactorSteps: 0,
      safetyAcked: true,
      setupItems: {},
      hydrationState: 0,
      selectedVariable: null,
      tableRows: 0,
      checkAnswers: 0,
    },
    metalReactivity: { opened: false },
  };
  if (step === 'setup') {
    base.rateOfReaction.setupItems = {};
  }
  return base;
}

async function overflow(page) {
  return page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  }));
}

async function lessonPage(browser, step, extra) {
  const payload = progressFor(step);
  if (extra) Object.assign(payload.rateOfReaction, extra);
  const context = await browser.newContext({ viewport: { width: 360, height: 740 } });
  await context.addInitScript((p) => {
    localStorage.setItem('stemlink.progress.v1', JSON.stringify(p));
  }, payload);
  const page = await context.newPage();
  await page.goto(`${BASE}#/rate-of-reaction`, { waitUntil: 'domcontentloaded' });
  return { page, context };
}

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 360, height: 740 } });
  const out = [];

  await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
  out.push({ screen: 'home', ...await overflow(page) });

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  out.push({
    screen: 'home-footer-vs-nav',
    ...(await page.evaluate(() => {
      const nav = document.querySelector('.m3-nav-bar');
      const footerLink = document.querySelector('.shell-footer a');
      if (!nav || !footerLink) return { error: 'missing elements' };
      const nr = nav.getBoundingClientRect();
      const fr = footerLink.getBoundingClientRect();
      return {
        navOverlapsFooterLink: fr.bottom > nr.top && fr.top < nr.bottom,
        footerLinkTop: Math.round(fr.top),
        navTop: Math.round(nr.top),
        viewportHeight: window.innerHeight,
      };
    })),
  });

  const openCtx = await lessonPage(browser, 'open');
  const lessonOpen = openCtx.page;
  const tabOrder = [];
  for (let i = 0; i < 10; i++) {
    await lessonOpen.keyboard.press('Tab');
    tabOrder.push(
      await lessonOpen.evaluate(() => {
        const el = document.activeElement;
        if (!el) return null;
        return {
          tag: el.tagName,
          class: (el.className || '').toString().slice(0, 60),
          text: (el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 50),
          aria: el.getAttribute('aria-label'),
        };
      }),
    );
  }
  out.push({ screen: 'lesson-open-tab-order', tabOrder });
  await openCtx.context.close();

  const setupCtx = await lessonPage(browser, 'setup');
  const setupPage = setupCtx.page;
  const chip = setupPage.locator('.dispense-chip').first();
  await chip.click();
  const addedAfterClick = await setupPage.locator('.dispense-chip--done').count();
  const second = setupPage.locator('.dispense-chip').nth(1);
  await second.focus();
  await setupPage.keyboard.press('Space');
  const addedAfterSpace = await setupPage.locator('.dispense-chip--done').count();
  out.push({ screen: 'setup-dispense', addedAfterClick, addedAfterSpace });
  await setupCtx.context.close();

  const siCtx = await browser.newContext({ viewport: { width: 360, height: 740 } });
  await siCtx.addInitScript(() => {
    localStorage.setItem(
      'stemlink.settings.v1',
      JSON.stringify({ locale: 'si', reduceMotion: true }),
    );
    localStorage.setItem(
      'stemlink.progress.v1',
      JSON.stringify({
        rateOfReaction: {
          introDone: true,
          introStep: 3,
          currentFactor: 'SA',
          factorStatus: { SA: 'in_progress', TEMP: 'not_started', CONC: 'not_started', CAT: 'not_started' },
          lessonStep: 'aim',
          totalFactorSteps: 7,
          completedFactorSteps: 0,
          safetyAcked: true,
          setupItems: {},
          hydrationState: 0,
          selectedVariable: null,
          tableRows: 0,
          checkAnswers: 0,
        },
        metalReactivity: { opened: false },
      }),
    );
  });
  const siPage = await siCtx.newPage();
  await siPage.goto(`${BASE}#/rate-of-reaction`, { waitUntil: 'domcontentloaded' });
  out.push({
    screen: 'locale-si',
    lang: await siPage.evaluate(() => document.documentElement.lang),
    title: await siPage.locator('h1').first().textContent(),
    factorChip: await siPage.locator('.lesson-lang-chip').textContent(),
    hasNotoSinhala: await siPage.evaluate(() =>
      getComputedStyle(document.body).fontFamily.includes('Noto Sans Sinhala'),
    ),
  });
  await siCtx.close();

  const taCtx = await browser.newContext({ viewport: { width: 360, height: 740 } });
  await taCtx.addInitScript(() => {
    localStorage.setItem(
      'stemlink.settings.v1',
      JSON.stringify({ locale: 'ta', reduceMotion: true }),
    );
    localStorage.setItem(
      'stemlink.progress.v1',
      JSON.stringify({
        rateOfReaction: {
          introDone: true,
          introStep: 3,
          currentFactor: 'SA',
          factorStatus: { SA: 'in_progress', TEMP: 'not_started', CONC: 'not_started', CAT: 'not_started' },
          lessonStep: 'aim',
          totalFactorSteps: 7,
          completedFactorSteps: 0,
          safetyAcked: true,
          setupItems: {},
          hydrationState: 0,
          selectedVariable: null,
          tableRows: 0,
          checkAnswers: 0,
        },
        metalReactivity: { opened: false },
      }),
    );
  });
  const taPage = await taCtx.newPage();
  await taPage.goto(`${BASE}#/rate-of-reaction`, { waitUntil: 'domcontentloaded' });
  out.push({
    screen: 'locale-ta',
    lang: await taPage.evaluate(() => document.documentElement.lang),
    title: await taPage.locator('h1').first().textContent(),
    factorChip: await taPage.locator('.lesson-lang-chip').textContent(),
  });
  await taCtx.close();

  await page.goto(`${BASE}#/`, { waitUntil: 'networkidle' });
  const youNav = page.locator('.m3-nav-item', { hasText: 'You' });
  out.push({
    screen: 'nav-you',
    hasPersonIconPath: await youNav.locator('path[d*="a8 8"]').count(),
  });

  const fracs = [];
  for (const step of ['hydration', 'setup', 'variable', 'run', 'record']) {
    const extra =
      step === 'variable' || step === 'run' || step === 'record'
        ? {
            setupItems: { solid: true, acid: true, timer: true },
            selectedVariable: 'x',
          }
        : undefined;
    const ctx = await lessonPage(browser, step, extra);
    fracs.push({
      step,
      label: await ctx.page.locator('.lesson-step-chip').first().textContent(),
    });
    await ctx.context.close();
  }
  out.push({ screen: 'duplicate-step-labels', fracs });

  console.log(JSON.stringify(out, null, 2));
  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});