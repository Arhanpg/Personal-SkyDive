# Opendive — BOT-HARI-01

- Upstream: https://github.com/BOT-HARI-01/opendive
- Uploaded snapshot: v0.4.0 · MIT
- Uploaded archive: `opendive-main (1)(1).zip` · 234 files
- Audit: 189 source/config files annotated; 1,176 function/method and 159 class/type declarations detected.

## Core features

- Real-time voice and screen desktop-agent workflows.
- Gemini Live, OpenAI Realtime, OpenRouter and local Whisper/provider paths documented.
- Screen frame-change capture and live command interaction.
- Dry-run, Guide, Background and Drive execution modes.
- System tools for files, terminals, settings, windows, apps and clipboard.
- Floating/dynamic-island control UI and visible cursor beacon.
- Local Qwen3-VL-4B/llama.cpp path documented.
- CLI and doctor commands; tests for targeting, kill switch, model/voice/control and Windows bridge.
- Kotlin/Gradle mobile companion source is included.

## Execution map

Electron main output is built from `src/electron/main.ts`; CLI source is `src/cli.ts`. `npm run build` compiles TypeScript and invokes `scripts/postbuild.mjs`; `npm start` builds then runs `scripts/start.mjs`. Android project is under `mobile/`.

## Platform qualification

The uploaded README identifies GNOME Wayland on Ubuntu 24.04 as the validated backend; Windows/macOS builds are experimental. Do not count it as a proven Windows daily driver until it passes local testing.

The companion ZIP contains file/function catalogues and source comment headers. No app or binary was executed.

**Status:** source ZIP prepared; source tree not yet committed to GitHub.
