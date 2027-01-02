# Ladybird browser-engine source review — 2 January 2027

## Source identity
- Project: [Ladybird Browser](https://github.com/LadybirdBrowser/ladybird)
- Supplied archives: `ladybird-master.zip` and `ladybird-master (1).zip`
- Both SHA-256: `0331498cf689752764a19ee63b0cc6750648cdfc6795c835a61a2eb063cbce18`
- Inventory: 66,093 non-directory files; 302,429,193 uncompressed bytes.
- Root license detected: BSD-2-Clause.

## Decision: architecture reference only

Ladybird can inform browser-engine boundaries, renderer/network responsibilities, standards testing and the cost of owning an update/security lifecycle. It is not adopted as Personal-SkyDive's browser runtime. No source tree, binaries, submodules or browser engine code were copied; no build was run.

## Current architecture remains authoritative

Personal-SkyDive is a Windows-first Tauri/Rust desktop companion. The local desktop owns permissions, screen capture, approvals and input execution. Web/mobile companion surfaces cannot bypass the local policy engine. Browser operations remain constrained adapters under the existing identity/session and permission model.

## Evaluation criteria before any runtime change

- Windows support and supported WebView/runtime version;
- process/site isolation and network egress enforcement;
- accessibility and platform input semantics;
- codec/media/download compatibility;
- cookie/session partitioning and user-controlled login;
- patch/update cadence, signed distribution and rollback;
- memory, startup, crash recovery and battery/CPU use;
- threat-model and negative-test coverage.

A runtime change requires a reproducible compatibility/benchmark report and a separately accepted ADR. No engine replacement is proposed by this source review.
