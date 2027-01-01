[CmdletBinding()]
param(
  [string]$InstallRoot = (Join-Path $env:LOCALAPPDATA "PersonalSkyDive\Obscura"),
  [ValidateSet("release", "debug")]
  [string]$BuildProfile = "release",
  [bool]$EnableRender = $true
)

$ErrorActionPreference = "Stop"
$PinnedRepository = "https://github.com/h4ckf0r0day/obscura.git"
$PinnedCommit = "d7f03a4f6effda4907c6ea2464120dc30bff32c5"

function Invoke-CheckedGit([string[]]$Arguments, [string]$WorkingDirectory) {
  & git -C $WorkingDirectory @Arguments
  if ($LASTEXITCODE -ne 0) { throw "git $($Arguments -join ' ') failed with exit code $LASTEXITCODE" }
}
function Require-Command([string]$Name) {
  if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
    throw "Required command '$Name' was not found. Install Git and the current stable Rust toolchain before continuing."
  }
}

function Assert-CleanGitCheckout([string]$Path) {
  $Status = @(& git -C $Path status --porcelain --untracked-files=all)
  if ($LASTEXITCODE -ne 0) {
    throw "Unable to inspect source checkout status at $Path."
  }
  if ($Status.Count -gt 0) {
    $Preview = ($Status | Select-Object -First 8) -join [Environment]::NewLine
    throw "Obscura source checkout is dirty. Refusing to build from modified files. Commit/stash changes or use a fresh source directory. Status: $Preview"
  }
}

Require-Command "git"
Require-Command "cargo"
Require-Command "rustc"

$InstallRoot = [System.IO.Path]::GetFullPath($InstallRoot)
$SourceRoot = Join-Path $InstallRoot "source"
$BinaryRoot = Join-Path $InstallRoot "bin"
$RuntimeRoot = Join-Path $InstallRoot "runtime-state"
$DataRoot = Join-Path $InstallRoot "session-data"
New-Item -ItemType Directory -Force -Path $InstallRoot, $BinaryRoot, $RuntimeRoot, $DataRoot | Out-Null

if (Test-Path (Join-Path $SourceRoot ".git")) {
  $ExistingOrigin = (& git -C $SourceRoot remote get-url origin).Trim()
  if ($LASTEXITCODE -ne 0 -or $ExistingOrigin -ne $PinnedRepository) {
    throw "Existing Obscura source checkout has an unexpected origin: $ExistingOrigin"
  }
  Assert-CleanGitCheckout $SourceRoot
  Invoke-CheckedGit @("fetch", "--depth=1", "origin", $PinnedCommit) $SourceRoot
} elseif (Test-Path $SourceRoot) {
  throw "Source path already exists but is not a Git checkout: $SourceRoot"
} else {
  New-Item -ItemType Directory -Force -Path $SourceRoot | Out-Null
  & git -C $SourceRoot init --quiet
  if ($LASTEXITCODE -ne 0) { throw "git init failed" }
  & git -C $SourceRoot remote add origin $PinnedRepository
  if ($LASTEXITCODE -ne 0) { throw "git remote add failed" }
  Invoke-CheckedGit @("fetch", "--depth=1", "origin", $PinnedCommit) $SourceRoot
}
Invoke-CheckedGit @("checkout", "--quiet", "--detach", "FETCH_HEAD") $SourceRoot
$ActualCommit = (& git -C $SourceRoot rev-parse HEAD).Trim()
if ($LASTEXITCODE -ne 0 -or $ActualCommit -ne $PinnedCommit) {
  throw "Obscura source revision mismatch. Expected $PinnedCommit; received $ActualCommit"
}
Assert-CleanGitCheckout $SourceRoot
$ActualCommit = (& git -C $SourceRoot rev-parse HEAD).Trim()
if ($LASTEXITCODE -ne 0 -or $ActualCommit -ne $PinnedCommit) {
  throw "Obscura source revision mismatch. Expected $PinnedCommit; received $ActualCommit"
}

Write-Host "Building pinned Obscura revision $PinnedCommit with the render feature ($BuildProfile profile)."
Write-Host "This requires a working Windows C/C++ build toolchain and several GB of free disk space."
$CargoArguments = @("build", "--locked")
if ($BuildProfile -eq "release") {
  $CargoArguments += "--release"
}
$CargoArguments += @("-p", "obscura-cli", "--bins")
if ($EnableRender) {
  $CargoArguments += @("--features", "render")
}
Push-Location $SourceRoot
try {
  & cargo @CargoArguments
  if ($LASTEXITCODE -ne 0) { throw "Obscura build failed with exit code $LASTEXITCODE" }
} finally {
  Pop-Location
}

$BuiltBinary = Join-Path $SourceRoot "target\$BuildProfile\obscura.exe"
if (-not (Test-Path $BuiltBinary -PathType Leaf)) {
  throw "Obscura executable not found at $BuiltBinary. Re-run setup to rebuild the pinned executable."
}
$InstalledBinary = Join-Path $BinaryRoot "obscura.exe"
$StagedBinary = Join-Path $BinaryRoot "obscura.staged.exe"
Copy-Item -LiteralPath $BuiltBinary -Destination $StagedBinary -Force
$StagedHash = (Get-FileHash -Algorithm SHA256 -LiteralPath $StagedBinary).Hash.ToLowerInvariant()
$VersionOutput = (& $StagedBinary --version 2>&1 | Out-String).Trim()
if ($LASTEXITCODE -ne 0 -or -not $VersionOutput) {
  Remove-Item -LiteralPath $StagedBinary -Force -ErrorAction SilentlyContinue
  throw "The staged Obscura executable did not return a version successfully. The existing installed binary was left unchanged."
}
Move-Item -LiteralPath $StagedBinary -Destination $InstalledBinary -Force
$Hash = (Get-FileHash -Algorithm SHA256 -LiteralPath $InstalledBinary).Hash.ToLowerInvariant()
if ($Hash -ne $StagedHash) {
  throw "Installed Obscura binary hash differs from the staged build. Re-run setup."
}
$BuildFeatures = @()
if ($EnableRender) {
  $BuildFeatures = @("render")
}

$Manifest = [ordered]@{
  schemaVersion = "1.0.0"
  provider = "obscura"
  repository = "https://github.com/h4ckf0r0day/obscura"
  revision = $PinnedCommit
  license = "Apache-2.0"
  buildProfile = $BuildProfile
  buildFeatures = $BuildFeatures
  cargoLocked = $true
  sourceCheckoutClean = $true
  binaryInstallStaged = $true
  executable = $InstalledBinary
  sha256 = $Hash
  versionOutput = $VersionOutput
  installedAtUtc = [DateTime]::UtcNow.ToString("o")
  runtimeBind = "127.0.0.1"
  privateNetworkAccess = "disabled"
  fileAccess = "disabled"
}
$ManifestPath = Join-Path $InstallRoot "install-manifest.json"
$TemporaryManifest = "$ManifestPath.tmp"
$Manifest | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath $TemporaryManifest -Encoding UTF8
Move-Item -LiteralPath $TemporaryManifest -Destination $ManifestPath -Force
Write-Host "Obscura installed:"
Write-Host "  Version: $VersionOutput"
Write-Host "  Revision: $PinnedCommit"
Write-Host "  SHA-256: $Hash"
Write-Host "  Runtime root: $InstallRoot"
Write-Host "Next: pnpm browser:obscura:start"
