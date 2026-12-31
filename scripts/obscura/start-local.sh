#!/usr/bin/env bash
set -euo pipefail

OBSCURA_BIN=obscura
OBSCURA_PORT=9222
OBSCURA_STORAGE_DIR="$HOME/.local/share/personal-skydive/obscura-storage"

if ! command -v "$OBSCURA_BIN" >/dev/null 2>&1; then
  echo "Obscura binary not found; build/install the pinned revision first" >&2
  exit 2
fi
mkdir -p "$OBSCURA_STORAGE_DIR"
unset OBSCURA_ALLOW_PRIVATE_NETWORK
echo "Starting pinned Obscura on loopback 127.0.0.1:$OBSCURA_PORT"
exec "$OBSCURA_BIN" serve --host 127.0.0.1 --port "$OBSCURA_PORT" --storage-dir "$OBSCURA_STORAGE_DIR"
