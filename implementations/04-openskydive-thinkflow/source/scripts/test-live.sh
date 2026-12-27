#!/usr/bin/env bash
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: scripts/test-live.sh
# Role: Test, benchmark, mock or fixture supporting verification of project behavior.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: none detected
# Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
# Runs the live tests: the real agent and model, in dry run (it reads the screen, clicks nothing).
# Needs OPENROUTER_API_KEY and the macOS permissions; costs a few cents.
# OPENSKYDIVE_MAX_TOKENS lowers each call's output limit for a small balance, e.g. 900.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/bridge" && OPENSKYDIVE_LIVE=1 .venv/bin/python -m pytest -m live -v "$@"
