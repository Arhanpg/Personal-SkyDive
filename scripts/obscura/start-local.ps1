[CmdletBinding()]
param(
  [string]$ObscuraPath = (Join-Path $env:LOCALAPPDATA "Personal-SkyDive\obscura-runtime\obscura.exe"),
  [string]$StorageDir = (Join-Path $env:LOCALAPPDATA "Personal-SkyDive\obscura-storage"),
  [int]$Port = 9222
)

$ErrorActionPreference = "Stop"
if ($Port -lt 1024 -or $Port -gt 65535) { throw "Port must be between 1024 and 65535." }
if (-not (Test-Path -LiteralPath $ObscuraPath -PathType Leaf)) {
  throw "Obscura binary not found. Run scripts/obscura/build-pinned.ps1 first."
}

$existing = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
if ($existing) {
  $nonLoopback = $existing | Where-Object { $_.LocalAddress -notin @("127.0.0.1", "::1") }
  if ($nonLoopback) { throw "Port $Port is bound to a non-loopback address. Refusing to use it." }
  throw "Port $Port is already in use. Inspect the existing Obscura process before retrying."
}

New-Item -ItemType Directory -Force -Path $StorageDir | Out-Null
Remove-Item Env:OBSCURA_ALLOW_PRIVATE_NETWORK -ErrorAction SilentlyContinue
Write-Host "Starting pinned Obscura on loopback 127.0.0.1:$Port"
& $ObscuraPath serve --host 127.0.0.1 --port $Port --storage-dir $StorageDir
if ($LASTEXITCODE -ne 0) { throw "Obscura exited with code $LASTEXITCODE." }
