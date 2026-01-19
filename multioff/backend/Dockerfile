# =============================
# Multioff Backend - Dockerfile
# =============================

# ❗ IMPORTANTE: NO usar alpine con Prisma
FROM node:18-bullseye

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Generar Prisma Client
RUN npx prisma generate

# Compilar TypeScript
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]
