import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const require = createRequire(new URL('../.qa/test.cjs', import.meta.url));
const { chromium } = require('playwright-core');
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [320, 568],
  ]) {
    const p = await browser.newPage({ viewport: { width, height } });
    const errors = [];
    await p.addInitScript(() => {
      window.draws = 0;
      const original = WebGL2RenderingContext.prototype.clear;
      WebGL2RenderingContext.prototype.clear = function (mask) {
        if (this.canvas.closest('.scene') && !this.getParameter(this.FRAMEBUFFER_BINDING))
          window.draws++;
        return original.call(this, mask);
      };
    });
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text().slice(0, 100));
    });
    p.setDefaultTimeout(10000);
    await p.goto('http://127.0.0.1:8198/');
    await p.click('.enter');
    await p.waitForSelector('.scene canvas');
    for (const i of [0, 1, 2]) {
      if (i) await p.locator('[data-cut]').nth(i).click();
      const button = p.locator('.inspect').nth(i);
      await p.waitForTimeout(1700);
      await button.click();
      await p.waitForTimeout(980);
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      await p.screenshot({ path: '.qa/' + width + '-inspect' + i + '.jpg' });
      await button.click();
      assert.equal(await button.getAttribute('aria-pressed'), 'false');
    }
    const result = await p.evaluate(async () => {
      const frames = [];
      window.draws = 0;
      const begin = performance.now();
      while (performance.now() - begin < 2600) {
        const t = await new Promise(requestAnimationFrame);
        document
          .querySelector('.stage')
          .dispatchEvent(
            new PointerEvent('pointermove', {
              clientX: innerWidth * (0.5 + 0.35 * Math.sin(t * 0.005)),
              clientY: innerHeight * 0.5,
            }),
          );
        frames.push(t);
      }
      return {
        drawsPerSecond: Math.round((window.draws * 1000) / (performance.now() - begin)),
        fps: Math.round((1000 * (frames.length - 1)) / (frames.at(-1) - frames[0])),
        samples: frames.length,
      };
    });
    console.log(width, result, errors);
    assert.deepEqual(errors, []);
    if (width !== 320) {
      await p.emulateMedia({ reducedMotion: 'reduce' });
      let n = 0;
      for (const record of JSON.parse(readFileSync('dist/evidence.json'))) {
        await p.click('#ask');
        await p.fill('#question input', record.name);
        await p.press('#question input', 'Enter');
        const btn = p.locator('#messages button').last();
        assert.equal(await btn.innerText(), record.name + ' ↗');
        await btn.click();
        if (record.id.includes('-')) {
          assert.equal(await p.innerText('#dialogTitle'), record.name);
          await p.keyboard.press('Escape');
        } else {
          assert.equal(new URL(p.url()).hash, '#' + record.id);
          if (record.id === 'leadership')
            assert(await p.locator('#leadership').evaluate((e) => e.open));
        }
        n++;
      }
      console.log(width, n, 'destinations opened');
    }
    await p.close();
  }
} finally {
  await browser.close();
}
