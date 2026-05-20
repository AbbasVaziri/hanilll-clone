FROM registry.reporiser.siliconstar.ir/base/node:24-alpine AS builder
WORKDIR /app
COPY package.json ./
RUN npm install --legacy-peer-deps
COPY . .
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_STATE
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_PUBLIC_STATE=${NEXT_PUBLIC_STATE}
RUN npm run build

FROM registry.reporiser.siliconstar.ir/base/node:24-alpine AS starter
WORKDIR /app
COPY package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./
COPY --from=builder /app/next-env.d.ts ./
COPY --from=builder /app/.env .env
EXPOSE 3000
ENV NODE_ENV=production
CMD ["npm", "start"]
