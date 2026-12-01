
# ETAPA 1: Construcción
FROM node:22-alpine AS builder

WORKDIR /app

COPY server.js .

# ETAPA 2: Imagen final
FROM node:22-alpine AS production

WORKDIR /app

COPY --from=builder --chown=node:node /app/server.js .

# Ejecutar como usuario no root
USER node

EXPOSE 3000

CMD ["node", "server.js"]
