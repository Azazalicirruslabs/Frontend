# syntax=docker.io/docker/dockerfile:1

FROM node:25-alpine AS base

# 1. Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* .npmrc* ./
RUN \
  if [ -f yarn.lock ]; then yarn --frozen-lockfile; \
  elif [ -f package-lock.json ]; then npm ci; \
  elif [ -f pnpm-lock.yaml ]; then corepack enable pnpm && pnpm i; \
  else echo "Lockfile not found." && exit 1; \
  fi

# 2. Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app

ARG VITE_BASE_URL
ARG NEXT_PUBLIC_BASE_URL
ENV VITE_BASE_URL=$VITE_BASE_URL
ENV NEXT_PUBLIC_BASE_URL=$NEXT_PUBLIC_BASE_URL

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# 3. Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ARG APP_ENV=production
ENV APP_ENV=$APP_ENV

# Copying files (removed --chown since user nextjs was removed)
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Install curl for the healthcheck
RUN apk add --no-cache curl

# Run as root to allow binding to port 80
USER root

EXPOSE 80

ENV PORT=80
# This is a fallback, the CMD below is the primary enforcer
ENV HOSTNAME=0.0.0.0

# Health check (This will now work because of the 0.0.0.0 binding)
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD curl -f http://localhost:80/api-ui/health || exit 1

# The sh -c wrapper ensures ECS doesn't overwrite HOSTNAME with its private DNS
CMD ["sh", "-c", "HOSTNAME=0.0.0.0 node server.js"]
