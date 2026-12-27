#!/bin/sh
# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: mobile/scripts/release.sh
# Role: Build, installation, update, diagnostics or release tooling.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: none detected
# Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
set -eu
cd "$(dirname "$0")/.."
: "${ANDROID_HOME:?Set ANDROID_HOME to the Android SDK}"
keydir=${SKYDROID_KEY_DIR:-"$HOME/.local/share/skydroid"}
export SKYDROID_STORE="${SKYDROID_STORE:-$keydir/release.p12}"
if [ -z "${SKYDROID_PASSWORD:-}" ]; then
    test -r "$keydir/password" || {
        echo "Missing signing password in $keydir" >&2
        exit 1
    }
    SKYDROID_PASSWORD=$(cat "$keydir/password")
fi
export SKYDROID_PASSWORD
test -r "$SKYDROID_STORE" || {
    echo "Missing signing keystore at $SKYDROID_STORE" >&2
    exit 1
}

./gradlew :shared:testAndroidHostTest :androidApp:lintRelease :androidApp:assembleRelease

out=androidApp/build/outputs/apk/release
apk="$out/androidApp-release.apk"
test -r "$apk" || {
    echo "Release APK not found at $apk" >&2
    exit 1
}

tools=""
for candidate in "$ANDROID_HOME"/build-tools/*; do
    test -x "$candidate/apksigner" && tools=$candidate
done
if [ -z "$tools" ]; then
    echo "No build-tools directory with apksigner under $ANDROID_HOME" >&2
    exit 1
fi

"$tools/zipalign" -c -P 16 4 "$apk"
"$tools/apksigner" verify --verbose --print-certs "$apk"

cd "$out"
cp androidApp-release.apk opendive.apk
if command -v sha256sum >/dev/null 2>&1; then
    sha256sum opendive.apk > opendive.apk.sha256
    sha256sum -c opendive.apk.sha256
else
    shasum -a 256 opendive.apk > opendive.apk.sha256
    shasum -a 256 -c opendive.apk.sha256
fi
