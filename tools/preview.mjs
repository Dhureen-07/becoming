import { enabled, answer } from './assistant.mjs';
import { createServer } from 'node:http';
import { createReadStream, readdirSync, lstatSync } from 'node:fs';
import { extname, sep } from 'node:path';
import { createGzip } from 'node:zlib';

const mime = {
  '.json': 'application/json',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.txt': 'text/plain',
};
const files = new Set(readdirSync('dist', { recursive: true }).map((f) => f.split(sep).join('/')));
createServer((req, res) => {
  const path = req.url.split('?')[0].slice(1) || 'index.html';
  if (path === 'api/ask') return answer(req, res);
  if (path === 'assistant.json') {
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ enabled }));
  }
  const type = mime[extname(path)];
  if (
    !type ||
    !files.has(path) ||
    !lstatSync('dist/' + path, { throwIfNoEntry: false })?.isFile()
  ) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader('Content-Type', type);
  res.setHeader('Vary', 'Accept-Encoding');
  const stream = createReadStream('dist/' + path);
  stream.on('error', () => res.destroy());
  if (type.startsWith('text/') && /\bgzip\b/.test(req.headers['accept-encoding'])) {
    res.setHeader('Content-Encoding', 'gzip');
    stream.pipe(createGzip()).pipe(res);
  } else stream.pipe(res);
}).listen(8198, '127.0.0.1', () => console.log('http://127.0.0.1:8198/'));
