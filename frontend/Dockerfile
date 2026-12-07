# ---------- 1. Compilar: con todas las dependencias ----------
FROM node:22-slim AS build
WORKDIR /app

# Primero solo los package: mientras no cambien, Docker reutiliza node_modules.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# Next graba esta dirección al compilar: cambiarla después no hace nada.
# Es la dirección interna del backend en Railway.
ARG BACKEND_URL=http://backend.railway.internal:8080
ENV BACKEND_URL=$BACKEND_URL
RUN npm run build

# ---------- 2. Ejecutar: solo lo que Next necesita para funcionar ----------
FROM node:22-slim
WORKDIR /app

# 0.0.0.0: escuchar también fuera del contenedor, no solo dentro.
# Railway cambia PORT por el suyo al arrancar.
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public

# Sin permisos de administrador dentro del contenedor.
USER node
EXPOSE 3000
CMD ["node", "server.js"]
