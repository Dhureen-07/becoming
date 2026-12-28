import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const require = createRequire(new URL('../.qa/test.cjs', import.meta.url));
const { chromium } = require('playwright-core');
const Axe = require('@axe-core/playwright').default;
const b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
try {
  for (const width of [1440, 390, 320]) {
    const context = await b.newContext({
      viewport: { width, height: width === 1440 ? 900 : width === 390 ? 844 : 568 },
      colorScheme: 'dark',
      hasTouch: width < 500,
      reducedMotion: width === 320 ? 'reduce' : 'no-preference',
    });
    const p = await context.newPage();
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text().slice(0, 200));
    });
    p.setDefaultTimeout(8000);
    const theme = () => p.getAttribute('html', 'data-theme');
    const audit = async (label) => {
      if (width === 320) return;
      await p.waitForTimeout(660);
      const { violations } = await new Axe({ page: p }).analyze();
      console.log(
        width,
        label,
        violations.map((v) => [v.id, v.nodes[0].target, v.nodes[0].failureSummary.slice(0, 190)]),
      );
      if (violations.length) process.exitCode = 1;
    };
    await p.goto('http://127.0.0.1:8198/');
    assert.equal(await theme(), 'dark');
    await p.emulateMedia({ colorScheme: 'light' });
    await p.waitForSelector('html[data-theme=light]');
    assert.equal(await theme(), 'light');
    await p.selectOption('#lighting', 'dark');
    await p.reload();
    assert.equal(await theme(), 'dark');
    await audit('dark');
    const backgrounds = await p.evaluate(() => [
      ...Array.from(
        document.querySelectorAll('.scene'),
        (el) => getComputedStyle(el).backgroundImage,
      ),
      getComputedStyle(document.querySelector('#study'), '::before').backgroundImage,
    ]);
    assert(
      backgrounds.every((value) => value.includes('rgb(32, 33, 37)')),
      'all stops and study use Obsidian surfaces',
    );
    if (width === 1440) {
      await p.click('.enter');
      await p.waitForSelector('.scene canvas');
      await p.waitForTimeout(1500);
      await p.click('.inspect');
      await p.waitForTimeout(600);
      const top = await p.evaluate(() => scrollY);
      await p.selectOption('#lighting', 'light');
      await p.waitForTimeout(600);
      assert.equal(await p.getAttribute('.inspect', 'aria-pressed'), 'true');
      assert.equal(await p.evaluate(() => scrollY), top);
      await p.selectOption('#lighting', 'dark');
    }
    await p.keyboard.press('Control+k');
    await p.fill('#palette input', 'archive');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(1300);
    assert.equal(new URL(p.url()).hash, '#archive');
    await p.selectOption('#subject', 'Electronics');
    assert.equal(await p.locator('.item').count(), 2);
    await p.selectOption('#kind', 'Participation');
    assert.equal(await p.locator('.item').count(), 0);
    await p.click('#certs button');
    for (const option of await p.locator('#subject option').allTextContents()) {
      if (option === 'All subjects') continue;
      await p.selectOption('#subject', option);
      assert((await p.locator('.item').count()) > 0);
    }
    await p.selectOption('#subject', '');
    await p.click('#layout');
    assert(!(await p.locator('#certs').evaluate((e) => e.classList.contains('wall'))));
    await p.click('#layout');
    if (width === 1440) {
      await p.locator('.item').first().hover();
      assert(
        await p
          .locator('.item')
          .first()
          .evaluate((e) => !!e.style.getPropertyValue('--mx')),
      );
    }
    assert.deepEqual(await p.locator('.item b').allTextContents(), [
      'Datathon 2026',
      'GenAI Powered Data Analytics',
      'Introduction to Internet of Things',
    ]);
    if (width === 390) await p.locator('.item').nth(2).tap();
    else await p.locator('.item').nth(2).click();
    await p.locator('.print img').evaluate((el) => el.decode());
    await audit('credential');
    await p.click('.zoom button');
    assert(await p.locator('.print').evaluate((e) => e.scrollWidth > e.clientWidth));
    await p.click('.zoom button');
    await p.click('[data-origin]');
    assert.match(await p.innerText('#dialogTitle'), /Solar/);
    await p.click('#return');
    assert.match(await p.innerText('#dialogTitle'), /Internet of Things/);
    await p.keyboard.press('Escape');
    assert(
      await p
        .locator('.item')
        .nth(2)
        .evaluate((el) => document.activeElement === el),
    );
    await p.click('#find');
    await p.fill('#palette input', 'Claude');
    await p.keyboard.press('ArrowDown');
    await p.keyboard.press('Enter');
    assert.match(await p.innerText('#dialogTitle'), /Claude/);
    await p.keyboard.press('Escape');
    await p.click('#ask');
    await p.click('#starters button');
    await p.waitForSelector('#messages button');
    await audit('assistant');
    await p.keyboard.press('Escape');
    await p.selectOption('#lighting', 'system');
    assert.equal(await theme(), 'light');
    console.log(width, errors);
    assert.deepEqual(errors, []);
    await p.close();
  }
} finally {
  await b.close();
}
