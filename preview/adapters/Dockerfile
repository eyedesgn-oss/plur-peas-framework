# syntax=docker/dockerfile:1
# Build from a reviewed archive retaining the two repository-relative paths.
# Pin a reviewed Node digest before adopting for repeatable staging.
FROM node:24-bookworm-slim AS build
WORKDIR /app/examples/website-starter
ENV NEXT_TELEMETRY_DISABLED=1
COPY examples/website-starter/package.json examples/website-starter/package-lock.json ./
RUN npm ci
COPY examples/website-starter/ ./
COPY packages/web-core/index.mjs /app/packages/web-core/index.mjs
RUN npm run build && npm prune --omit=dev

FROM node:24-bookworm-slim AS runtime
WORKDIR /app/examples/website-starter
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
COPY --from=build --chown=node:node /app/examples/website-starter/package.json /app/examples/website-starter/next.config.mjs ./
COPY --from=build --chown=node:node /app/examples/website-starter/node_modules ./node_modules
COPY --from=build --chown=node:node /app/examples/website-starter/.next ./.next
COPY --from=build --chown=node:node /app/packages/web-core/index.mjs /app/packages/web-core/index.mjs
USER node
EXPOSE 3000
CMD ["npm", "run", "start", "--", "--hostname", "0.0.0.0", "--port", "3000"]
