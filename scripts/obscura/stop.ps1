[CmdletBinding()]
param(
  [ValidateRange(1024, 65535)]
  [int]$Port = 9222,
  [string]$InstallRoot = (Join-Path $env:LOCALAPPDATA "PersonalSkyDive\Obscura")
)

$ErrorActionPreference = "Stop"
. (Join-Path $PSScriptRoot "credential-store.ps1")

$InstallRoot = [System.IO.Path]::GetFullPath($InstallRoot)
$StatePath = Join-Path (Join-Path $InstallRoot "runtime-state") "obscura-$Port.json"
$DataRoot = Join-Path $InstallRoot "session-data"

if (-not (Test-Path -LiteralPath $StatePath -PathType Leaf)) {
  Write-Host "No Personal-SkyDive-managed Obscura process is recorded for port $Port."
  exit 0
}

$State = Get-Content -Raw -LiteralPath $StatePath | ConvertFrom-Json
$CredentialTarget = [string]$State.credentialTarget
if (-not [string]::IsNullOrWhiteSpace($CredentialTarget) -and
    $CredentialTarget -notmatch '^PersonalSkyDive/Obscura/CDP/[0-9a-f]{32}$') {
  throw "Recorded Obscura credential target is invalid. Refusing credential cleanup."
}

$ManagedProcessId = [int]$State.processId
if ($ManagedProcessId -le 0) {
  throw "Recorded Obscura process ID is invalid."
}
if ([string]::IsNullOrWhiteSpace([string]$State.processStartTimeUtc)) {
  throw "Recorded Obscura process start time is missing. Refusing to risk terminating a reused PID."
}
try {
  $RecordedProcessStartUtc = [DateTimeOffset]::Parse([string]$State.processStartTimeUtc).UtcDateTime
} catch {
  throw "Recorded Obscura process start time is invalid. Refusing to terminate a process."
}

$SessionPath = [System.IO.Path]::GetFullPath([string]$State.sessionDataPath)
$DataRootFull = [System.IO.Path]::GetFullPath($DataRoot).TrimEnd([char[]]@("\", "/")) + [System.IO.Path]::DirectorySeparatorChar
$SessionName = Split-Path -Leaf $SessionPath
$SessionMatch = [regex]::Match($SessionName, '^session-(?<id>[0-9a-f]{32})
if ($CredentialTarget -cne $ExpectedCredentialTarget) {
  throw "Recorded credential target does not match the recorded session directory. Refusing cleanup."
}


$ExpectedExecutable = [System.IO.Path]::GetFullPath([string]$State.executable)
$Process = Get-Process -Id $ManagedProcessId -ErrorAction SilentlyContinue
if ($Process) {
  $ActualExecutable = $null
  try {
    $ActualExecutable = [System.IO.Path]::GetFullPath($Process.MainModule.FileName)
  }
  catch {
    throw "Could not verify PID $ManagedProcessId executable path. Refusing to terminate it."
  }

  if (-not [String]::Equals($ActualExecutable, $ExpectedExecutable, [StringComparison]::OrdinalIgnoreCase)) {
    throw "PID $ManagedProcessId no longer refers to the recorded Obscura executable. Refusing to terminate it."
  }
  $ActualProcessStartUtc = $Process.StartTime.ToUniversalTime()
  if ($ActualProcessStartUtc.Ticks -ne $RecordedProcessStartUtc.Ticks) {
    throw "PID $ManagedProcessId has a different process start time. Refusing to terminate a potentially reused PID."
  }

  # Kill through the already-open Process handle. Stop-Process -Id would
  # re-resolve the numeric PID and reintroduce a PID-reuse race after validation.
  $TerminationFailure = $null
  try {
    $Process.Kill()
    if (-not $Process.WaitForExit(15000)) {
      throw "Managed Obscura process did not exit after termination was requested."
    }
  }
  catch {
    if (-not $Process.HasExited) {
      $TerminationFailure = $_.Exception.Message
    }
  }

  if ($TerminationFailure) {
    try {
      Remove-ObscuraCdpCredentialToken -TargetName $CredentialTarget
    } catch {
      $TerminationFailure = "$TerminationFailure; credential revocation also failed: $($_.Exception.Message)"
    }
    throw "Could not terminate the verified Obscura process (PID $ManagedProcessId): $TerminationFailure. Session data and runtime state were preserved for a safe retry; credential revocation was attempted."
  }
}


if (Test-Path -LiteralPath $SessionPath) {
  Remove-Item -LiteralPath $SessionPath -Recurse -Force
}
if (-not [string]::IsNullOrWhiteSpace($CredentialTarget)) {
  Remove-ObscuraCdpCredentialToken -TargetName $CredentialTarget
}
Remove-Item -LiteralPath $StatePath -Force
Write-Host "Stopped managed Obscura process (PID $ManagedProcessId), revoked its session credential and removed temporary storage."
)
if (-not $SessionPath.StartsWith($DataRootFull, [StringComparison]::OrdinalIgnoreCase) -or
    -not $SessionMatch.Success) {
  throw "Recorded session data path is outside a valid managed session-data directory. Refusing cleanup: $SessionPath"
}

$ExpectedCredentialTarget = "PersonalSkyDive/Obscura/CDP/$($SessionMatch.Groups["id"].Value)"
if ($CredentialTarget -cne $ExpectedCredentialTarget) {
  throw "Recorded credential target does not match the recorded session directory. Refusing cleanup."
}


$ExpectedExecutable = [System.IO.Path]::GetFullPath([string]$State.executable)
$Process = Get-Process -Id $ManagedProcessId -ErrorAction SilentlyContinue
if ($Process) {
  $ActualExecutable = $null
  try {
    $ActualExecutable = [System.IO.Path]::GetFullPath($Process.MainModule.FileName)
  }
  catch {
    throw "Could not verify PID $ManagedProcessId executable path. Refusing to terminate it."
  }

  if (-not [String]::Equals($ActualExecutable, $ExpectedExecutable, [StringComparison]::OrdinalIgnoreCase)) {
    throw "PID $ManagedProcessId no longer refers to the recorded Obscura executable. Refusing to terminate it."
  }
  $ActualProcessStartUtc = $Process.StartTime.ToUniversalTime()
  if ($ActualProcessStartUtc.Ticks -ne $RecordedProcessStartUtc.Ticks) {
    throw "PID $ManagedProcessId has a different process start time. Refusing to terminate a potentially reused PID."
  }

  # Kill through the already-open Process handle. Stop-Process -Id would
  # re-resolve the numeric PID and reintroduce a PID-reuse race after validation.
  $TerminationFailure = $null
  try {
    $Process.Kill()
    if (-not $Process.WaitForExit(15000)) {
      throw "Managed Obscura process did not exit after termination was requested."
    }
  }
  catch {
    if (-not $Process.HasExited) {
      $TerminationFailure = $_.Exception.Message
    }
  }

  if ($TerminationFailure) {
    try {
      Remove-ObscuraCdpCredentialToken -TargetName $CredentialTarget
    } catch {
      $TerminationFailure = "$TerminationFailure; credential revocation also failed: $($_.Exception.Message)"
    }
    throw "Could not terminate the verified Obscura process (PID $ManagedProcessId): $TerminationFailure. Session data and runtime state were preserved for a safe retry; credential revocation was attempted."
  }
}


if (Test-Path -LiteralPath $SessionPath) {
  Remove-Item -LiteralPath $SessionPath -Recurse -Force
}
if (-not [string]::IsNullOrWhiteSpace($CredentialTarget)) {
  Remove-ObscuraCdpCredentialToken -TargetName $CredentialTarget
}
Remove-Item -LiteralPath $StatePath -Force
Write-Host "Stopped managed Obscura process (PID $ManagedProcessId), revoked its session credential and removed temporary storage."
