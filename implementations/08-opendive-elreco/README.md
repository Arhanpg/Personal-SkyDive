# OpenDive — elreco

- Upstream: https://github.com/elreco/opendive
- Uploaded snapshot: v1.11.6 · license text says MIT with Opensky copyright attribution
- Uploaded archive: `opendive-main.zip` · 592 files
- Audit: 312 source/config files annotated; 1,302 function/method and 103 class/type declarations detected.

## Core features

- Electron desktop assistant for Windows, macOS and Linux.
- Voice or text task input and local deterministic commands.
- Screen/window inspection, UI targeting and desktop control.
- Click, type, scroll, app switching and cross-app task workflows.
- ChatGPT/Codex and Gemini Live model routes.
- Ollama and Whisper offline mode documented.
- MCP integration, browser helpers and Cua Driver support.
- Approval/verification flows and dedicated test commands.

## Execution map

Electron main process: `app/main.js`; CLI: `bin/opendive.cjs`; startup orchestration: `scripts/start.js`. Upstream README documents `npm start`, `npm test`, `npm run check` and `npm run dist`.

## License/provenance warning

The uploaded LICENSE file names Saad Kamal and Opensky contributors. Preserve the actual license text and all attribution. Do not treat this as an independently licensed MIT project until the provenance discrepancy is resolved.

The companion ZIP contains file/function audit catalogues and module-level comments. No app was run.

**Status:** source ZIP prepared; source tree not yet committed to GitHub.
