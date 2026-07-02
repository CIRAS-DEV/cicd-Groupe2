// frontend/test/server.test.js
// -----------------------------------------------------------------------------
// Deux scénarios sont testés :
//   1) /health répond toujours 200 (utilisé par les orchestrateurs/pipelines).
//   2) / va bien chercher la donnée auprès du backend et l'affiche. Pour ne
//      pas dépendre d'un vrai backend pendant les tests, on démarre un faux
//      serveur HTTP local qui imite la route /api/message, et on pointe
//      BACKEND_URL vers celui-ci avant de charger server.js.
// -----------------------------------------------------------------------------
const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const request = require('supertest');

test('GET /health renvoie 200 et { status: "ok" }', async () => {
  const app = require('../server');
  const res = await request(app).get('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, 'ok');
});

test('GET / affiche bien le message renvoyé par le backend', async () => {
  // 1) On simule un backend minimal
  const fakeBackend = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Hello from fake backend', timestamp: 'test' }));
  });
  await new Promise((resolve) => fakeBackend.listen(0, resolve));
  const { port } = fakeBackend.address();

  // 2) On force le frontend à pointer vers ce faux backend AVANT de le charger
  process.env.BACKEND_URL = `http://localhost:${port}`;
  delete require.cache[require.resolve('../server')];
  const app = require('../server');

  // 3) On vérifie que la page HTML contient bien la donnée du backend
  const res = await request(app).get('/');
  assert.strictEqual(res.status, 200);
  assert.ok(res.text.includes('Hello from fake backend'));

  fakeBackend.close();
});
