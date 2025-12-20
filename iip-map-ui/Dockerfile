# ---------- 1. Base ----------
    FROM node:18-alpine AS base
    WORKDIR /app
    
    # ---------- 2. Dependencies ----------
    FROM base AS deps
    COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
    RUN \
      if [ -f package-lock.json ]; then npm ci; \
      elif [ -f pnpm-lock.yaml ]; then corepack enable && pnpm install --frozen-lockfile; \
      elif [ -f yarn.lock ]; then yarn install --frozen-lockfile; \
      else echo "No lockfile found" && exit 1; \
      fi
    
    # ---------- 3. Build ----------
    FROM base AS builder
    WORKDIR /app
    COPY --from=deps /app/node_modules ./node_modules
    COPY . .
    RUN npm run build
    
    # ---------- 4. Runner ----------
    FROM node:18-alpine AS runner
    WORKDIR /app
    
    ENV NODE_ENV=production
    ENV PORT=3000
    
    # Copy standalone output
    COPY --from=builder /app/.next/standalone ./
    COPY --from=builder /app/.next/static ./.next/static
    COPY --from=builder /app/public ./public
    
    EXPOSE 3000
    
    CMD ["node", "server.js"]
    