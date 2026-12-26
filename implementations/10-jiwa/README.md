# Jiwa

- Upstream: https://github.com/AryaBandhu/jiwa
- Uploaded snapshot: v0.9.5 · MIT with upstream attribution
- Uploaded archive: `jiwa-main(1).zip` · 389 files
- Audit: 337 source/config files annotated; 1,661 function/method and 105 class/type declarations detected.

## Core features

- Windows/macOS voice assistant with Hindi, English and Hinglish commands.
- Browser navigation, tabs, scrolling, point/highlight and click.
- Notepad note-taking and multi-window layout management.
- Background window actions and screenshot capture.
- Longer task planning modes (Auto/Fast/Plan).
- Gmail draft review/confirmation workflow documented.
- Local wake phrase recognition on Windows; optional cloud STT/model providers.
- OS secure credential storage, approval settings and Escape stop behavior.
- Whisper/local server utilities and ML benchmark scripts included.

## Execution map

Electron main process: `app/main.js`; startup: `scripts/start.js`; optional ML benchmark: `ml/benchmark.js`. Consult upstream `README.md`, `TESTING.md` and `SECURITY.md`; npm scripts describe install/start/test/build tasks.

## License and privacy

The MIT license includes Jiwa and Opensky attribution; preserve both notices. Local wake-word detection does not mean all session audio or screenshots stay local: provider routing depends on the selected connection and settings.

The companion ZIP has file/function audit catalogues and module-level comments. No app was executed.

**Status:** source ZIP prepared; source tree not yet committed to GitHub.
