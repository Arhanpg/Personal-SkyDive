# Static security and provenance notes

- **Windows Skydive** contains bin/hcu.zip, a nested package with two EXEs, one DLL and its own MIT license notice. The binaries were not executed. Restrict MCP/HTTP listener exposure to trusted interfaces and inspect authentication/network defaults.
- **Freefall for Windows** describes itself as a community derivative of walidboulanouar/freefall. Preserve parent-project attribution.
- **BOT-HARI-01 Opendive** says GNOME Wayland on Ubuntu 24.04 is its validated backend; Windows/macOS builds are experimental.
- **localdive** documents --yolo and --allow-risky overrides. Do not use these during first tests; begin with dry-run/default confirmations.
- **Open Skydive (Valen)** documents an unsigned Windows installer. Verify release checksums and review SmartScreen warnings; do not disable protections.
- **elreco OpenDive** README/package metadata identify OpenDive, but the uploaded LICENSE text names Saad Kamal and Opensky contributors. Preserve the exact notice and resolve provenance before redistribution.
- **Jiwa** has an MIT license that includes both Jiwa and Opensky attribution. Preserve both notices.
- Screen/audio handling varies by provider. Local wake-word or local inference does not prove all audio, screenshots, telemetry, updates and model paths remain offline.

A filename/pattern scan found .npmrc files with package-manager settings and credential-shaped strings in tests intended as fake fixtures for key-redaction/storage tests. No standalone .env or private-key file was found by that basic scan. This is not a complete secrets audit. Do not add real API keys or secrets.

All projects are unexecuted static source snapshots. Use a standard Windows account, disposable files, approved modes and verify Stop/Escape/takeover before desktop control.