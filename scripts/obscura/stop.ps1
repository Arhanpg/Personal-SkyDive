[CmdletBinding()]
param(
  [ValidateRange(1024, 65535)]
  [int]$Port = 9222,
  [string]$InstallRoot = (Join-Path $env:LOCALAPPDATA "PersonalSkyDive\Obscura")
)

$ErrorActionPreference = "Stop"
$InstallRoot = [System.IO.Path]::GetFullPath($InstallRoot)
$StatePath = Join-Path (Join-Path $InstallRoot "runtime-state") "obscura-$Port.json"
$DataRoot = Join-Path $InstallRoot "session-data"
if (-not (Test-Path $StatePath -PathType Leaf)) {
  Write-Host "No Personal-SkyDive-managed Obscura process is recorded for port $Port."
  exit 0
}
$State = Get-Content -Raw -LiteralPath $StatePath | ConvertFrom-Json
$ProcessId = [int]$State.processId
$ExpectedExecutable = [System.IO.Path]::GetFullPath([string]$State.executable)
$Process = Get-Process -Id $ProcessId -ErrorAction SilentlyContinue
if ($Process) {
  $ActualExecutable = $null
  try { $ActualExecutable = [System.IO.Path]::GetFullPath($Process.MainModule.FileName) } catch {
    throw "Could not verify PID $ProcessId executable path. Refusing to terminate it."
  }
  if (-not [String]::Equals($ActualExecutable, $ExpectedExecutable, [StringComparison]::OrdinalIgnoreCase)) {
    throw "PID $ProcessId no longer refers to the recorded Obscura executable. Refusing to terminate it."
  }
  Stop-Process -Id $ProcessId
  try { Wait-Process -Id $ProcessId -Timeout 15 -ErrorAction Stop } catch {
    Stop-Process -Id $ProcessId -Force -ErrorAction SilentlyContinue
    Start-Sleep -Milliseconds 500
  }
}

$SessionPath = [System.IO.Path]::GetFullPath([string]$State.sessionDataPath)
$DataRootFull = [System.IO.Path]::GetFullPath($DataRoot).TrimEnd("\") + "\"
$IsInsideDataRoot = $SessionPath.StartsWith($DataRootFull, [StringComparison]::OrdinalIgnoreCase)
if (-not $IsInsideDataRoot -or (Split-Path -Leaf $SessionPath) -notlike "session-*") {
  throw "Recorded session data path is outside the managed session-data directory. Refusing cleanup: $SessionPath"
}
if (Test-Path -LiteralPath $SessionPath) { Remove-Item -LiteralPath $SessionPath -Recurse -Force }
Remove-Item -LiteralPath $StatePath -Force
Write-Host "Stopped managed Obscura process (PID $ProcessId) and removed its temporary session storage."
