# frontend/Dockerfile
FROM node:24-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev

FROM node:24-alpine AS runtime
WORKDIR /app
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
COPY --from=deps /app/node_modules ./node_modules
COPY . .
USER appuser

ENV PORT=4000
# BACKEND_URL sera injecté au "docker run" (Partie 4) pour pointer vers
# le nom DNS interne du conteneur backend sur le réseau Docker isolé.
ENV BACKEND_URL=http://backend:3000
EXPOSE 4000

HEALTHCHECK --interval=10s --timeout=3s --retries=3 \
  CMD node -e "require('http').get('http://localhost:4000/health', r => process.exit(r.statusCode===200?0:1)).on('error', () => process.exit(1))"

CMD ["node", "server.js"]
