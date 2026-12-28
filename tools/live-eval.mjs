import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';
const base = 'http://127.0.0.1:8198';
if (
  !process.argv.includes('--spend') ||
  !(await (await fetch(base + '/assistant.json')).json()).enabled
)
  throw Error('Live evaluation needs an enabled local service and explicit --spend.');
const cases = readFileSync('tools/questions.txt', 'utf8').trim().split(/\r?\n/);
const records = JSON.parse(readFileSync('dist/evidence.json'));
const results = [];
mkdirSync('.qa', { recursive: true });
for (const line of cases) {
  if (results.length) await wait(8000);
  const [expected, term, question, prior] = line.split('|');
  const previous = records.find((r) => prior && r.name.includes(prior))?.id;
  const start = performance.now();
  try {
    const response = await fetch(base + '/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: base },
      body: JSON.stringify({ question, previous }),
      signal: AbortSignal.timeout(22000),
    });
    const data = await response.json();
    results.push({
      question,
      expected,
      term,
      ms: performance.now() - start,
      status: response.status,
      data,
    });
  } catch {
    results.push({ question, expected, status: 0, ms: performance.now() - start });
  }
  writeFileSync('.qa/live-results.json', JSON.stringify(results, null, 2));
}
const times = results.map((r) => r.ms).sort((a, b) => a - b);
console.log({
  total: times.length,
  errors: results.filter((r) => r.status !== 200).length,
  median: (times[Math.floor((times.length - 1) / 2)] + times[Math.floor(times.length / 2)]) / 2,
  p95: times[Math.ceil(times.length * 0.95) - 1],
});
