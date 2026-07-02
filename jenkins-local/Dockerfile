# jenkins-local/Dockerfile
# -----------------------------------------------------------------------------
# Image Jenkins "prête à l'emploi" pour cet examen : on part de l'image
# officielle jenkins/jenkins:lts-jdk21 et on ajoute simplement le CLI Docker.
#
# Pourquoi ? Nos Jenkinsfile utilisent :
#   - agent { docker { image 'node:24-alpine' } }  -> nécessite le plugin
#     "Docker Pipeline" côté Jenkins ET la commande `docker` disponible dans
#     le conteneur qui exécute le pipeline (ce conteneur, donc).
#   - docker build / docker push (Partie 4)          -> même besoin.
#
# On n'installe PAS un démon Docker à l'intérieur de ce conteneur (ce serait
# du "Docker-in-Docker", plus lourd et moins sûr - voir la justification
# BuildKit rootless dans le rapport). On réutilise à la place le démon Docker
# de la machine hôte (Docker Desktop / WSL2) via le socket monté en volume
# dans docker-compose.yml : c'est le pattern "Docker outside of Docker" (DooD).
# -----------------------------------------------------------------------------
FROM jenkins/jenkins:lts-jdk21

USER root

# docker.io fournit le CLI "docker" (client uniquement, suffisant ici car le
# démon utilisé est celui de l'hôte, atteint via /var/run/docker.sock).
RUN apt-get update \
    && apt-get install -y --no-install-recommends docker.io \
    && rm -rf /var/lib/apt/lists/*

USER jenkins
