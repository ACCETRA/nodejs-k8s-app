const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../app');

let server, base;
before(() => new Promise((r) => { server = app.listen(0, () => { base = `http://127.0.0.1:${server.address().port}`; r(); }); }));
after(() => server.close());

test('/health reports healthy JSON', async () => {
  const res = await fetch(`${base}/health`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.strictEqual(body.status, 'healthy');
  assert.ok(body.hostname);
});

test('home page counts each visit', async () => {
  const first = await (await fetch(base)).text();
  const second = await (await fetch(base)).text();
  const count = (html) => Number(html.match(/Visitor Count:.*?badge">(\d+)/s)[1]);
  assert.strictEqual(count(second), count(first) + 1);
});
