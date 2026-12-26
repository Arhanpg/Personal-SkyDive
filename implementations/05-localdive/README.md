# localdive

- Upstream: https://github.com/EschatiaLabs/localdive
- Uploaded snapshot: v0.2.5 · Apache-2.0
- Uploaded archive: `localdive-main(1).zip` · 361 files
- Audit: 237 source/config files annotated; 4,280 function/method and 460 class/type declarations detected.

## Core features

- Local-first voice interaction with on-screen transcript/replies.
- Decision/action loop with optional richer model-backed response generation.
- Do mode for click, type, scroll, drag, app opening and keypresses.
- Show-me mode for pointing/highlighting and explanation without clicking.
- Local screen, input and voice tools exposed through MCP.
- Hermes Agent integration documented upstream.
- Dry-run and Stop/Escape/Ctrl+C interruption.
- Risky-action confirmation; upstream documents `--yolo` / `--allow-risky` overrides.
- Windows/macOS/Linux support claimed in upstream README.

## Execution map

Python package console entrypoint: `localdive.cli:main` (Python >=3.11). An npm wrapper is under `npm/`. Follow the upstream README for optional models, engines and integrations.

## Audit and safety

Do not use risky-action overrides for first tests. Start with default confirmations and dry-run. The companion ZIP has file/function inventories and module-level audit comments; no runtime test was performed.

**Status:** source ZIP prepared; source tree not yet committed to GitHub.
