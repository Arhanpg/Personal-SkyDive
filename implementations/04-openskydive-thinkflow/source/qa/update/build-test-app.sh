#!/usr/bin/env bash
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: qa/update/build-test-app.sh
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: none detected
# Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
# Builds the app's program so that qa/update/in_app.py can have it update itself: with a key made here and an update
# address on this computer, which it installs from without a click. It overwrites src-tauri/update-key.pub: CI only.
# Usage: qa/update/build-test-app.sh <new folder for the key>. Needs node_modules (npm ci) and Rust.
set -euo pipefail
cd "$(dirname "$0")/../.."
[ -n "${GITHUB_ACTIONS:-}" ] || { echo "qa/update/build-test-app.sh changes a file of the repository: run it in CI only." >&2; exit 2; }
mkdir -p "$1"
node_modules/.bin/tauri signer generate --ci -p test -w "$1/key" >/dev/null
cp "$1/key.pub" src-tauri/update-key.pub
npm run build
cd src-tauri
# Give only the installed test app an older version. The target uses the real package version.
TAURI_CONFIG='{"version":"0.0.0","plugins":{"updater":{"dangerousInsecureTransportProtocol":true}}}' \
  cargo build --release --features update-test,tauri/custom-protocol
program=target/release/openskydive
[ "$RUNNER_OS" != Windows ] || program="$program.exe"
grep -aq OPENSKYDIVE_TEST_UPDATE "$program"
