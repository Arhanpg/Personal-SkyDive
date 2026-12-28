# Phase 1 — CI and supply-chain baseline

## CI jobs

The Phase 1 workflow runs on pull requests and pushes to main/phase1 branches.

### Node / contracts (Ubuntu and Windows)
- Install the exact Node version from `.nvmrc` and pnpm 12.31.0 using `pnpm/action-setup`; root `engines.pnpm` enforces the same exact version. `pmOnFail: ignore` avoids requiring pnpm's optional boot document in the lockfile.
- Run pnpm install with frozen lockfile.
- Validate all JSON schemas, positive/negative fixtures and OpenAPI references.
- Run Node's built-in test runner for contract compatibility.
- Scan product/config workspaces for common secret patterns.
- Generate a CycloneDX 1.6 SBOM artifact describing pinned toolchains/framework baselines.

### Rust (Ubuntu and Windows)
- Install exact Rust from rust-toolchain.toml.
- Run rustfmt check, Cargo tests with --locked and Clippy with warnings denied.

### Java / Gradle (Ubuntu)
- Install Temurin JDK 25.
- Use the committed Gradle 9.9.4 wrapper.
- Run the control-plane module's check lifecycle, including dependency-free Java contract mirror smoke tests.

## Dependency governance

Dependabot checks npm/pnpm workspace metadata, Cargo, Gradle and GitHub Actions weekly. Version changes remain reviewable PRs. The workspace must not auto-merge updates.

When third-party dependencies are added, also add:
- committed lockfiles and dependency verification/checksum metadata;
- license allowlist/review and dependency vulnerability scans;
- build provenance and SBOM components for resolved packages;
- update cooldown where supported;
- a human review for package install scripts/native build steps.

## SBOM semantics

The current SBOM is a CycloneDX 1.6 inventory of the toolchain and declared framework baseline. It is deliberately not represented as a complete transitive dependency SBOM: Phase 1 has not yet installed or resolved third-party runtime packages. Once dependencies are introduced, generate a complete resolved-component SBOM in CI and fail release if dependency/license data is missing.

## Secret scanning scope

The Phase 1 secret-pattern script scans the new product and configuration workspaces. It deliberately does not scan the historic imported source snapshots, whose audit data is retained separately. The script is a lightweight guardrail, not a substitute for GitHub secret scanning, credential rotation or a dedicated secret scanner.

## Repository object format

This repository uses 64-character SHA-256 Git object IDs. CI therefore uses `actions/checkout@v6`, which supports SHA-256 repositories. Keep this pinned at v6 or later; older checkout releases can initialize a SHA-1 working repository and fail with `mismatched algorithms: client sha1; server sha256` before any test executes.

## CI evidence rule

Every job must report its actual result against the PR head SHA. A checkout/setup failure is infrastructure-blocked evidence; it is not a passing or failing application test. Mocked, contract, static, integration and native OS tests must be labeled separately.
