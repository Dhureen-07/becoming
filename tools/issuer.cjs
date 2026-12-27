// Optional online check. Only URLs published in the gallery are opened.
const { chromium } = require('../.qa/node_modules/playwright-core');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await browser.newPage();
    await p.goto('http://127.0.0.1:8198/');
    await p.click('#more');
    const records = [];
    for (const item of await p.locator('.item').all()) {
      await item.click();
      const link = p.locator('#inside a[href*="coursera.org/verify"]');
      if (await link.count())
        records.push([await p.innerText('#dialogTitle'), await link.getAttribute('href')]);
      await p.keyboard.press('Escape');
    }
    assert.equal(records.length, 6);
    for (const [title, url] of records) {
      assert.equal(new URL(url).origin, 'https://coursera.org');
      const tab = await browser.newPage();
      try {
        const response = await tab.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
        assert(response.ok());
        assert.equal(new URL(tab.url()).hostname, 'www.coursera.org');
        await tab.waitForFunction(
          (title) =>
            document.body.innerText.includes(title) && /dhureen p/i.test(document.body.innerText),
          title,
          { timeout: 13000 },
        );
        console.log('Matched', title);
      } catch {
        console.log('Needs manual verification', title);
        process.exitCode = 1;
      } finally {
        await tab.close();
      }
    }
  } finally {
    await browser.close();
  }
})();
