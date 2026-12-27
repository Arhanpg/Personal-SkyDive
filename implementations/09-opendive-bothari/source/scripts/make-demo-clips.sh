#!/usr/bin/env bash
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: scripts/make-demo-clips.sh
# Role: Project support file; inspect the path and project documentation for its exact role.
# Declarations: callables: say
# Imports/dependencies detected: none detected
# Execution context: Developer/build/test/release helper; run only via the matching README/package script.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
# Generate offline demo voice clips with ffmpeg's built-in flite voice.
# Usage: scripts/make-demo-clips.sh [out-dir]
set -euo pipefail
out="${1:-/tmp/opendive-demo-clips}"
mkdir -p "$out"
say() {
  local name="$1" text="$2"
  ffmpeg -y -v error -f lavfi -i "flite=text='${text}':voice=slt" -ar 48000 -ac 1 "$out/$name.wav"
  echo "wrote $out/$name.wav"
}
say 01_open_chrome "Open Google Chrome"
say 02_play_video "Play a video about the solar system"
say 03_scroll "Scroll down"
say 04_show_controls "Show me the controls on screen"
