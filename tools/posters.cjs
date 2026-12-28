const { chromium } = require('../.qa/node_modules/playwright-core'),
  sharp = require('../.qa/node_modules/sharp'),
  fs = require('fs');
(async () => {
  let b = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
  try {
    let p = await b.newPage();
    p.on('console', (m) => {
      if (m.type() === 'error') console.log(m.text().slice(0, 220));
    });
    await p.route('http://render.local/**', (r) =>
      r.fulfill(
        r.request().url().endsWith('.js')
          ? { contentType: 'text/javascript', body: fs.readFileSync('dist/studio.js') }
          : { contentType: 'text/html', body: '<canvas></canvas>' },
      ),
    );
    await p.goto('http://render.local/');
    for (let i = 0; i < 4; i++) {
      let result = await p.evaluate(async (i) => {
        let c = document.querySelector('canvas');
        window.art ??= (await import('/studio.js')).studio(c);
        art.draw(i, 0, 0, 1200);
        return c.toDataURL();
      }, i);
      await sharp(Buffer.from(result.split(',')[1], 'base64'))
        .webp({ quality: 90 })
        .toFile('dist/assets/thread' + i + '.webp');
    }
    await sharp('dist/assets/thread0.webp')
      .resize(640)
      .webp({ quality: 86 })
      .toFile('dist/assets/thread-phone.webp');
  } finally {
    await b.close();
  }
})();
