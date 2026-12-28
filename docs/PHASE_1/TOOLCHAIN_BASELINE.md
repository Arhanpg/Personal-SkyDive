# Phase 1 — toolchain baseline

**Snapshot date:** 2026-12-29.  
**Policy:** exact pins for build tools and application framework baselines; upgrades are reviewed through dependency PRs and CI.

| Component | Pin | Pin location | Rationale |
|---|---:|---|---|
| Node.js | 26.13.0 LTS | `.nvmrc`, `toolchain.versions.json` | Active LTS branch; avoid Current/Alpha lines |
| pnpm | 12.31.0 | root `package.json` packageManager; CI | Current pnpm 12 release at snapshot |
| Rust | 1.101.0 stable | `rust-toolchain.toml` | Exact stable compiler with rustfmt/clippy |
| Java | 25 | `.java-version`, Gradle Java toolchain | LTS JDK line and target supported by Spring Boot 4.2 |
| Gradle | 9.9.4 | Gradle wrapper properties + checksum | Current supported Gradle line at snapshot |
| Spring Boot | 4.2.0 | `gradle/libs.versions.toml` | Matches the accepted Java control-plane architecture |
| React / React DOM | 19.3.1 | `toolchain.versions.json` and Gradle catalog | Shared component system; dependencies are activated in Phase 2 |
| TypeScript | 7.1.2 | `toolchain.versions.json` and Gradle catalog | Typed frontend contracts; compiler dependency is activated in Phase 2 |
| Vite | 8.4.6 | `toolchain.versions.json` and Gradle catalog | Shared static build pipeline; activated in Phase 2 |

## Lock and wrapper strategy

- pnpm is pinned by the root `packageManager` and exact `engines.pnpm` fields; CI installs exactly 12.31.0. `pmOnFail: ignore` in `pnpm-workspace.yaml` leaves package-manager bootstrap out of the lockfile because CI/developer toolchain managers select the exact version externally.
- Node.js is pinned by `.nvmrc`; CI reads this file.
- Rust is pinned by `rust-toolchain.toml`; Cargo.lock contains the current dependency-free workspace package.
- Java major version is pinned in `.java-version` and Gradle's Java toolchain declaration.
- Gradle uses the official 9.9.4 wrapper scripts/JAR; `distributionSha256Sum` pins the binary distribution.
- The Gradle module currently has no third-party runtime dependencies, so there are no resolved Java libraries to lock yet. Dependency locking and verification metadata must be generated in the same change that introduces Spring Boot runtime dependencies.
- React/TypeScript/Vite are exact framework pins in the toolchain manifest. Their package dependencies and pnpm package integrity graph are introduced in Phase 2, when the frontend is created, rather than committing an empty/unverifiable dependency graph now.

## Upgrade process

1. Open a dedicated dependency/toolchain PR; do not change versions as incidental cleanup.
2. Update all source-of-truth version pins and wrapper/toolchain files together.
3. Regenerate each affected lockfile with the pinned package manager.
4. Run clean checkout builds on Windows and Linux.
5. Run contract compatibility, native platform, security and regression suites affected by the upgrade.
6. Record release notes, known breaks, dependency licenses and any migration.
7. Merge only after reproducible evidence is attached.

## Official version references

- Node.js release schedule: https://nodejs.org/en/about/previous-releases
- Node.js 26.13.0 LTS release: https://nodejs.org/en/blog/release/v26.13.0
- pnpm 12.31.0 release: https://pnpm.io/blog/releases/12.31.0
- Rust 1.101.0 stable release: https://blog.rust-lang.org/2026/12/24/Rust-1.101.0/
- Oracle JDK 25 downloads: https://www.oracle.com/java/technologies/downloads/
- Spring Boot 4.2 system requirements: https://docs.spring.io/spring-boot/system-requirements.html
- Gradle 9.9.4 release: https://gradle.org/releases/
- React versions: https://react.dev/versions
- TypeScript release: https://github.com/microsoft/TypeScript/releases
- Vite releases: https://vite.dev/releases
