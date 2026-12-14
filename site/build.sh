#!/usr/bin/env sh
# Build the site inside Node 24 so the host's Node version never matters.
# Usage: ./build.sh            -> npm ci (or install) + astro build into dist/
#        ./build.sh dev        -> dev server on http://localhost:4321
set -eu
cd "$(dirname "$0")"
TTY=""; [ -t 0 ] && TTY="-it"
run() {
  docker run --rm $TTY -u "$(id -u):$(id -g)" -e HOME=/tmp -e NODE_OPTIONS=--dns-result-order=ipv4first -e npm_config_cache=/cache -v "$HOME/.cache/npm-docker":/cache -p 4321:4321 \
    -v "$PWD":/site -w /site node:24-alpine sh -c "$1"
}
deps='if [ -f package-lock.json ]; then npm ci; else npm install; fi'
case "${1:-build}" in
  dev)   run "$deps && npx astro dev --host 0.0.0.0" ;;
  build) run "$deps && npx astro build" ;;
  *)     echo "usage: $0 [build|dev]"; exit 2 ;;
esac
