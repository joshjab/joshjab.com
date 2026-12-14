#!/usr/bin/env bash
# Build the AI Flight Planner on this machine and ship it to the box.
# The box is too small to build it (412 MB RAM), so the backend image is built here and
# loaded there, and the React frontend is built here and served by Caddy.
# Usage: ./deploy-flightplan.sh   (FLIGHTPLAN_SRC defaults to ~/AIFlightPlanner)
#        FLIGHTPLAN_DB=/path/to/sql_app.db ./deploy-flightplan.sh   also uploads the airport database
set -euo pipefail
cd "$(dirname "$0")"
HOST="${DEPLOY_HOST:-joshjab}"
REMOTE_DIR=/opt/joshjab.com
SRC="${FLIGHTPLAN_SRC:-$HOME/AIFlightPlanner}"

echo "== backend image"
docker build -q -t aiflightplanner-backend:prod -f "$SRC/backend/Dockerfile" "$SRC"
docker save aiflightplanner-backend:prod | gzip -1 | ssh "$HOST" 'gunzip | docker load'

echo "== frontend"
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -e npm_config_cache=/cache \
  -v "$HOME/.cache/npm-docker":/cache -v "$SRC/frontend":/fe -w /fe node:20-alpine \
  sh -c 'npm ci --no-audit --no-fund && npx vite build'
ssh "$HOST" "mkdir -p $REMOTE_DIR/flightplan/web"
rsync -az --delete "$SRC/frontend/dist/" "$HOST:$REMOTE_DIR/flightplan/web/"

if [ -n "${FLIGHTPLAN_DB:-}" ]; then
  echo "== airport database"
  rsync -az "$FLIGHTPLAN_DB" "$HOST:$REMOTE_DIR/flightplan/sql_app.db"
fi

echo "== config and restart"
rsync -az --inplace server/Caddyfile server/compose.yml "$HOST:$REMOTE_DIR/"
ssh "$HOST" "cd $REMOTE_DIR && test -f flightplan/sql_app.db && docker compose up -d && docker compose exec -T caddy caddy reload --config /etc/caddy/Caddyfile"
echo "deployed flightplan to $HOST"
