import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL(path, import.meta.url), "utf8");

test("Windows setup builds exact pinned Obscura source with locked dependencies", async () => {
  const source = await read("../../../scripts/obscura/setup.ps1");
  assert.match(source, /PinnedCommit\s*=\s*"d7f03a4f6effda4907c6ea2464120dc30bff32c5"/);
  assert.doesNotMatch(source, /InstallRoot[^\n]*,\r?\n\)/, "PowerShell param block must not have a trailing comma");
  assert.match(source, /remote get-url origin/);
  assert.match(source, /ExistingOrigin -ne \$PinnedRepository/);
  assert.match(source, /Push-Location \$SourceRoot[\s\S]*\& cargo \@CargoArguments[\s\S]*Pop-Location/);
  assert.doesNotMatch(source, /SkipBuild/);
  assert.match(source, /Get-FileHash -Algorithm SHA256/);
  assert.match(source, /Assert-CleanGitCheckout/);
  assert.match(source, /status --porcelain --untracked-files=all/);
  assert.match(source, /Obscura source checkout is dirty/);
  assert.match(source, /ValidateSet\("release", "debug"\)/);
  assert.match(source, /\[string\]\$BuildProfile = "release"/);
  assert.match(source, /\$CargoArguments = @\("build", "--locked"\)/);
  assert.match(source, /if \(\$BuildProfile -eq "release"\)[\s\S]*\$CargoArguments \+= "--release"/);
  assert.match(source, /\$CargoArguments \+= @\("-p", "obscura-cli", "--bins"\)/);
  assert.match(source, /if \(\$EnableRender\)[\s\S]*\$CargoArguments \+= @\("--features", "render"\)/);
  assert.match(source, /\[bool\]\$EnableRender = \$true/);
  assert.match(source, /\$BuildFeatures = @\(\)/);
  assert.match(source, /if \(\$EnableRender\)[\s\S]*\$BuildFeatures = @\("render"\)/);
  assert.match(source, /buildFeatures = \$BuildFeatures/);
  assert.match(source, /target\\\$BuildProfile\\obscura\.exe/);
  assert.match(source, /buildProfile = \$BuildProfile/);
  assert.match(source, /obscura\.staged\.exe/);
  assert.match(source, /StagedHash/);
  assert.match(source, /Move-Item -LiteralPath \$StagedBinary -Destination \$InstalledBinary -Force/);
  assert.match(source, /binaryInstallStaged = \$true/);
});


test("legacy pinned build refuses dirty source and uses locked dependencies", async () => {
  const source = await read("../../../scripts/obscura/build-pinned.ps1");
  assert.match(source, /Assert-CleanGitCheckout/);
  assert.match(source, /status --porcelain --untracked-files=all/);
  assert.match(source, /Obscura source checkout is dirty/);
  assert.match(source, /cargo build --locked --release -p obscura-cli --bins --features render/);
  assert.match(source, /obscura\.staged\.exe/);
  assert.match(source, /stagedHash/);
  assert.match(source, /versionOutput = \(& \$staged --version/);
  assert.ok(source.indexOf("$versionOutput") < source.indexOf("Move-Item -LiteralPath $staged"));
  assert.match(source, /Move-Item -LiteralPath \$staged -Destination \$target -Force/);
});

test("Windows start confines token and restrictive flags to the child environment", async () => {
  const source = await read("../../../scripts/obscura/start.ps1");
  assert.match(source, /--host", "127\.0\.0\.1"/);
  assert.match(source, /OBSCURA_ALLOW_PRIVATE_NETWORK = \$null/);
  assert.match(source, /OBSCURA_CDP_ALLOWED_ORIGINS = \$null/);
  assert.match(source, /Start-Process[\s\S]*-ArgumentList \$Arguments[\s\S]*-Environment \$ChildEnvironment/);
  assert.match(source, /\$StorageArgument = \(\[string\]\[char\]34\) \+ \$SessionData \+ \(\[string\]\[char\]34\)/);
  assert.match(source, /DirectorySeparatorChar/);
  assert.match(source, /AltDirectorySeparatorChar/);
  assert.match(source, /OldSessionMatch = \[regex\]::Match/);
  assert.match(source, /OldSessionMatch\.Groups\["id"\]\.Value/);
  assert.match(source, /ExpectedOldCredentialTarget/);
  assert.match(source, /Stale Obscura state credential target does not match its session directory/);
  assert.match(source, /webSocketDebuggerUrl/);
  assert.equal((source.match(/Write-Host "Obscura is ready/g) || []).length, 1, "startup script must not contain duplicated trailing content");
  assert.doesNotMatch(source, /\$env:OBSCURA_CDP_TOKEN\s*=|SetEnvironmentVariable\("OBSCURA_CDP_TOKEN"/);
  assert.doesNotMatch(source, /--allow-private-network|--allow-file-access|--stealth|--proxy|--identity/);
});

test("Windows stop validates executable identity and confines cleanup", async () => {
  const source = await read("../../../scripts/obscura/stop.ps1");
  assert.match(source, /Get-Process -Id/);
  assert.match(source, /ManagedProcessId/);
  assert.doesNotMatch(source, /\$ProcessId\s*=/);
  assert.match(source, /processStartTimeUtc/);
  assert.match(source, /RecordedProcessStartUtc/);
  assert.match(source, /ActualProcessStartUtc/);
  assert.match(source, /Get-CimInstance -ClassName Win32_Process/);
  assert.match(source, /ProcessIdentity\.CommandLine\.IndexOf\(\$SessionPath/);
  assert.match(source, /StartTimeDifferenceTicks -gt \[TimeSpan\]::FromSeconds\(2\)\.Ticks/);
  assert.match(source, /potentially reused PID/);
  assert.match(source, /\$Process\.Kill\(\)/);
  assert.match(source, /\$Process\.WaitForExit\(15000\)/);
  assert.doesNotMatch(source, /Stop-Process -Id \$ManagedProcessId/);
  assert.match(source, /TerminationFailure/);
  assert.match(source, /Remove-ObscuraCdpCredentialToken[\s\S]*TerminationFailure/);
  assert.match(source, /Session data and runtime state were preserved for a safe retry/);
  assert.match(source, /ActualExecutable/);
  assert.match(source, /ExpectedExecutable/);
  assert.match(source, /OrdinalIgnoreCase/);
  assert.match(source, /DataRootFull/);
  assert.match(source, /SessionMatch = \[regex\]::Match/);
  assert.match(source, /SessionMatch\.Groups\["id"\]\.Value/);
  assert.match(source, /ExpectedCredentialTarget/);
  assert.ok(source.indexOf("$SessionPath =") < source.indexOf("$Process = Get-Process"));
  assert.ok(source.indexOf("$ExpectedCredentialTarget =") < source.indexOf("$Process = Get-Process"));
  assert.match(source, /credential target does not match the recorded session directory/);
  assert.match(source, /credentialTarget/);
  assert.match(source, /Remove-ObscuraCdpCredentialToken/);
  assert.match(source, /Remove-Item -LiteralPath \$SessionPath -Recurse -Force/);
});

test("canonical package and runtime documentation use the same Windows commands", async () => {
  const packageJson = JSON.parse(await read("../../../package.json"));
  const guide = await read("../../../docs/OBSCURA_WINDOWS_RUNTIME_SETUP.md");
  const adapterDoc = await read("../../../docs/OBSCURA_BROWSER_RUNTIME_ADAPTER.md");
  assert.ok(packageJson.scripts["browser:obscura:setup"].includes("scripts/obscura/setup.ps1"));
  assert.ok(packageJson.scripts["browser:obscura:start"].includes("scripts/obscura/start.ps1"));
  assert.ok(packageJson.scripts["browser:obscura:stop"].includes("scripts/obscura/stop.ps1"));
  for (const name of ["browser:obscura:setup", "browser:obscura:start", "browser:obscura:stop"]) {
    assert.ok(packageJson.scripts[name].startsWith("pwsh "), name + " must invoke PowerShell 7.");
  }
  for (const command of ["pnpm browser:obscura:setup", "pnpm browser:obscura:start", "pnpm browser:obscura:stop"]) {
    assert.ok(guide.includes(command));
    assert.ok(adapterDoc.includes(command));
  }
});

test("Windows start retrieves the CDP token from Credential Manager and scopes it to the child process", async () => {
  const source = await read("../../../scripts/obscura/start.ps1");
  const vault = await read("../../../scripts/obscura/credential-store.ps1");
  assert.match(source, /PSVersionTable\.PSVersion -lt \[version\]"7\.4\.0"/);
  assert.match(source, /credential-store\.ps1/);
  assert.match(source, /New-ObscuraCdpCredentialToken/);
  assert.match(source, /CdpCredentialTarget/);
  assert.match(source, /try \{\s*New-Item[\s\S]*New-ObscuraCdpCredentialToken/);
  assert.match(source, /credentialTarget = \$CdpCredentialTarget/);
  assert.match(source, /processStartTimeUtc = \$Process\.StartTime\.ToUniversalTime\(\)\.ToString\("o"\)/);
  assert.match(source, /Remove-ObscuraCdpCredentialToken[\s\S]*CdpCredentialTarget/);
  assert.doesNotMatch(source, /Get-OrCreateObscuraCdpToken/);
  assert.match(source, /Authorization = "Bearer \$CdpToken"/);
  assert.match(source, /Start-Process[\s\S]*-Environment \$ChildEnvironment/);
  assert.match(source, /function Stop-ObscuraProcessHandle/);
  assert.match(source, /\$Process\.Kill\(\)/);
  assert.match(source, /\$Process\.WaitForExit\(15000\)/);
  assert.doesNotMatch(source, /Stop-Process -Id \$Process\.Id/);
  assert.match(source, /OBSCURA_CDP_TOKEN = \$CdpToken/);
  assert.match(source, /OBSCURA_ALLOW_PRIVATE_NETWORK = \$null/);
  assert.match(source, /OBSCURA_CDP_ALLOWED_ORIGINS = \$null/);
  assert.match(source, /\$ChildEnvironment\.Clear\(\)/);
  assert.match(source, /Invoke-RestMethod[\s\S]*-Headers \$CdpHeaders/);
  assert.doesNotMatch(source, /GetEnvironmentVariable\("OBSCURA_CDP_TOKEN"/);
  assert.doesNotMatch(source, /Write-Host[^\n]*CdpToken/i);
  assert.match(vault, /CredReadW/);
  assert.match(vault, /CredWriteW/);
  assert.match(vault, /CredDeleteW/);
  assert.match(vault, /RandomNumberGenerator/);
  assert.match(vault, /PersistLocalMachine/);
  assert.match(vault, /same-user process-isolation boundary/);
});

test("Windows Credential Manager smoke test proves per-session isolation and revocation", async () => {
  const source = await read("../../../scripts/obscura/credential-store.tests.ps1");
  assert.match(source, /New-ObscuraCdpCredentialToken/);
  assert.match(source, /Get-OrCreateObscuraCdpToken/);
  assert.match(source, /Get-ObscuraCdpCredentialToken/);
  assert.match(source, /Remove-ObscuraCdpCredentialToken/);
  assert.match(source, /session-one/);
  assert.match(source, /session-two/);
  assert.match(source, /Two independent Obscura sessions received the same bearer token/);
  assert.match(source, /Removing the first session also affected the second session credential/);
  assert.match(source, /independent revocation/);
  assert.match(source, /\[Guid\]::NewGuid/);
});

test("live smoke test exercises the pinned Obscura runtime through the read-only adapter", async () => {
  const smoke = await read("../../../scripts/obscura/live-adapter-smoke.mjs");
  const runner = await read("../../../scripts/obscura/live-smoke.ps1");
  const workflow = await read("../../../.github/workflows/phase3-native-shell.yml");
  const packageJson = JSON.parse(await read("../../../package.json"));
  const lock = await read("../../../pnpm-lock.yaml");
  assert.match(smoke, /createObscuraSession/);
  assert.match(smoke, /createPlaywrightCdpConnector\(chromium\)/);
  assert.match(smoke, /LIVE_WEBSOCKET_CONNECT_START/);
  assert.match(smoke, /LIVE_SESSION_CREATE_TIMEOUT after 30 seconds/);
  assert.match(smoke, /LIVE_CDP_VERSION_RESPONSE/);
  assert.match(smoke, /LIVE_PROBE_AUTOATTACH_START/);
  assert.match(smoke, /LIVE_PROBE_TARGET_ATTACHED/);
  assert.match(smoke, /LIVE_TARGET_CREATE_TARGET_COMPLETE/);
  assert.match(smoke, /capabilityGrant/);
  assert.match(smoke, /authorizeBrowserRead/);
  assert.match(smoke, /session\.navigate/);
  assert.match(smoke, /session\.snapshot/);
  assert.match(runner, /setup\.ps1/);
  assert.match(runner, /start\.ps1/);
  assert.match(runner, /stop\.ps1/);
  assert.match(runner, /Unauthorized/);
  assert.match(runner, /CI_OBSCURA_CDP_TOKEN/);
  assert.match(runner, /ValidateSet\("release", "debug"\)/);
  assert.match(runner, /\[string\]\$BuildProfile = "release"/);
  assert.match(runner, /-BuildProfile \$BuildProfile/);
  assert.match(runner, /\[bool\]\$EnableRender = \$true/);
  assert.match(runner, /-EnableRender:\$EnableRender/);
  assert.match(workflow, /live-smoke\.ps1 -BuildProfile debug -EnableRender:\$false/);
  assert.match(runner, /credentialTarget/);
  assert.match(runner, /Get-ObscuraCdpCredentialToken/);
  assert.match(runner, /Stop did not revoke the per-session Obscura credential/);
  assert.doesNotMatch(runner, /Get-OrCreateObscuraCdpToken/);
  assert.equal(packageJson.devDependencies.playwright, "1.66.1");
  assert.match(lock, /      playwright:\n        specifier: 1\.66\.1\n        version: 1\.66\.1/);
});
