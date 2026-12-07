import assert from 'node:assert/strict';
import { once } from 'node:events';
import { test } from 'node:test';

test('health endpoint responds without a database', async () => {
  const module = await import('./app.mjs').catch(() => ({}));
  assert.equal(typeof module.createApp, 'function', 'starter must export createApp');
  const { createApp } = module;
  const server = createApp().listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: 'ok' });
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});
