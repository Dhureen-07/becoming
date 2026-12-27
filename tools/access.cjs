const { chromium } = require('../.qa/node_modules/playwright-core');
const assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({
    channel: 'chrome',
    args: ['--force-renderer-accessibility=complete', '--enable-gpu', '--use-angle=d3d11'],
  });
  try {
    for (const width of [1440, 390]) {
      const p = await b.newPage({
        viewport: { width, height: 850 },
        reducedMotion: 'reduce',
        colorScheme: width === 390 ? 'dark' : 'light',
      });
      const session = await p.context().newCDPSession(p);
      await session.send('Accessibility.enable');
      await p.goto('http://127.0.0.1:8198/');
      await p.evaluate(() => document.fonts.ready);
      const key = (k) => p.keyboard.press(k);
      async function tree() {
        const { nodes } = await session.send('Accessibility.getFullAXTree');
        const exposed = nodes.filter(
          (n) =>
            !n.ignored &&
            ['button', 'link', 'combobox', 'slider', 'textbox', 'searchbox', 'checkbox'].includes(
              n.role.value,
            ),
        );
        const unnamed = exposed.filter((n) => !n.name?.value);
        assert.deepEqual(
          unnamed.map((n) => n.role.value),
          [],
        );
        return exposed;
      }
      const all = await tree();
      const sections = new Set();
      let count = 0;
      for (; count < 160; count++) {
        await key('Tab');
        const [id, section, blocked] = await p.evaluate(() => {
          const el = document.activeElement;
          return [
            el.id,
            el.closest('section,footer')?.id,
            Boolean(el.closest('[inert], [aria-hidden="true"]')),
          ];
        });
        assert.equal(blocked, false);
        if (section) sections.add(section);
        if (id === 'ask') break;
      }
      console.log(width, all.length, 'named controls,', count + 1, 'tabs', Array.from(sections));
      for (const s of ['home', 'work', 'lab', 'study', 'skills', 'archive', 'about', 'contact'])
        assert(sections.has(s), s);
      assert(count < 160);
      await key('Enter');
      await tree();
      await p.keyboard.type('KAAVAL');
      await key('Enter');
      await p.waitForSelector('#messages button');
      await tree();
      await key('Escape');
      assert.equal(await p.evaluate(() => document.activeElement.id), 'ask');
      for (const [term, title] of [
        ['Claude 101', 'Claude 101'],
        ['Solar monitoring', 'Solar monitoring'],
        ['Recruiter view', 'DHUREEN P'],
      ]) {
        await key('Control+k');
        await p.fill('#palette input', term);
        await tree();
        await key('ArrowDown');
        await key('Enter');
        await p.waitForSelector('#detail[open]');
        assert.match(await p.innerText('#dialogTitle'), new RegExp(title, 'i'));
        await tree();
        await key('Escape');
      }
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
