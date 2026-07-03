// backend/server.js
// -----------------------------------------------------------------------------
// Petite API backend utilisée comme "application support" pour l'examen CI/CD.
// Elle expose une route de santé (/health) utilisée par les pipelines, et une
// route métier (/api/message) que le frontend viendra interroger en Partie 4.
// -----------------------------------------------------------------------------

const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Route de santé : utilisée par Docker HEALTHCHECK et par les jobs CI
// pour vérifier que le conteneur/le service répond bien avant de lancer
// des tests d'intégration.
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Route métier principale : renvoie un message + un timestamp.
// C'est cette route que le frontend (Partie 4) va interroger pour prouver
// que la communication backend <-> frontend fonctionne via le réseau Docker.
app.get('/api/message', (req, res) => {
  res.status(200).json({
    message: 'Hello from backend (cicd-Groupe2)',
    timestamp: new Date().toISOString(),
  });
});

// On n'écoute le port que si le fichier est exécuté directement
// (et pas quand il est simplement "require" par les tests).
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Backend listening on port ${PORT}`);
  });
}

module.exports = app;
