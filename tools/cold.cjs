const { chromium } = require('../.qa/node_modules/playwright-core');
const assert = require('node:assert/strict');
(async () => {
  for (const preference of ['system', 'dark', 'light']) {
    const expected = preference === 'system' ? 'dark' : preference;
    const origin = 'http://127.0.0.1:8198';
    const browser = await chromium.launch({
      channel: 'chrome',
      args: ['--enable-gpu', '--use-angle=d3d11'],
    });
    try {
      const mobile = process.argv.includes('--mobile');
      const context = await browser.newContext({
        ...(mobile && { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3 }),
        colorScheme: preference === 'dark' ? 'light' : 'dark',
        storageState: {
          cookies: [],
          origins: [{ origin, localStorage: [{ name: 'dp.theme', value: preference }] }],
        },
      });
      const page = await context.newPage();
      const session = await context.newCDPSession(page);
      await session.send('Network.enable');
      await session.send('Network.setCacheDisabled', { cacheDisabled: true });
      await session.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 120,
        downloadThroughput: 240000,
        uploadThroughput: 80000,
      });
      await page.addInitScript(() => {
        window.paintHistory = [];
        const observer = new MutationObserver(() => {
          if (document.documentElement?.dataset.theme && paintHistory.length === 0)
            paintHistory.push({
              theme: document.documentElement.dataset.theme,
              at: performance.now(),
              body: !!document.body,
            });
        });
        observer.observe(document, {
          attributes: true,
          subtree: true,
          attributeFilter: ['data-theme'],
        });
        requestAnimationFrame(function capture() {
          if (document.body)
            paintHistory.push({
              theme: document.documentElement.dataset.theme,
              bg: getComputedStyle(document.body).backgroundColor,
            });
          if (paintHistory.length < 12) requestAnimationFrame(capture);
        });
      });
      await page.goto(origin, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => paintHistory.length >= 12);
      const frames = await page.evaluate(() => paintHistory);
      assert.equal(frames[0].body, false);
      assert(frames.every((f) => f.theme === expected));
      assert(
        frames
          .slice(1)
          .every((f) => f.bg === (expected === 'dark' ? 'rgb(21, 22, 25)' : 'rgb(250, 247, 239)')),
      );
      console.log(preference, frames[0], frames.length - 1, 'consistent body frames');
    } finally {
      await browser.close();
    }
  }
})();
