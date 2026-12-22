# syntax=docker/dockerfile:1
# Landing Sigi (Next.js standalone). Dibangun oleh CI (GitHub Actions) dan dijalankan lewat docker/web di repo hris.
ARG NODE_VERSION=24
FROM node:${NODE_VERSION}-alpine AS base
RUN apk add --no-cache libc6-compat && corepack enable && corepack prepare pnpm@11.24.0 --activate
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN --mount=type=cache,target=/root/.local/share/pnpm/store pnpm install --frozen-lockfile

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# CMS_URL sengaja tidak diisi saat build (situs dibangun kosong, isinya diambil saat berjalan).
# MEDIA_PROXY_ORIGIN hanya untuk rewrite /api/media/file ke CMS, dan ikut tertanam di build.
ARG NEXT_PUBLIC_CMS_URL=https://cms.sigihr.tech
ARG MEDIA_PROXY_ORIGIN=http://cms:3001
ARG CMS_PUBLIC_URL=https://cms.sigihr.tech
ENV NEXT_PUBLIC_CMS_URL=${NEXT_PUBLIC_CMS_URL} MEDIA_PROXY_ORIGIN=${MEDIA_PROXY_ORIGIN} CMS_PUBLIC_URL=${CMS_PUBLIC_URL} BUILD_STANDALONE=true NEXT_TELEMETRY_DISABLED=1
RUN --mount=type=cache,target=/app/.next/cache pnpm build

FROM base AS runner
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1:3000/ || exit 1
CMD ["node", "server.js"]
