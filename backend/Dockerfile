FROM node:22-alpine
RUN apk add --no-cache openssl && corepack enable
WORKDIR /app
ENV NODE_ENV=production

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# devDependencies ham kerak: nest build va prisma CLI ular ichida
RUN NODE_ENV=development pnpm install --frozen-lockfile

COPY . .

# prisma.config.ts DATABASE_URL ni o'qiydi, shuning uchun build vaqtida soxta qiymat beramiz
ARG DATABASE_URL="postgresql://user:pass@localhost:5432/db"
RUN pnpm prisma generate && pnpm build

EXPOSE 8000
CMD ["sh", "-c", "pnpm prisma migrate deploy && pnpm start:prod"]
