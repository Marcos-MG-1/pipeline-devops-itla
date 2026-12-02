
# Imagen base de Node.js 24
FROM node:24-bookworm-slim

# Directorio de trabajo
WORKDIR /app

# Herramientas necesarias para compilar better-sqlite3
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias de producción
RUN npm ci --omit=dev

# Copiar código de la aplicación
COPY src ./src
COPY public ./public
COPY database ./database

# Preparar directorio de SQLite
RUN mkdir -p /app/data && chown -R node:node /app

# Configuración
ENV PORT=3000

EXPOSE 3000

# Usuario sin privilegios
USER node

# Comprobación de salud
HEALTHCHECK --interval=30s --timeout=3s \
    CMD node -e "require('http').get('http://localhost:3000/health', r => process.exit(r.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))"

# Iniciar aplicación
CMD ["node", "src/server.js"]
