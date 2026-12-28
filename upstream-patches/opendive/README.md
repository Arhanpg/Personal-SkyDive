# Opendive F-01 patch handoff

This directory contains a focused upstream patch for F-01, the Windows stop-marker startup race.

- Upstream target: BOT-HARI-01/opendive
- Target base: main
- Pinned source blobs at preparation: main.ts 3053984346e5ec42b30b51ae51b44a475fe35fdf; stopRequest.ts 6e6b44de89a64938241097dd42938ca56744b2c6; stopRequest.test.ts 13cf6b42d1532aba13e3af59a55158c57e9f1a24.
- Patch file: F01-stop-request-startup-order.patch

## Patch contents

1. Adds watchStopRequestsBeforePidPublication, which arms the watcher before invoking the PID-file publisher.
2. Stops the watcher if PID publication throws.
3. Changes Electron startup to use the helper on Windows; POSIX PID-file behavior is unchanged.
4. Retains the watcher disposer and invokes it during before-quit.
5. Adds two regression tests: one proves a current-PID stop request created immediately during PID publication is delivered exactly once after stale-marker cleanup; the other proves the watcher is stopped if PID publication throws.

## Standalone harness

`stop-request-order.test.mjs` is a dependency-free Node.js semantic harness for the ordering contract. It models the observed upstream sequence and the proposed watcher-before-PID sequence; it does not import the upstream TypeScript project. Run it with `node --test upstream-patches/opendive/stop-request-order.test.mjs` from the repository root. The local run on 2026-12-28 passed 3/3 cases: race reproduction, immediate-stop delivery exactly once, and disposer cleanup when PID publication throws.

## Validation completed

A minimal Node.js harness that implements the current stop-watcher semantics and proposed helper passed two checks:
- Immediate request after publication is delivered exactly once (1 passed).
- A PID-publication exception stops the watcher and leaves no polling callback active (1 passed).

These are isolated semantic checks, not Opendive's actual TypeScript build or upstream test suite. The full project build/test has not been run: the runtime cannot clone GitHub, and the GitHub integration returned HTTP 403 when creating a branch in BOT-HARI-01/opendive.

## Apply from a local upstream clone

From a fresh local clone of BOT-HARI-01/opendive:

```powershell
git switch -c fix/f01-stop-request-startup-order
git apply --check path\to\F01-stop-request-startup-order.patch
git apply path\to\F01-stop-request-startup-order.patch
npm run build
node --test dist/test/stopRequest.test.js
```

The package test script also runs the focused stopRequest test along with the project's other suites:

```powershell
npm test
```

Do not mark F-01 FIX VERIFIED until the patch is applied to an upstream branch and the focused test plus project test suite pass. If upstream main has moved from the pinned source blobs, reconcile the patch rather than forcing it.


## Patch integrity check

The patch was re-checked against the current upstream default-branch files. All seven old-side hunk contexts matched the fetched source blobs exactly, and all seven unified-diff hunk counts match the patch bodies. Current source blob SHAs remain the three values listed above. This establishes source-context consistency at the time of this check; it is not a substitute for running git apply --check in a full local upstream clone.
