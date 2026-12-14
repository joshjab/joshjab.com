#!/usr/bin/env bash
# Build the site locally and ship it plus the server config to the box.
# Usage: ./deploy.sh            (host defaults to the ssh alias "joshjab")
set -euo pipefail
cd "$(dirname "$0")"
HOST="${DEPLOY_HOST:-joshjab}"
REMOTE_DIR=/opt/joshjab.com

./site/build.sh build
# --inplace keeps the inode, so the single-file bind mount in compose.yml sees the new Caddyfile
rsync -az --inplace server/Caddyfile server/compose.yml "$HOST:$REMOTE_DIR/"
rsync -az --delete site/dist/ "$HOST:$REMOTE_DIR/site/"
ssh "$HOST" "cd $REMOTE_DIR && docker compose up -d && docker compose exec -T caddy caddy reload --config /etc/caddy/Caddyfile"
echo "deployed to $HOST"
