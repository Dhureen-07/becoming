// Export an existing Sites checkout into a NEW temporary directory only.
import { readFileSync, mkdirSync, writeFileSync, readdirSync, copyFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import assert from 'node:assert/strict';
const [, , source, target] = process.argv;
assert(source && target, 'Usage: node tools/public-export.mjs SOURCE_ROOT NEW_EXPORT_ROOT');
const input = resolve(source, 'dist');
const output = resolve(target, 'dist');
const live = 'https://dhureen-p.workspace-068979.chatgpt.site/';
const allowed = JSON.parse(readFileSync(new URL('../docs/release.json', import.meta.url))).files;
const reviewedAdditions = new Set(['assets/gate.avif','assets/bricolage.woff2','assets/bricolage.txt','assets/three.txt','assets/fiber.webp','assets/thread-phone.webp','assets/thread0.webp','assets/thread1.webp','assets/thread2.webp','assets/thread3.webp','paper.css','atelier.css','theme.js','studio.js','guide.js','retrieve.js','assistant.json','evidence.json']);
for (const id of [63, 64, 65]) reviewedAdditions.add('assets/credentials/' + id + '.jpg');
mkdirSync(target);
mkdirSync(output);
function visit(dir) {
  for (const entry of readdirSync(join(input, dir), { withFileTypes:true })) {
    const path = dir + entry.name;
    assert(!entry.isSymbolicLink(), 'Unexpected symlink');
    if(entry.isDirectory()) {
      mkdirSync(join(output,path));
      visit(path+'/');
      continue;
    }
    if(path === 'Dhureen-P-Resume.pdf') continue;
    assert(entry.isFile() && (Object.hasOwn(allowed,path) || reviewedAdditions.has(path)), 'Review new file before export: '+path);
    const from = join(input,path), to = join(output,path);
    if(!/\.(js|html|txt|css|svg|xml)$/.test(path)) {
      copyFileSync(from,to);
      continue;
    }
    let text=readFileSync(from,'utf8');
    if(path==='app.js'||path==='index.html') {
      text=text.replaceAll('href="Dhureen-P-Resume.pdf" download','href="'+live+'#recruiter"')
        .replaceAll('Download résumé','View résumé')
        .replace(/href="mailto:[^"]+">[^<]+<\/a>/g,'href="'+live+'#contact">Contact Dhureen</a>');
    }
    assert(!/mailto:|[\w.+-]+@[\w.-]+\.[a-z]{2,}|PRIVATE KEY|Dhureen-P-Resume.pdf/i.test(text), 'Review '+path);
    writeFileSync(to,text);
  }
}
visit('');
