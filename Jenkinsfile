// Jenkinsfile
// =============================================================================
// Partie 3 : Automatisation avec Jenkins (8 pts)
//
// Architecture Jenkins (question 1, 1 pt) :
// - Le CONTRÔLEUR (ex-"master") est le cerveau : il stocke la configuration,
//   ordonnance les builds, sert l'interface web, et distribue le travail.
// - Les AGENTS sont des machines (ou conteneurs) séparées qui exécutent
//   réellement les étapes du pipeline (checkout, build, tests...).
// - Le contrôleur ne doit JAMAIS exécuter lui-même les builds car :
//     1. Sécurité : un job de build peut exécuter du code arbitraire
//        (dépendances npm, scripts...). Si cela tourne sur le contrôleur,
//        un job compromis compromet l'intégralité de l'infrastructure Jenkins.
//     2. Stabilité : le contrôleur doit rester disponible pour piloter TOUS
//        les jobs ; un build lourd (CPU/RAM) sur le contrôleur peut le
//        rendre indisponible pour tout le reste.
//     3. Scalabilité : plusieurs agents permettent de paralléliser les builds,
//        impossible si tout passe par un seul contrôleur.
//
// Pipeline déclaratif vs pipeline scripté (question 2, 1 pt) :
// - Déclaratif : syntaxe structurée (pipeline { stages { stage { ... } } }),
//   plus lisible, validée à l'avance, intégration native avec Blue Ocean,
//   mais moins flexible pour de la logique complexe (conditions imbriquées,
//   boucles avancées).
// - Scripté : basé sur du Groovy pur (node { stage(...) { ... } }), très
//   flexible et puissant, mais plus difficile à maintenir/lire en équipe,
//   erreurs de syntaxe détectées seulement à l'exécution.
// - Choix pour cet examen : DÉCLARATIF, pour la lisibilité et parce que les
//   besoins (stages linéaires + une validation manuelle) ne nécessitent pas
//   la puissance du scripté.
// =============================================================================

pipeline {
    // JALON "Agent Docker" : tout le pipeline tourne dans un conteneur
    // node:24-alpine plutôt que directement sur l'agent hôte, pour garantir
    // un environnement reproductible et isolé (pas de "ça marche sur ma
    // machine").
    agent {
        docker {
            image 'node:24-alpine'
        }
    }

    environment {
        // JALON "Secrets" : le token n'est jamais écrit en clair dans le
        // Jenkinsfile. Il est injecté depuis les "Credentials" Jenkins
        // (type Secret text), référencé ici uniquement par son identifiant.
        DEPLOY_TOKEN = credentials('deploy-token-Groupe1')
    }

    stages {

        // ---------------------------------------------------------------
        // JALON 1 - Pipeline minimal (1 pt)
        // ---------------------------------------------------------------
        stage('Hello_Groupe1') {
            steps {
                sh 'echo "Pipeline Jenkins minimal - cicd-Groupe1"'
            }
        }

        // ---------------------------------------------------------------
        // JALON 2 - Build puis Test avec archivage d'artefact (1 pt)
        // ---------------------------------------------------------------
        stage('Build_Groupe1') {
            steps {
                dir('backend') {
                    sh 'npm ci || npm install'
                    sh 'npm run build'
                }
            }
        }

        stage('Test_Groupe1') {
            steps {
                dir('backend') {
                    sh 'npm test'
                }
            }
            post {
                always {
                    // Archive le dossier dist/ généré au stage précédent
                    archiveArtifacts artifacts: 'backend/dist/**', fingerprint: true, allowEmptyArchive: true
                }
            }
        }

        // ---------------------------------------------------------------
        // JALON "Agent Docker" (2 pts) : déjà appliqué globalement via
        // `agent { docker { image 'node:24-alpine' } }` en tête de fichier.
        // Chaque exécution de pipeline se fait dans un conteneur jetable :
        // aucune dépendance résiduelle d'un build à l'autre.
        // ---------------------------------------------------------------

        // ---------------------------------------------------------------
        // JALON 4 - Secrets et validation manuelle (2 pts)
        // ---------------------------------------------------------------
        stage('Verification_secret_Groupe1') {
            steps {
                // On ne fait JAMAIS "echo $DEPLOY_TOKEN" : Jenkins masque
                // automatiquement les credentials déclarés dans "environment",
                // mais par discipline on évite aussi de les afficher.
                sh 'echo "Secret de déploiement injecté avec succès (masqué par Jenkins)"'
            }
        }

        stage('Validation_manuelle_Groupe1') {
            steps {
                // Le pipeline se met en pause ici et attend une action
                // humaine dans l'interface Jenkins avant de continuer.
                input message: 'Valider le déploiement fictif sur Deploy ?', ok: 'Déployer'
            }
        }

        stage('Deploy_Groupe1') {
            steps {
                sh 'echo "Déploiement fictif effectué avec le token (masqué)."'
            }
        }
    }
}
