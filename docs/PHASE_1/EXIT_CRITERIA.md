# Phase 1 — exit criteria

Phase 1 is complete only when the monorepo can be cloned from a clean checkout and its contracts/toolchain builds pass on the declared CI matrix.

## Deliverables
- [x] Monorepo directory boundaries created for desktop, web, control-plane, crates, contracts, UI, browser extension, infrastructure and tests.
- [x] Node.js, pnpm, Rust, Java and Gradle pinned.
- [x] Gradle 9.9.4 wrapper and distribution checksum committed.
- [x] pnpm workspace and lockfile committed.
- [x] Cargo workspace and lockfile committed.
- [x] Spring Boot, React, TypeScript and Vite version pins recorded.
- [x] Eleven JSON Schema v1 contract envelopes authored.
- [x] OpenAPI 3.1.1 contract authored with external schema references.
- [x] TypeScript, Rust and Java type mirrors authored.
- [x] Phase 0 capability register CSV field with embedded commas quoted so the existing CSV validator parses all 42 capabilities correctly.
- [x] Positive and negative fixtures authored.
- [x] Contract verifier and Node test suite authored.
- [x] Rust unit tests and Java smoke tests authored.
- [x] CI matrix and Dependabot update configuration authored.
- [x] Product-workspace secret scan and CycloneDX toolchain SBOM generation authored.
- [ ] Fresh checkout install/build passes on Windows and Linux.
- [ ] All GitHub Actions jobs pass on the final PR head SHA.
- [ ] SRS/architecture reviewer approves contract semantics and API event delivery distinctions.
- [ ] Supply-chain reviewer approves action pinning, SBOM completeness plan and dependency policy.

## Validation boundary

A clean source inventory and successful API writes are not build evidence. Do not mark Phase 1 passed until GitHub Actions has completed the pnpm, Cargo and Gradle tasks. The current phase includes no Tauri application, React UI, Spring Boot server endpoints, database or platform adapters, so those runtime tests are deliberately deferred to their planned phases.

## Known intentionally deferred work

- React/TypeScript/Vite npm dependency installation, UI build and generated client packaging: Phase 2.
- Tauri shell and native application lifecycle: Phase 3.
- Spring Boot runtime dependencies, REST endpoints, authentication, persistence and cloud deployment: Phase 13.
- Rust safety/runtime/domain crates and code generation pipeline beyond the first contract mirror crate: follow-on phases.
- Native OS capture/input E2E, browser, voice, MCP and connected web/mobile: corresponding implementation phases.
