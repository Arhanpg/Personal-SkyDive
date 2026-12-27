#!/bin/sh
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: tools/background-ax/run.sh
# Role: Project support file; inspect the path and project documentation for its exact role.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: none detected
# Execution context: Electron main entry is desktop/start.mjs; desktop/mcp.mjs is the MCP server; npm scripts define tests/tools. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
set -eu
cd "$(dirname "$0")"
build=$(mktemp -d)
trap 'rm -f "$build/probe"; rmdir "$build"' EXIT
swiftc main.swift -o "$build/probe"
sw_vers
uname -m
for scenario in cooperative activate stop unknown; do
  "$build/probe" --run "$scenario"
done
