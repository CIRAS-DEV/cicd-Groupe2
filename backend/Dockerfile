# backend/Dockerfile
# -----------------------------------------------------------------------------
# Image multi-stage pour limiter la taille finale et ne pas embarquer les
# devDependencies (supertest) dans l'image de production.
# -----------------------------------------------------------------------------

# --- Stage 1 : installation des dépendances de production uniquement ---
FROM node:24-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev

# --- Stage 2 : image finale, légère ---
FROM node:24-alpine AS runtime
WORKDIR /app

# Bonne pratique sécurité : ne pas tourner en root dans le conteneur
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
COPY --from=deps /app/node_modules ./node_modules
COPY . .
USER appuser

ENV PORT=3000
EXPOSE 3000

HEALTHCHECK --interval=10s --timeout=3s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', r => process.exit(r.statusCode===200?0:1)).on('error', () => process.exit(1))"

CMD ["node", "server.js"]
