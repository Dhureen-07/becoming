const { chromium } = require('../.qa/node_modules/playwright-core');
const assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-gpu', '--use-angle=d3d11'],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark' });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text().slice(0, 220));
    });
    await p.addInitScript(() => {
      const proto = WebGL2RenderingContext.prototype,
        clear = proto.clear;
      window.stats = { frames: [], calls: 0 };
      proto.clear = function (mask) {
        if (
          this.canvas.closest('.model') &&
          mask & this.COLOR_BUFFER_BIT &&
          !this.getParameter(this.FRAMEBUFFER_BINDING)
        )
          stats.frames.push(performance.now());
        return clear.call(this, mask);
      };
      for (const key of [
        'drawElements',
        'drawArrays',
        'drawElementsInstanced',
        'drawArraysInstanced',
      ]) {
        const draw = proto[key];
        proto[key] = function (...args) {
          stats.calls++;
          return draw.apply(this, args);
        };
      }
      window.initial = [];
      new MutationObserver(() => {
        if (document.documentElement.dataset.theme && !initial.length)
          initial.push([document.documentElement.dataset.theme, performance.now()]);
      }).observe(document, { subtree: true, attributes: true, attributeFilter: ['data-theme'] });
    });
    await p.goto('http://127.0.0.1:8198/');
    await p.waitForTimeout(950);
    console.log(
      b.version(),
      await p.evaluate(() => ({
        theme: initial,
        paint: performance.getEntriesByType('paint').map((e) => e.startTime),
      })),
    );
    await p.hover('.gate .model');
    await p.waitForSelector('.model canvas', { timeout: 10000 });
    console.log(
      await p.evaluate(() => {
        const gl = document.querySelector('.model canvas').getContext('webgl2');
        return gl.getParameter(
          gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL,
        );
      }),
    );
    for (const i of [0, 1, 2, 3]) {
      await p.evaluate(
        (i) => scrollTo({ top: i ? (i + 0.24) * innerHeight : 0, behavior: 'instant' }),
        i,
      );
      await p.waitForTimeout(900);
      await p.waitForFunction(
        (i) => document.querySelectorAll('.model')[i].querySelector('canvas'),
        i,
      );
      const measure = await p.evaluate(
        async (duration) => {
          const stage = document.querySelector('.stage'),
            begin = performance.now();
          stats.frames = [];
          stats.calls = 0;
          while (performance.now() - begin < duration) {
            const t = await new Promise(requestAnimationFrame);
            stage.dispatchEvent(
              new PointerEvent('pointermove', {
                clientX: innerWidth * (0.5 + 0.39 * Math.sin(t * 0.005)),
                clientY: innerHeight * (0.5 + 0.28 * Math.sin(t * 0.003)),
              }),
            );
          }
          const { frames, calls } = stats;
          const gaps = frames
            .slice(1)
            .map((v, j) => v - frames[j])
            .sort((a, b) => a - b);
          return {
            fps: Math.round((10000 * frames.length) / (performance.now() - begin)) / 10,
            p95ms: Math.round(gaps[Math.floor(gaps.length * 0.95)]),
            callsPerFrame: Math.round(calls / frames.length),
            over33ms: gaps.filter((x) => x > 33.34).length,
          };
        },
        Number(process.argv[2] || 6000),
      );
      console.log(i, measure);
      await p.waitForTimeout(1100);
      const n = await p.evaluate(() => stats.frames.length);
      await p.waitForTimeout(280);
      assert.equal(await p.evaluate(() => stats.frames.length), n, 'idle drawing');
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
