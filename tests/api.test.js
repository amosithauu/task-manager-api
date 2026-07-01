/**
 * Basic smoke tests for the Task Manager API.
 * Run the server first (npm start), then run: node tests/api.test.js
 *
 * These use plain Node http requests to avoid extra dependencies.
 */
const http = require('http');

const BASE = 'http://localhost:3000';

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const url = new URL(BASE + path);

    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method,
      headers: { 'Content-Type': 'application/json' }
    };

    const req = http.request(options, (res) => {
      let raw = '';
      res.on('data', (chunk) => (raw += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(raw) });
        } catch (e) {
          resolve({ status: res.statusCode, body: raw });
        }
      });
    });

    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function run() {
  console.log('Running smoke tests against', BASE);

  const list = await request('GET', '/api/tasks');
  console.log('GET /api/tasks ->', list.status, `(${list.body.count} tasks)`);

  const created = await request('POST', '/api/tasks', {
    title: 'Test task from smoke test',
    priority: 'high'
  });
  console.log('POST /api/tasks ->', created.status);

  const id = created.body.id;

  const updated = await request('PUT', `/api/tasks/${id}`, { status: 'completed' });
  console.log(`PUT /api/tasks/${id} ->`, updated.status);

  const deleted = await request('DELETE', `/api/tasks/${id}`);
  console.log(`DELETE /api/tasks/${id} ->`, deleted.status);

  console.log('Smoke tests finished.');
}

run().catch((err) => {
  console.error('Test run failed. Is the server running? (npm start)');
  console.error(err.message);
});
