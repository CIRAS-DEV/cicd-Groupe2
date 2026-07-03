// frontend/server.js
// -----------------------------------------------------------------------------
// Petit service frontend (Node) qui interroge le backend et affiche le
// résultat dans le navigateur. En Partie 4, BACKEND_URL pointera vers le nom
// DNS interne du conteneur backend sur le réseau Docker isolé
// (ex: http://backend:3000), pas vers "localhost".
// -----------------------------------------------------------------------------

const express = require('express');

const app = express();
const PORT = process.env.PORT || 4000;
// En local (hors Docker) : http://localhost:3000
// En conteneur (Partie 4) : http://backend:3000 (résolution DNS Docker)
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3000';

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/', async (req, res) => {
  try {
    const backendRes = await fetch(`${BACKEND_URL}/api/message`);
    const data = await backendRes.json();

    res.status(200).send(`
      <html>
        <head><title>cicd-Groupe2 - Frontend</title></head>
        <body style="font-family: sans-serif; padding: 2rem;">
          <h1>Frontend cicd-Groupe2</h1>
          <p>Donnée reçue du backend (${BACKEND_URL}) :</p>
          <pre>${JSON.stringify(data, null, 2)}</pre>
        </body>
      </html>
    `);
  } catch (err) {
    res.status(502).send(`
      <html><body style="font-family: sans-serif; padding: 2rem;">
        <h1>Erreur</h1>
        <p>Impossible de contacter le backend à ${BACKEND_URL} : ${err.message}</p>
      </body></html>
    `);
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Frontend listening on port ${PORT}, backend=${BACKEND_URL}`);
  });
}

module.exports = app;
