#!/bin/sh
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: qa/overlay-webkit/run.sh
# Role: Desktop UI, floating overlay, pointer guidance or visual target annotation.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: none detected
# Execution context: Tauri shell in src-tauri, TypeScript UI in src, Python bridge in bridge; npm and Cargo/Python manifests define separate layers. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
# Builds the harness page and the Swift driver, then runs the checks in an offscreen WKWebView.
# Usage: qa/overlay-webkit/run.sh [OUT_DIR] [--window|--no-window] [--gallery]   (default OUT_DIR: dist/qa-overlay-webkit-run)
set -eu
here=$(cd "$(dirname "$0")" && pwd)
repo=$(cd "$here/../.." && pwd)
out=${1:-"$repo/dist/qa-overlay-webkit-run"}
mode=${2:---window}
mkdir -p "$out"
out=$(cd "$out" && pwd) # Vite reads a relative path from the page's folder
(cd "$repo" && QA_OUT="$out/page" npx vite build --config qa/overlay-webkit/vite.config.ts)
swiftc -O "$here/main.swift" -o "$out/overlay-webkit"
exec "$out/overlay-webkit" "$out/page" "$out/shots" "$mode" ${3:+"$3"}
