// Optional browser QA. Install the two dev-only modules under .qa (see README).
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const require = createRequire(new URL('../.qa/test.cjs', import.meta.url));
const { chromium } = require('playwright-core');
const Axe = require('@axe-core/playwright').default;
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
const base = 'http://127.0.0.1:8198/';
const errors = [];
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [320, 568],
    [768, 1024],
    [844, 390],
    [1920, 800],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: width === 320 ? 'reduce' : 'no-preference',
      hasTouch: width < 900,
    });
    const p = await context.newPage();
    p.setDefaultTimeout(6000);
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    if (width === 320)
      await p.addInitScript(() =>
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw Error('disabled');
          },
        }),
      );
    if (width === 768)
      await p.addInitScript(() => {
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...opts) {
          return type === 'webgl2' ? null : original.call(this, type, ...opts);
        };
      });
    await p.goto(base);
    await p.evaluate(() => document.fonts.ready);
    const at = (s, n = 0) => p.locator(s).nth(n);
    const click = (s, n) => at(s, n).click();
    const escape = () => p.keyboard.press('Escape');
    const check = async (s, match) => assert.match(await at(s).innerText(), match);
    const shot = (name) => p.screenshot({ path: '.qa/' + width + name + '.jpg' });
    const audit = async (name) => {
      const { violations } = await new Axe({ page: p }).analyze();
      console.log(
        width,
        name,
        violations.map((v) => [v.id, v.nodes[0].target, v.nodes.length]),
      );
      if (violations.length) errors.push(name + ' ' + violations.map((v) => v.id));
    };
    await shot('entry');
    if (width === 390 || width === 1440) {
      await click('#ask');
      await click('#starters button');
      await p.waitForSelector('#messages button');
      await check('#messages', /KAAVAL/);
      await click('#messages button');
      await check('#dialogTitle', /KAAVAL/);
      await escape();
      await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await p.waitForTimeout(600);
    }
    assert(
      await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      String(width),
    );
    if (width === 1440 || width === 390) await audit('entry');
    if (width === 1440) {
      await at('.enter').press('Enter');
      await p.waitForSelector('.scene button:focus');
      for (const n of [2, 1, 0]) {
        await click('[data-cut]', n);
        await p.waitForTimeout(1550);
        assert.equal(await at('.scene', n).evaluate((e) => e.inert), false);
      }
      await click('.scene button');
      await escape();
      await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await p.waitForTimeout(800);
    }
    if (await at('#menu').isVisible()) {
      await click('#menu');
      await escape();
      assert(await at('#menu').evaluate((e) => document.activeElement === e));
    }
    if (width === 390) {
      await click('#menu');
      await at('nav button').tap();
      await check('#dialogTitle', /DHUREEN/);
      await escape();
      assert(await at('#menu').evaluate((e) => document.activeElement === e));
    }
    await click('.recruit');
    await shot('hire');
    await click('dialog .jump');
    await click('#return');
    await check('#dialogTitle', /DHUREEN/);
    await escape();
    assert(await at('.recruit').evaluate((e) => document.activeElement === e));
    if (width === 1440 || width === 320) {
      for (let i = 0; i < 9; i++) {
        await click('.project', i);
        for (let j = 0; j < 3; j++) await click('.steps button', j);
        if (i === 0) {
          await shot('case');
          if (width === 1440) await audit('case');
        }
        await escape();
      }
      await check('#progress', /9 \/ 9/);
      if (width === 1440) {
        await p.reload();
        await check('#progress', /9 \/ 9/);
      }
      await click('#log');
      await click('#reset');
      await escape();
      await check('#progress', /0 \/ 9/);
      for (let i = 0; i < 6; i++) await click('#map button', i);
      await check('#evidence', /Research/);
      await click('#more');
      assert.equal(await p.locator('.item').count(), 12);
      for (let i = 0; i < 12; i++) {
        await click('.item', i);
        if (i < 9) await at('dialog img').evaluate((img) => img.decode());
        await escape();
      }
      await at('#kind').selectOption('Participation');
      assert.equal(await p.locator('.item').count(), 2);
      assert(!(await at('#more').isVisible()));
      await at('#kind').selectOption('');
      for (let i = 0; i < 3; i++) await click('summary', i);
    }
    await click('#switches button', 0);
    await check('#network', /Running/);
    await click('#switches button', 1);
    await check('#network', /Blocked/);
    await click('#backup');
    await check('#network', /Open/);
    await click('#switches button', 2);
    await check('#network', /Blocked/);
    for (let i = 0; i < 3; i++) await click('#network button', i);
    await at('#lab').evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
    await p.waitForTimeout(400);
    await shot('lab');
    await click('[data-step]', 1);
    await check('#material', /Cobalt/);
    await click('[data-step]', 1);
    await check('#material', /Citrine/);
    await click('[data-step]', 1);
    await check('#material', /Ember/);
    const handle = at('.turntable,#sculpture:not([hidden])');
    await handle.press('ArrowRight');
    await handle.press('Home');
    if (width === 390) {
      const box = await handle.boundingBox();
      const cdp = await context.newCDPSession(p);
      for (const [type, dx] of [
        ['touchStart', 0],
        ['touchMove', 55],
        ['touchEnd', 0],
      ]) {
        await cdp.send('Input.dispatchTouchEvent', {
          type,
          touchPoints:
            type === 'touchEnd' ? [] : [{ x: box.x + 90 + dx, y: box.y + box.height / 2 }],
        });
      }
      await p.waitForFunction(
        () => document.querySelector('.turntable').getAttribute('aria-valuenow') !== '0',
      );
    }
    if ([768, 320, 390].includes(width)) assert(await at('.turntable').isVisible());
    console.log('PASS', width, await handle.getAttribute('id'));
    await context.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
