import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

test('health endpoint reports the API as ready', async () => {
  const app = createApp();
  const server = app.listen(0);
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: 'ok', service: 'all-in-api' });
  } finally {
    server.closeAllConnections();
    server.close();
  }
});

test('workspace endpoints require authentication', async () => {
  const app = createApp();
  const server = app.listen(0);
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/workspace`);
    assert.equal(response.status, 401);
    assert.deepEqual(await response.json(), { error: 'Authentication required.' });
  } finally {
    server.closeAllConnections();
    server.close();
  }
});

test('registration rejects weak passwords before writing account data', async () => {
  const app = createApp();
  const server = app.listen(0);
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/auth/register`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: 'Test User', email: 'test@example.com', password: 'short' })
    });
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error, 'Invalid request.');
  } finally {
    server.closeAllConnections();
    server.close();
  }
});
