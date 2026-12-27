#!/bin/bash
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: scripts/verify-linux-launch.sh
# Role: Operating-system integration, accessibility tree or platform-specific desktop backend.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: none detected
# Execution context: Developer/build/test/release helper; run only via the matching README/package script.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
# Run the same four checks on a trusted build and a public download.
set -euo pipefail
version=${1:?Expected an Opensky version}
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]
[[ -c /dev/fuse && -r /dev/fuse && -w /dev/fuse ]] || {
  echo "Runner lacks usable /dev/fuse. Mounted launch remains untested." >&2
  exit 1
}
script=$(cd "$(dirname "$0")" && pwd)/check-linux-launch.js
prefix="Opensky-$version-linux-x64"
work=$(mktemp -d "$RUNNER_TEMP/Opensky launch.XXXXXXXX")
trap 'rm -rf -- "$work"' EXIT
cp -- "$prefix.AppImage" "$work/"
tar -xzf "$prefix.tar.gz" -C "$work"
failed=0
for mode in relaunch x11; do
  for program in "$prefix/opensky" "$prefix.AppImage"; do
    xvfb-run -a node "$script" "$work/$program" "$mode" || failed=1
  done
done
exit "$failed"
