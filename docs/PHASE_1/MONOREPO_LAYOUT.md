# Phase 1 — monorepo layout and dependency direction

## Workspace map

```text
personal-skydive/
├── apps/
│   ├── desktop/             # Tauri + React desktop shell (Phase 3)
│   └── web/                 # React operator console / PWA (Phase 14)
├── browser-extension/       # Narrow Chromium bridge (Phase 8+)
├── crates/
│   └── contracts/           # Rust v1 contract mirrors
├── docs/
│   ├── PHASE_0/             # Accepted product/SRS/threat baseline
│   └── PHASE_1/             # Monorepo/toolchain/contracts baseline
├── gradle/
│   ├── libs.versions.toml   # Java/Spring/Gradle/frontend pin catalogue
│   └── wrapper/             # Gradle 9.9.4 wrapper + checksum
├── infra/                   # Cloud infrastructure (Phase 13+)
├── packages/
│   ├── contracts/           # JSON Schema, OpenAPI, fixtures and TS mirrors
│   └── ui/                  # Shared design system (Phase 2)
├── scripts/                 # Contract validation, secret scan and SBOM
├── services/
│   └── control-plane/       # Java contract mirror; server arrives in Phase 13
├── tests/                   # Cross-cutting test plans and later fixtures
├── Cargo.toml / Cargo.lock  # Rust workspace
├── package.json             # pnpm workspace root
├── pnpm-lock.yaml
├── settings.gradle.kts      # Gradle multi-project root
└── toolchain.versions.json  # Exact runtime/framework pins
```

## Dependency direction

1. `packages/contracts/schemas/v1` is the language-neutral contract source of truth.
2. TypeScript, Rust and Java mirror the schema. They do not define independent protocol meanings.
3. UI packages may depend on typed contracts but may not own policy decisions or native permissions.
4. Desktop runtime and all local integrations converge on the local safety engine.
5. The cloud control plane transports typed requests/events; it cannot authorize desktop actions.
6. Browser extension and MCP/CLI adapters are untrusted clients and must pass through the same local permission boundary.
7. Imported source snapshots are research references, not direct runtime dependencies.

## Repository conventions

- UTF-8 text, LF line endings and final newline are enforced by EditorConfig/Git attributes.
- Workspace and package names use the `@personal-skydive/*` scope.
- Package and application versions begin at `0.1.0`; wire contracts are independently versioned as `1.0.0`.
- Generated output, local build directories, environment files and credentials are ignored.
- Lockfiles are committed whenever dependency resolution is introduced.
- No code may introduce generic shell/eval or unrestricted filesystem IPC.
