#!/usr/bin/env bash
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: scripts/test.sh
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: none detected
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
# Runs every test suite: overlay (TypeScript), core (Rust), bridge (Python), build scripts (Python).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="$HOME/.cargo/bin:$HOME/.local/opt/node/bin:$HOME/.local/bin:$PATH"
# generate_context! fails to compile when tauri.conf.json's frontendDist is missing; the tests never load it.
mkdir -p "$ROOT/dist"
# One command a line: set -e ignores a failure before the last && of a list.
cd "$ROOT"
npx tsc --noEmit
npx vitest run
cd "$ROOT/src-tauri"
cargo test --lib --test mcp_mode --test update --test install --test doctor --test one_copy --quiet
cargo clippy --quiet -- -D warnings
cd "$ROOT/bridge"
.venv/bin/python -m pytest -q
# The bridge's Python: the system's may be too old for the bridge code these tests import.
cd "$ROOT"
bridge/.venv/bin/python -m unittest discover -s scripts/tests
