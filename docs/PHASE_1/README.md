# Phase 1 — Monorepo, toolchains and shared contracts

**Status:** Merged to `main` in PR #7.  
**Baseline:** Phase 0 merged through PR #6.  
**Baseline:** Phase 0 merged through PR #6.  
**Branch:** phase1/monorepo-shared-contracts.

## Deliverables

| Area | Phase 1 implementation |
|---|---|
| Monorepo | Workspace boundaries for desktop, web, shared contracts/UI, Rust crates, Java control-plane, browser extension, infrastructure and tests |
| Toolchains | Pinned Node.js/pnpm, Rust, Java, Gradle, Spring Boot, React, TypeScript and Vite |
| Locking | pnpm workspace lockfile (exact CLI installed by CI; lockfile excludes package-manager boot metadata), Cargo workspace lockfile, Gradle wrapper distribution and checksum |
| Contracts | JSON Schema Draft 2020-12 v1 contracts and OpenAPI 3.1.1 API specification |
| Language mirrors | Typed TypeScript interfaces, Rust structs/enums and Java records |
| Compatibility checks | Positive/negative fixtures, wire vocabulary checks, OpenAPI reference checks and Rust/Java smoke tests |
| CI | Node contract checks on Windows/Linux, Rust checks on Windows/Linux, Java/Gradle contract check |
| Supply chain | Dependabot configuration, product-workspace secret-pattern scan and CycloneDX toolchain SBOM generation |

## Important boundaries

- Phase 1 establishes buildable boundaries and contracts. It does not implement the desktop GUI, OS capture, input executor, cloud HTTP server, authentication or browser automation.
- React/TypeScript/Vite versions are pinned now; actual UI dependencies and components start in Phase 2. This avoids installing unused packages and fabricating a dependency lock before there is frontend code.
- Spring Boot 4.2.0 is pinned in the Gradle version catalog; the control-plane module is a dependency-free Java contract mirror until its server implementation in Phase 13.
- All remote command contracts describe requests, not authority. The desktop will re-authorize every remote operation locally.
- JSON Schema is the language-neutral source of truth. TypeScript, Rust and Java are mirrors that must be updated together.
- The imported implementations and all historical audits/patches remain untouched.

## Documents

- [Monorepo layout](MONOREPO_LAYOUT.md)
- [Toolchain baseline and pin rationale](TOOLCHAIN_BASELINE.md)
- [Contract guide and compatibility policy](CONTRACTS_GUIDE.md)
- [CI and supply-chain controls](CI_AND_SUPPLY_CHAIN.md)
- [Phase 1 exit criteria](EXIT_CRITERIA.md)

## Commands

From the repository root:

```bash
pnpm install --frozen-lockfile
pnpm contracts:check
pnpm toolchain:check
pnpm contracts:test
pnpm security:secrets
pnpm sbom:generate

cargo fmt --all -- --check
cargo test --locked --workspace
cargo clippy --locked --workspace --all-targets -- -D warnings

./gradlew :services:control-plane:check
```

On Windows, use `gradlew.bat :services:control-plane:check`.

## Evidence status

The source files and CI workflows are committed in this branch. Tests have not yet run on the GitHub PR head at the time this document was authored. A successful CI run, a clean checkout build and review of the generated SBOM are required before Phase 1 sign-off.
