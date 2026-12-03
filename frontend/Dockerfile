# syntax=docker/dockerfile:1

# ---------- 1) Build ----------
FROM node:22-alpine AS build
RUN corepack enable
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
# --ignore-scripts: "prepare" (husky) Docker ichida .git topolmay yiqiladi
RUN pnpm install --frozen-lockfile --ignore-scripts

COPY . .

# Vite VITE_* o'zgaruvchilarini build vaqtida kodga joylaydi
ARG VITE_API_URL=/api/v1
ENV VITE_API_URL=$VITE_API_URL
RUN pnpm build

# ---------- 2) Serve ----------
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -q --spider http://127.0.0.1/ || exit 1