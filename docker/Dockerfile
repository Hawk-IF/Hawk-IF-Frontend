# syntax=docker/dockerfile:1
FROM node:26.14-slim AS dependencies

WORKDIR /app

RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci --ignore-scripts

COPY --parents package.json src public index.html vite.config.mts tsconfig.json components.json ./


FROM node:26.14-slim AS runtime

RUN groupadd -g 10001 hawkif && \
    useradd -u 10001 -g hawkif -m hawkif

WORKDIR /app

COPY --chown=hawkif:hawkif --from=dependencies /app /app
COPY --chown=hawkif:hawkif --chmod=755 ./docker/entrypoint.sh ./entrypoint.sh

USER hawkif:hawkif

EXPOSE 5173

ENTRYPOINT ["/app/entrypoint.sh"]
