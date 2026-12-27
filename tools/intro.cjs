const { chromium } = require('../.qa/node_modules/playwright-core');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage();
    await page.goto('http://127.0.0.1:8198/');
    await page.evaluate(() => document.fonts.ready);
    assert.match(await page.innerText('.mast p'), /Somewhere between neural networks/);
    for (const [width, height] of [
      [320, 568], [360, 640], [375, 667], [360, 720], [360, 740], [360, 800],
      [375, 812], [390, 844], [412, 915], [430, 932], [600, 800], [768, 1024], [820, 1180],
    ]) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(500);
      const gap = await page.evaluate(() => {
        const rect = (selector) => document.querySelector(selector).getBoundingClientRect();
        return rect('.gate').top - rect('.choices').bottom;
      });
      console.log(width, height, Math.round(gap));
      assert(gap >= 8, 'Insufficient clearance above the arch at ' + width + '×' + height);
    }
  } finally {
    await browser.close();
  }
})();
