import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire(new URL('../.qa/test.cjs', import.meta.url));
const { chromium } = require('playwright-core');
const data = readFileSync('tools/questions.txt', 'utf8').trim().split(/\r?\n/);
const records = JSON.parse(readFileSync('dist/evidence.json'));
const b = await chromium.launch({ channel: 'chrome' });
try {
  for (const width of [1440, 390]) {
    const p = await b.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
    await p.goto('http://127.0.0.1:8198/');
    await p.click('#ask');
    await p.waitForSelector('#mode:has-text("·")');
    if (!/Local/.test(await p.innerText('#mode'))) throw Error('Offline test only');
    let times = [],
      passed = 0,
      links = 0,
      cited = 0,
      errors = 0;
    for (const line of data) {
      const [id, term, q, prior] = line.split('|');
      const ask = async (q) =>
        p.evaluate(async (q) => {
          const f = document.querySelector('#question'),
            m = document.querySelector('#messages');
          m.replaceChildren();
          f.querySelector('input').value = q;
          const start = performance.now();
          f.requestSubmit();
          while (
            f.querySelector('button').textContent === 'Stop' &&
            performance.now() - start < 4000
          )
            await new Promise((r) => setTimeout(r, 5));
          return [
            Array.from(m.children)
              .slice(1)
              .map((e) => e.textContent)
              .join(' '),
            m.querySelector('button')?.textContent,
            performance.now() - start,
          ];
        }, q);
      if (prior) await ask(prior);
      const [answer, link, time] = await ask(q);
      times.push(time);
      if (!answer || answer.includes('Service unavailable')) errors++;
      const record = records.find((r) => r.id === id);
      const correct = id === '-' ? !link : record && link === record.name + ' ↗';
      if (link) links++;
      if (link && correct) cited++;
      if (correct && answer.toLowerCase().includes(term.toLowerCase())) passed++;
      else if (width === 1440) console.log('Miss', q, link);
    }
    times.sort((a, b) => a - b);
    console.log({
      width,
      total: data.length,
      passed,
      links,
      cited,
      errors,
      median: times[Math.ceil(times.length * 0.5) - 1],
      p95: times[Math.ceil(times.length * 0.95) - 1],
    });
    if (passed / data.length < 0.95) process.exitCode = 1;
    await p.close();
  }
} finally {
  await b.close();
}
