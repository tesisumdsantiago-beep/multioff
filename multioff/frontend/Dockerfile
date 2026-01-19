# =============================
# Multioff Frontend - Dockerfile
# =============================

# Etapa 1: build (Node compatible con Vite 7)
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

# =============================
# Etapa 2: producción (Nginx)
# =============================
FROM nginx:alpine

# Quitar config por defecto
RUN rm /etc/nginx/conf.d/default.conf

# Copiar nuestra config con proxy /api
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar build de React
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
