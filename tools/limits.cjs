const { chromium } = require('../.qa/node_modules/playwright-core'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({
    channel: 'chrome',
    args: ['--mute-audio', '--enable-unsafe-swiftshader'],
  });
  try {
    let p = await b.newPage({ viewport: { width: 1280, height: 800 } });
    p.setDefaultTimeout(7000);
    let s = await p.context().newCDPSession(p);
    await s.send('Network.enable');
    await s.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 150,
      downloadThroughput: 200000,
      uploadThroughput: 80000,
    });
    await p.goto('http://127.0.0.1:8198/#recruiter', { waitUntil: 'domcontentloaded' });
    assert(await p.locator('#openarchive').isVisible());
    await p.keyboard.press('Escape');
    await p.click('#sound');
    await p.waitForSelector('#sound[aria-pressed=true]');
    await p.click('nav a[href="#work"]');
    await p.waitForTimeout(1900);
    await p.click('#mute');
    assert.equal(await p.locator('#sound').getAttribute('aria-pressed'), 'false');
    await p.evaluate(() =>
      document.getElementById('study').scrollIntoView({ behavior: 'instant' }),
    );
    await p.waitForSelector('#sculpture:visible');
    await p.evaluate(() => {
      window.lose = document
        .querySelector('#sculpture')
        .getContext('webgl2')
        .getExtension('WEBGL_lose_context');
      lose.loseContext();
    });
    await p.waitForSelector('#poster:visible');
    await p.waitForTimeout(400);
    await p.evaluate(() => lose.restoreContext());
    await p.waitForSelector('#sculpture:visible');
    console.log('PASS slow network recruiter, sound, Work, context recovery');
  } finally {
    await b.close();
  }
})();
