import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
process.env.OPENAI_API_KEY = 'test-only';
process.env.BECOMING_MODEL = 'test';
const { answer } = await import('../tools/assistant.mjs');
let result;
global.fetch = async () => ({
  json: async () => ({ choices: [{ message: { content: JSON.stringify(result) } }] }),
});
async function run(question, expected) {
  const req = Readable.from([JSON.stringify({ question })]);
  req.method = 'POST';
  req.headers = { 'content-type': 'application/json', origin: 'http://127.0.0.1:8198' };
  let status;
  await answer(req, {
    writeHead(code) {
      status = code;
    },
    end() {},
  });
  assert.equal(status, expected);
}
result = { answer: 'Example', sources: ['work-0'] };
await run('KAAVAL OCR', 200);
result.sources = ['bogus'];
await run('KAAVAL', 502);
result.sources = [];
await run('Explain a transistor', 200);
await run('x'.repeat(610), 400);
for (let i = 0; i < 4; i++) await run('test', 200);
await run('test', 429);
console.log('PASS mocked assistant schema, citation rejection, length and throttling');
