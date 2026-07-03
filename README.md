# cicd-Groupe2

Projet réalisé dans le cadre de l'**Examen Pipeline CICD avancé** (M2, CFI-CIRAS).
À rendre avant le **12/07/2026**.

> Remplacer `Groupe2` par le numéro réel de votre binôme partout où il apparaît
> (nom du dépôt, noms de jobs, noms d'images) avant de rendre le projet — voir
> la checklist en fin de fichier.

## Structure du dépôt

```
cicd-Groupe2/
├── backend/                    # Application support : API Node/Express
│   ├── server.js
│   ├── package.json
│   ├── test/server.test.js     # test automatisé (node --test + supertest)
│   └── Dockerfile
├── frontend/                   # Interroge le backend et affiche le résultat
│   ├── server.js
│   ├── package.json
│   ├── test/server.test.js
│   └── Dockerfile
├── .github/workflows/          # Partie 1 : GitHub Actions (jalons progressifs)
│   ├── 01-hello-ci.yml
│   ├── 02-build-test.yml
│   ├── 03-cache-artifact.yml
│   └── 04-matrix-branches.yml
├── .gitlab-ci.yml              # Partie 2 : GitLab CI (tous les jalons, un seul fichier)
├── Jenkinsfile                 # Partie 3 : pipeline Jenkins déclaratif
├── Jenkinsfile.integration     # Partie 4 : projet intégrateur GitLab + Jenkins
├── jenkins-local/               # Docker + docker-compose pour lancer Jenkins en local (voir README interne)
│   ├── Dockerfile
│   └── docker-compose.yml
├── rapport-cicd-Groupe2.docx   # Rapport écrit (13 pages : théorie + jalons + captures à coller)
└── README.md
```

## Démarrage local rapide

```bash
# Backend
cd backend && npm install && npm test && npm start   # http://localhost:3000

# Frontend (dans un autre terminal)
cd frontend && npm install && npm test && npm start   # http://localhost:4000
```

## Convention de commits (Conventional Commits)

Exemples utilisés dans ce projet :

```
feat(backend): ajoute la route /api/message
feat(frontend): interroge le backend et affiche le resultat
test(backend): ajoute les tests health et api/message
ci(github): ajoute le workflow hello-ci
ci(gitlab): ajoute le pipeline complet avec cache et registry
ci(jenkins): ajoute le pipeline declaratif avec validation manuelle
docs: ajoute le rapport et le README
```

## Partie 1 – Jalon "Protection de branche" (pas de fichier YAML)

Ce jalon se configure entièrement dans l'interface GitHub, pas de code :

1. `Settings` → `Branches` → `Add branch protection rule`.
2. Branch name pattern : `main`.
3. Cocher **Require status checks to pass before merging**, puis sélectionner
   le job `test_Groupe2` (issu de `02-build-test.yml` ou `04-matrix-branches.yml`).
4. Ouvrir une Pull Request avec un commit qui casse un test → capture d'écran
   de la PR **bloquée** (bouton "Merge" grisé, check rouge).
5. Corriger le test, pousser à nouveau → capture d'écran de la PR **débloquée**
   (check vert, bouton "Merge" actif).

## Checklist avant rendu

- [ ] Remplacer `Groupe2` par le vrai numéro de groupe partout (dépôt, jobs, images).
- [ ] Dépôt GitHub créé et push effectué (Partie 1).
- [ ] Dépôt GitLab créé (mirroir ou dépôt séparé) et `.gitlab-ci.yml` poussé (Partie 2).
- [ ] Jenkins configuré en local ou sur VM, job pointant vers `Jenkinsfile` (Partie 3).
- [ ] Webhook GitLab → Jenkins configuré avec ngrok si Jenkins est local (Partie 4).
- [ ] Toutes les captures d'écran des exécutions réussies récoltées à chaque jalon.
- [ ] Rapport `rapport-cicd-Groupe2.docx` complété avec les captures et noms des membres.
