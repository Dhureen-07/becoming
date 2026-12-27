import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
const page = readFileSync('dist/index.html', 'utf8');
const js = readFileSync('dist/app.js', 'utf8');
for (const f of ['app.js', 'form.js', 'exhibit.js','guide.js','retrieve.js','theme.js','studio.js'])
  execFileSync(process.execPath, ['--check', 'dist/' + f]);
const css = readFileSync('dist/style.css','utf8')+readFileSync('dist/paper.css','utf8')+readFileSync('dist/atelier.css','utf8');
for (const [, path] of css.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) {
  assert.ok(existsSync('dist/' + path), path);
}
const chapters = Array.from(page.matchAll(/data-project="(\d+)"/g), (m) => Number(m[1]));
assert.deepEqual(chapters, [0, 1, 4]);
assert.equal(Array.from(page.matchAll(/data-cut=/g)).length, chapters.length);
const identity = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
assert.ok(page.includes('rel="canonical" href="' + identity.url + '"'));
assert.ok(readFileSync('dist/sitemap.xml', 'utf8').includes('<loc>' + identity.url + '</loc>'));
assert.ok(existsSync('dist/assets/cover.jpg'));
const ids = Array.from(page.matchAll(/\bid="([^"]+)"/g), (m) => m[1]);
assert.equal(new Set(ids).size, ids.length);
assert.ok(page.includes('<h1>DHUREEN P</h1>'));
for (const [, url] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (url.startsWith('#')) assert.ok(ids.includes(url.slice(1)), url);
  else if (!url.includes(':')) assert.ok(existsSync('dist/' + url), url);
}
assert.ok(existsSync('dist/assets/knot-compact.webp'));
for (let i = 0; i < 3; i++) {
  assert.ok(existsSync('dist/assets/knot' + i + '.webp'));
  for (let f = 1; f <= 35; f++) assert.ok(existsSync('dist/assets/turn/' + i + '-' + f + '.webp'));
}
for (const id of [51,52,53,54,55,56,57,58,59,63,64,65])
  assert.ok(existsSync('dist/assets/credentials/' + id + '.jpg'));
assert.ok(js.includes('The Living Library'));
for (const name of ['thread-phone','thread0','thread1','thread2','thread3'])
  assert.ok(existsSync('dist/assets/'+name+'.webp'));
assert.ok(page.includes('src="assets/thread0.webp"'));
assert.ok(page.includes('id="network"') && page.includes('id="kind"'));
for (const file of ['app.js','index.html','exhibit.js','style.css','form.js']) {
  assert.doesNotMatch(readFileSync('dist/'+file,'utf8'), /mailto:|PRIVATE KEY|Dhureen-P-Resume\.pdf|github_pat_|ghp_[a-z0-9]{20,}/i);
}
for (const n of readdirSync('dist', { recursive: true }))
  assert.doesNotMatch(n.replaceAll('\\','/'), /\.pdf$|(^|\/)(\.env|\.git|proof|test\.html|axe\.min\.js)/);
console.log(
  'PASS  Script syntax, local links, anchors, name, credentials, rotation assets and deployment hygiene.',
);
