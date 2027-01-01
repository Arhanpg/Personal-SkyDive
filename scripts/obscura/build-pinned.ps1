[CmdletBinding()]
param(
  [string]$SourceDir = (Join-Path $env:LOCALAPPDATA "Personal-SkyDive\obscura-source"),
  [string]$InstallDir = (Join-Path $env:LOCALAPPDATA "Personal-SkyDive\obscura-runtime")
)

$ErrorActionPreference = "Stop"
$PinnedCommit = "d7f03a4f6effda4907c6ea2464120dc30bff32c5"
$Repository = "https://github.com/h4ckf0r0day/obscura.git"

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

if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "Git is required." }
if (-not (Get-Command cargo -ErrorAction SilentlyContinue)) { throw "Rust/Cargo is required. Install stable Rust first." }

if (Test-Path (Join-Path $SourceDir ".git")) {
  $origin = (& git -C $SourceDir remote get-url origin).Trim()
  if ($LASTEXITCODE -ne 0 -or $origin -ne $Repository) { throw "Existing source directory has unexpected origin: $origin" }
  Assert-CleanGitCheckout $SourceDir
} else {
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $SourceDir) | Out-Null
  & git clone --no-checkout $Repository $SourceDir
  if ($LASTEXITCODE -ne 0) { throw "Failed to clone Obscura source." }
}

& git -C $SourceDir fetch --quiet origin $PinnedCommit
if ($LASTEXITCODE -ne 0) { throw "Failed to fetch pinned Obscura revision." }
& git -C $SourceDir checkout --quiet --detach $PinnedCommit
if ($LASTEXITCODE -ne 0) { throw "Failed to checkout pinned Obscura revision." }

$actual = (& git -C $SourceDir rev-parse HEAD).Trim()
if ($LASTEXITCODE -ne 0 -or $actual -ne $PinnedCommit) { throw "Source revision mismatch: $actual" }
Assert-CleanGitCheckout $SourceDir

Push-Location $SourceDir
try {
  & cargo build --locked --release -p obscura-cli --bins --features render
  if ($LASTEXITCODE -ne 0) { throw "Obscura release build failed." }
} finally {
  Pop-Location
}

$binary = Join-Path $SourceDir "target\release\obscura.exe"
if (-not (Test-Path -LiteralPath $binary -PathType Leaf)) { throw "Build did not produce $binary" }
New-Item -ItemType Directory -Force -Path $InstallDir | Out-Null
$target = Join-Path $InstallDir "obscura.exe"
$staged = Join-Path $InstallDir "obscura.staged.exe"
Copy-Item -LiteralPath $binary -Destination $staged -Force
$stagedHash = (Get-FileHash -Algorithm SHA256 -LiteralPath $staged).Hash.ToLowerInvariant()
$versionOutput = (& $staged --version 2>&1 | Out-String).Trim()
if ($LASTEXITCODE -ne 0 -or -not $versionOutput) {
  Remove-Item -LiteralPath $staged -Force -ErrorAction SilentlyContinue
  throw "Staged Obscura executable did not return a version. Existing installed binary was left unchanged."
}
Move-Item -LiteralPath $staged -Destination $target -Force
$hash = (Get-FileHash -Algorithm SHA256 -LiteralPath $target).Hash.ToLowerInvariant()
if ($hash -ne $stagedHash) { throw "Installed binary hash differs from staged build." }
Write-Host "Pinned Obscura runtime built:"
Write-Host "  revision: $PinnedCommit"
Write-Host "  version:  $versionOutput"
Write-Host "  binary:   $target"
Write-Host "  sha256:   $hash"
