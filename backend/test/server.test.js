// backend/test/server.test.js
// -----------------------------------------------------------------------------
// Test automatisé exigé par les consignes générales de l'examen.
// On utilise le test runner natif de Node (node --test) + supertest pour
// simuler des requêtes HTTP sans avoir besoin d'ouvrir un vrai port.
// -----------------------------------------------------------------------------

const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../server');

test('GET /health renvoie 200 et { status: "ok" }', async () => {
  const res = await request(app).get('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, 'CASSE');
});

test('GET /api/message renvoie 200 et un message non vide', async () => {
  const res = await request(app).get('/api/message');
  assert.strictEqual(res.status, 200);
  assert.ok(res.body.message.length > 0);
  assert.ok(res.body.timestamp); // un timestamp doit être présent
});
