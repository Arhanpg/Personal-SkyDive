# Opensky

- Upstream: https://github.com/saadkamal/opensky
- Uploaded snapshot: v0.9.16 · MIT
- Uploaded archive: `opensky-main.zip` · 671 files
- Audit: 347 source/config files annotated; 2,261 function/method and 146 class/type declarations detected.

## Core features

- Spoken and typed natural-language desktop tasks.
- Cross-window app launch/navigation and screen-aware target identification.
- Pointer highlights/labels, clicking, scrolling and typing.
- Local deterministic commands, browser helpers and saved/replayed workflows.
- Hosted providers and documented local/offline speech, vision and LLM options.
- Risk-sensitive confirmation, Stop/Escape and user takeover controls.
- Windows x64 installer documented by upstream.

## Execution map

Electron main process: `app/main.js`; CLI: `bin/opensky-cli.js`; startup helper: `scripts/start.js`. See upstream `README.md`, `SECURITY.md`, and `docs/` before setup. The project README documents commands such as `npm install`, `npm run servers`, `npm start`, `npm test`, and `npm run dist`; verify current requirements in the pinned source.

## Audit

The companion source ZIP includes `PROJECT_AUDIT.md`, `FILE_AUDIT.md`, `FILE_AUDIT.csv`, and `FUNCTION_AUDIT.csv`, plus module-level audit comments in eligible source/configuration files. This is static analysis, not runtime validation or a line-by-line proof of every function.

**Status:** source ZIP is prepared for import; the full source tree is not yet committed to this GitHub repository.
