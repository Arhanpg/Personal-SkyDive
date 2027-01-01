# Windows Obscura runtime setup

The optional Obscura provider is built from a pinned upstream commit and started as a local loopback service. These scripts are opt-in; importing the repository does not install or launch a browser process.

## Requirements

- Windows 10/11 x64.
- PowerShell 7.4+ (`pwsh`).
- Git.
- Current stable Rust (rustup and Cargo).
- Microsoft C++ Build Tools or a compatible C compiler toolchain.
- Approximately 5 GB free disk space for the V8/Rust build and dependencies.
- Internet access to fetch the pinned source and Rust crates.

The source build is pinned to commit d7f03a4f6effda4907c6ea2464120dc30bff32c5 and uses Cargo's render feature. No stealth, private-network or file-access flags are enabled.

## Setup

From the Personal-SkyDive repository root, run:

    pnpm browser:obscura:setup

This fetches the pinned source into the Local AppData PersonalSkyDive/Obscura/source directory, verifies the exact Git commit, refuses an existing checkout with tracked or untracked changes, and builds obscura-cli with Cargo's --locked mode. The default build profile is `release` with the optional `render` feature enabled. The live CI smoke test uses the opt-in `-BuildProfile debug -EnableRender:$false` profile because the tested browser-read surface only navigates and captures bounded visible text; screenshots and raster rendering are not part of that test. Both profiles use the same pinned commit and lockfile. Use `-EnableRender:$true` when the renderer is required. It copies the build to a staged executable, checks its SHA-256 and version output, and only then replaces the managed runtime binary. The executable SHA-256, source revision, build profile, build features, locked-dependency flag, clean-source flag and version output are recorded in install-manifest.json. A failed staged check leaves the prior installed executable unchanged.

The first build compiles Rust dependencies and V8. If the compiler toolchain is missing, the script stops with an error instead of downloading or installing build tools automatically.

## Start and stop

    pnpm browser:obscura:start
    pnpm browser:obscura:stop

Start requires PowerShell 7.4+, runs one worker, binds only to 127.0.0.1:9222, uses a fresh per-session storage directory and waits for authenticated /json/version to return a loopback CDP WebSocket URL. The managed launcher creates a fresh 256-bit random token for each session in the current user's Windows Credential Manager under a unique target `PersonalSkyDive/Obscura/CDP/<session-id>`. It passes OBSCURA_CDP_TOKEN only in the child process environment using Start-Process -Environment; it does not place the secret in the parent process environment, command line, runtime state, config file or logs. The unique credential target name (not the secret) is recorded in managed runtime state. Startup failure removes the credential; Stop deletes it after verifying the recorded process. The launcher uses the same token for the authenticated readiness probe. It also clears inherited private-network and permissive-origin overrides in the child environment and does not pass private-network, file-access, stealth, proxy or identity options. The port must be free before startup.

Stop terminates only the process recorded by the managed runtime state and verifies its executable path before terminating it. It removes only that process's temporary session-data/session-* directory; it does not remove the pinned source checkout, built executable, logs or install manifest.

Override the port or install root by calling the PowerShell scripts directly:

    pwsh -NoProfile -ExecutionPolicy Bypass -File scripts/obscura/start.ps1 -Port 9230
    pwsh -NoProfile -ExecutionPolicy Bypass -File scripts/obscura/stop.ps1 -Port 9230

## Runtime boundary

- CDP is host-loopback only. Do not forward it to a network interface, tunnel, public URL or remote machine.
- Obscura private-network SSRF and robots controls remain enabled.
- Browser contexts use ephemeral storage and are removed on stop.
- The launcher creates a fresh random token in Windows Credential Manager for each browser session, records only the credential target name in runtime state, and deletes the credential when Stop runs or startup fails. The credential-store helper is an at-rest OS vault integration, not a same-user isolation boundary: another process running as the same logon identity may be able to read the user's generic credentials. Do not treat this implementation as the final native desktop secret broker. Before release, the browser service must run behind a restricted service identity or AppContainer/OS-enforced boundary with ACL-protected broker IPC, and live tests must prove that an untrusted same-user process cannot obtain or use the token. The package includes a disposable credential round-trip smoke test at `scripts/obscura/credential-store.tests.ps1`. A separate native Rust vault primitive is now present at `apps/desktop/src-tauri/src/obscura_credentials.rs`, but the current PowerShell launcher still owns runtime start/stop; the native module is not yet the active process broker.
- The read-only adapter still requires an active Personal-SkyDive browser.read domain grant and a host permission-broker callback.
- The desktop UI, central session orchestrator and evidence/audit store are not yet wired to this provider.

## Verification

The setup and legacy build scripts check the exact pinned Git revision, reject dirty source checkouts (including untracked files), use Cargo --locked and stage/verify the executable before replacement. The normal setup command defaults to the release profile with rendering enabled; the Windows live smoke workflow uses a debug, text-only profile (renderer disabled) because it validates only the browser.read navigation/snapshot path. The start script verifies the installed binary hash and loopback WebSocket discovery. The legacy build-pinned.ps1 path applies the same dirty-source and locked-dependency checks. Run the package tests and the live release gate separately:

    pnpm browser:obscura:test
    pnpm browser:obscura:verify

Fake-adapter tests are not a substitute for running the live Obscura/CDP integration matrix on each supported operating system.
