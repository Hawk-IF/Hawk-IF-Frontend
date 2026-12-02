#!/bin/sh
set -e

ENV="${ENVIRONMENT:-${NODE_ENV:-production}}"

echo "Iniciando aplicação no ambiente: $ENV"

if [ "$ENV" = "production" ] || [ "$ENV" = "staging" ]; then
  npm run build-web
  exec npm run preview-web
else
  exec npm run web -- --host
fi
