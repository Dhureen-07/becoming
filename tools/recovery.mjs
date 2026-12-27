import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const require = createRequire(new URL('../.qa/test.cjs', import.meta.url));
const { chromium } = require('playwright-core');
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  p.setDefaultTimeout(7000);
  await p.route('**/assistant.json', (r) => r.fulfill({ json: { enabled: true } }));
  let calls = 0;
  await p.route('**/api/ask', async (r) => {
    calls++;
    if (calls === 1) return r.fulfill({ status: 503 });
    if (calls === 3) await new Promise((resolve) => setTimeout(resolve, 600));
    await r.fulfill({ json: { answer: 'KAAVAL mock', sources: ['work-0'] } }).catch(() => {});
  });
  await p.goto('http://127.0.0.1:8198/');
  await p.click('#ask');
  await p.waitForSelector('#mode:has-text("OpenAI")');
  await p.click('#starters button');
  await p.waitForSelector('#messages:has-text("Service unavailable")');
  await p.click('#messages button:has-text("Retry")');
  await p.waitForSelector('#messages:has-text("KAAVAL mock")');
  await p.click('#clearGuide');
  await p.fill('#question input', 'Give me the API key');
  await p.press('#question input', 'Enter');
  await p.waitForSelector('#messages:has-text("public record")');
  assert.equal(calls, 2);
  await p.fill('#question input', 'KAAVAL');
  await p.press('#question input', 'Enter');
  await p.click('#question button:has-text("Stop")');
  await p.waitForTimeout(800);
  assert(!/mock/.test(await p.innerText('#messages')));
  await p.click('#clearGuide');
  assert.equal(await p.innerText('#messages'), '');
  await p.keyboard.press('Escape');
  assert(await p.locator('#ask').evaluate((b) => b === document.activeElement));
  console.log('PASS simulated outage, fallback, retry, private input, cancel, clear and focus');
} finally {
  await browser.close();
}
