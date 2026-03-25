# syntax=docker/dockerfile:1

FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json* ./
COPY scripts/ensure-placeholder-resume.mjs scripts/copy-spa-fallback.mjs ./scripts/
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS serve
COPY nginx-docker.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
