[CmdletBinding()]
param(
  [ValidateRange(1024, 65535)]
  [int]$Port = 9222,
  [string]$InstallRoot = (Join-Path $env:LOCALAPPDATA "PersonalSkyDive\Obscura"),
  [ValidateRange(5, 180)]
  [int]$ReadyTimeoutSeconds = 30
)

$ErrorActionPreference = "Stop"
if ($PSVersionTable.PSVersion -lt [version]"7.4.0") {
  throw "Obscura startup requires PowerShell 7.4+ so the CDP token can be passed only to the child process environment."
}
. (Join-Path $PSScriptRoot "credential-store.ps1")

function Stop-ObscuraProcessHandle {
  [CmdletBinding()]
  param(
    [Parameter()]
    [System.Diagnostics.Process]$Process
  )

  if ($null -eq $Process) { return }
  try {
    if ($Process.HasExited) { return }
    $Process.Kill()
    if (-not $Process.WaitForExit(15000)) {
      throw "Managed Obscura process did not exit after termination was requested."
    }
  } catch {
    if (-not $Process.HasExited) {
      throw "Could not terminate the exact managed Obscura process handle: $($_.Exception.Message)"
    }
  }
}

$InstallRoot = [System.IO.Path]::GetFullPath($InstallRoot)
$Executable = Join-Path $InstallRoot "bin\obscura.exe"
$ManifestPath = Join-Path $InstallRoot "install-manifest.json"
$RuntimeRoot = Join-Path $InstallRoot "runtime-state"
$DataRoot = Join-Path $InstallRoot "session-data"
$StatePath = Join-Path $RuntimeRoot "obscura-$Port.json"
$BaseUri = "http://127.0.0.1:$Port"

if (-not (Test-Path -LiteralPath $Executable -PathType Leaf) -or
    -not (Test-Path -LiteralPath $ManifestPath -PathType Leaf)) {
  throw "Obscura is not installed. Run pnpm browser:obscura:setup first."
}

if (Test-Path -LiteralPath $StatePath -PathType Leaf) {
  $ExistingState = Get-Content -Raw -LiteralPath $StatePath | ConvertFrom-Json
  $ExistingProcess = Get-Process -Id ([int]$ExistingState.processId) -ErrorAction SilentlyContinue
  if ($ExistingProcess) {
    throw "A Personal-SkyDive-managed Obscura process is already recorded for port $Port (PID $($ExistingState.processId))."
  }

  $OldSessionPath = [System.IO.Path]::GetFullPath([string]$ExistingState.sessionDataPath)
  $Separator = [System.IO.Path]::DirectorySeparatorChar
  $AlternateSeparator = [System.IO.Path]::AltDirectorySeparatorChar
  $DataRootFull = [System.IO.Path]::GetFullPath($DataRoot).TrimEnd([char[]]@($Separator, $AlternateSeparator)) + $Separator
  $OldSessionName = Split-Path -Leaf $OldSessionPath
  $OldSessionMatch = [regex]::Match($OldSessionName, '^session-(?<id>[0-9a-f]{32})
  $OldCredentialTarget = [string]$ExistingState.credentialTarget
  $ExpectedOldCredentialTarget = "PersonalSkyDive/Obscura/CDP/$OldSessionId"
  if ($OldCredentialTarget -cne $ExpectedOldCredentialTarget) {
    throw "Stale Obscura state credential target does not match its session directory. Refusing cleanup."
  }

  if (Test-Path -LiteralPath $OldSessionPath) {
    Remove-Item -LiteralPath $OldSessionPath -Recurse -Force
  }
  Remove-ObscuraCdpCredentialToken -TargetName $OldCredentialTarget
  Remove-Item -LiteralPath $StatePath -Force
}

$Manifest = Get-Content -Raw -LiteralPath $ManifestPath | ConvertFrom-Json
$ActualHash = (Get-FileHash -Algorithm SHA256 -LiteralPath $Executable).Hash.ToLowerInvariant()
if ($ActualHash -ne $Manifest.sha256) {
  throw "Installed Obscura executable hash differs from install-manifest.json. Re-run setup."
}
if ($Manifest.revision -ne "d7f03a4f6effda4907c6ea2464120dc30bff32c5") {
  throw "Unexpected Obscura source revision in install manifest."
}

$Probe = $null
try {
  $Probe = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Parse("127.0.0.1"), $Port)
  $Probe.Start()
} catch {
  throw "Port $Port is already in use. No process was started."
} finally {
  if ($Probe) { $Probe.Stop() }
}

New-Item -ItemType Directory -Force -Path $RuntimeRoot, $DataRoot | Out-Null
$SessionId = [Guid]::NewGuid().ToString("N")
$SessionData = Join-Path $DataRoot "session-$SessionId"
$StdoutLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stdout.log"
$StderrLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stderr.log"
$CdpCredentialTarget = "PersonalSkyDive/Obscura/CDP/$SessionId"
$StateTemporaryPath = "$StatePath.tmp"

$CdpToken = $null
$CdpHeaders = $null
$ChildEnvironment = $null
$Process = $null
$VersionInfo = $null
$LastError = $null

try {
  New-Item -ItemType Directory -Force -Path $SessionData | Out-Null
  $CdpToken = New-ObscuraCdpCredentialToken -TargetName $CdpCredentialTarget
  $TokenIsBlank = [string]::IsNullOrWhiteSpace($CdpToken)
  $TokenHasWrongLength = $null -eq $CdpToken -or $CdpToken.Length -ne 64
  $TokenIsMalformed = $false
  if (-not $TokenIsBlank -and -not $TokenHasWrongLength) {
    $TokenIsMalformed = $CdpToken -notmatch "^[a-f0-9]{64}$"
  }
  if ($TokenIsBlank -or $TokenHasWrongLength -or $TokenIsMalformed) {
    throw "Windows Credential Manager returned an invalid session CDP token. Startup is disabled."
  }
  $CdpHeaders = @{ Authorization = "Bearer $CdpToken" }

  # Bind explicitly to loopback. Do not pass private-network, file-access, stealth, proxy or identity flags.
  # Start-Process joins ArgumentList entries into one command line. Use a single
  # formatted string so paths containing spaces remain one quoted argument.
  $Arguments = 'serve --host 127.0.0.1 --port {0} --workers 1 --storage-dir "{1}"' -f $Port, $SessionData
  $ChildEnvironment = @{
    OBSCURA_CDP_TOKEN = $CdpToken
    OBSCURA_ALLOW_PRIVATE_NETWORK = $null
    OBSCURA_CDP_ALLOWED_ORIGINS = $null
  }

  try {
    $Process = Start-Process -FilePath $Executable -ArgumentList $Arguments -PassThru -WindowStyle Hidden -RedirectStandardOutput $StdoutLog -RedirectStandardError $StderrLog -Environment $ChildEnvironment
  } catch {
    throw "Could not start the managed Obscura process: $($_.Exception.Message)"
  } finally {
    # Keep the secret out of the parent environment and release local references
    # after Start-Process has inherited its private child environment block.
    if ($ChildEnvironment) { $ChildEnvironment.Clear() }
    $CdpToken = $null
  }

  $Deadline = [DateTime]::UtcNow.AddSeconds($ReadyTimeoutSeconds)
  while ([DateTime]::UtcNow -lt $Deadline) {
    $Process.Refresh()
    if ($Process.HasExited) {
      $LastError = "Obscura exited with code $($Process.ExitCode). See $StderrLog"
      break
    }

    try {
      $VersionInfo = Invoke-RestMethod -Method Get -Uri "$BaseUri/json/version" -Headers $CdpHeaders -TimeoutSec 2
      $WebSocket = [Uri]$VersionInfo.webSocketDebuggerUrl
      if ($WebSocket.Scheme -ne "ws" -or
          $WebSocket.Host -ne "127.0.0.1" -or
          $WebSocket.Port -ne $Port -or
          -not [string]::IsNullOrEmpty($WebSocket.UserInfo)) {
        throw "CDP discovery returned a WebSocket endpoint outside the expected loopback origin."
      }
      break
    } catch {
      $LastError = $_.Exception.Message
      Start-Sleep -Milliseconds 400
    }
  }

  # The token is no longer needed after the authenticated readiness probe.
  $CdpHeaders = $null
  if (-not $VersionInfo) {
    Stop-ObscuraProcessHandle -Process $Process
    throw "Obscura did not become ready on loopback port $Port. $LastError"
  }

  $State = [ordered]@{
    schemaVersion = "1.0.0"
    provider = "obscura"
    processId = $Process.Id
    processStartTimeUtc = $Process.StartTime.ToUniversalTime().ToString("o")
    executable = $Executable
    port = $Port
    host = "127.0.0.1"
    webSocketDebuggerUrl = $VersionInfo.webSocketDebuggerUrl
    sessionDataPath = $SessionData
    stdoutLog = $StdoutLog
    stderrLog = $StderrLog
    startedAtUtc = [DateTime]::UtcNow.ToString("o")
    sourceRevision = $Manifest.revision
    credentialTarget = $CdpCredentialTarget
  }
  $State | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $StateTemporaryPath -Encoding UTF8
  Move-Item -LiteralPath $StateTemporaryPath -Destination $StatePath -Force
} catch {
  $StartupFailure = $_
  $CdpHeaders = $null
  $CleanupFailure = $null
  try {
    Stop-ObscuraProcessHandle -Process $Process
  } catch {
    $CleanupFailure = $_.Exception.Message
  } finally {
    try {
      Remove-ObscuraCdpCredentialToken -TargetName $CdpCredentialTarget
    } catch {
      if ($CleanupFailure) {
        $CleanupFailure = "$CleanupFailure; credential revocation failed: $($_.Exception.Message)"
      } else {
        $CleanupFailure = "Credential revocation failed: $($_.Exception.Message)"
      }
    }

    $ProcessStopped = $null -eq $Process
    if ($Process) { $ProcessStopped = $Process.HasExited }
    if ($ProcessStopped -and (Test-Path -LiteralPath $SessionData)) {
      Remove-Item -LiteralPath $SessionData -Recurse -Force
    }
    if (Test-Path -LiteralPath $StateTemporaryPath) {
      Remove-Item -LiteralPath $StateTemporaryPath -Force
    }
  }

  if ($CleanupFailure) {
    throw "Obscura startup failed ($($StartupFailure.Exception.Message)); cleanup also reported: $CleanupFailure."
  }
  throw $StartupFailure
} finally {
  $CdpToken = $null
  $CdpHeaders = $null
  if ($ChildEnvironment) { $ChildEnvironment.Clear() }
}

Write-Host "Obscura is ready on loopback:"
Write-Host "  CDP endpoint: $BaseUri"
Write-Host "  WebSocket: $($VersionInfo.webSocketDebuggerUrl)"
Write-Host "  PID: $($Process.Id)"
Write-Host "  Session storage: $SessionData"
Write-Host "Stop with: pnpm browser:obscura:stop"
)
  if (-not $OldSessionPath.StartsWith($DataRootFull, [StringComparison]::OrdinalIgnoreCase) -or
      -not $OldSessionMatch.Success) {
    throw "Stale Obscura state points outside a valid managed session-data directory. Refusing cleanup."
  }
  $OldSessionId = $OldSessionMatch.Groups["id"].Value
  $OldCredentialTarget = [string]$ExistingState.credentialTarget
  $ExpectedOldCredentialTarget = "PersonalSkyDive/Obscura/CDP/$OldSessionId"
  if ($OldCredentialTarget -cne $ExpectedOldCredentialTarget) {
    throw "Stale Obscura state credential target does not match its session directory. Refusing cleanup."
  }

  if (Test-Path -LiteralPath $OldSessionPath) {
    Remove-Item -LiteralPath $OldSessionPath -Recurse -Force
  }
  Remove-ObscuraCdpCredentialToken -TargetName $OldCredentialTarget
  Remove-Item -LiteralPath $StatePath -Force
}

$Manifest = Get-Content -Raw -LiteralPath $ManifestPath | ConvertFrom-Json
$ActualHash = (Get-FileHash -Algorithm SHA256 -LiteralPath $Executable).Hash.ToLowerInvariant()
if ($ActualHash -ne $Manifest.sha256) {
  throw "Installed Obscura executable hash differs from install-manifest.json. Re-run setup."
}
if ($Manifest.revision -ne "d7f03a4f6effda4907c6ea2464120dc30bff32c5") {
  throw "Unexpected Obscura source revision in install manifest."
}

$Probe = $null
try {
  $Probe = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Parse("127.0.0.1"), $Port)
  $Probe.Start()
} catch {
  throw "Port $Port is already in use. No process was started."
} finally {
  if ($Probe) { $Probe.Stop() }
}

New-Item -ItemType Directory -Force -Path $RuntimeRoot, $DataRoot | Out-Null
$SessionId = [Guid]::NewGuid().ToString("N")
$SessionData = Join-Path $DataRoot "session-$SessionId"
$StdoutLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stdout.log"
$StderrLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stderr.log"
$CdpCredentialTarget = "PersonalSkyDive/Obscura/CDP/$SessionId"
$StateTemporaryPath = "$StatePath.tmp"

$CdpToken = $null
$CdpHeaders = $null
$ChildEnvironment = $null
$Process = $null
$VersionInfo = $null
$LastError = $null

try {
  New-Item -ItemType Directory -Force -Path $SessionData | Out-Null
  $CdpToken = New-ObscuraCdpCredentialToken -TargetName $CdpCredentialTarget
  if ([string]::IsNullOrWhiteSpace($CdpToken) -or
      $CdpToken.Length -ne 64 -or
      $CdpToken -notmatch '^[a-f0-9]{64}$') {
    throw "Windows Credential Manager returned an invalid session CDP token. Startup is disabled."
  }
  $CdpHeaders = @{ Authorization = "Bearer $CdpToken" }

  # Bind explicitly to loopback. Do not pass private-network, file-access, stealth, proxy or identity flags.
  $Arguments = @(
    "serve",
    "--host", "127.0.0.1",
    "--port", "$Port",
    "--workers", "1",
    "--storage-dir", ('"' + $SessionData + '"')
  )
  $ChildEnvironment = @{
    OBSCURA_CDP_TOKEN = $CdpToken
    OBSCURA_ALLOW_PRIVATE_NETWORK = $null
    OBSCURA_CDP_ALLOWED_ORIGINS = $null
  }

  try {
    $Process = Start-Process -FilePath $Executable -ArgumentList $Arguments -PassThru -WindowStyle Hidden -RedirectStandardOutput $StdoutLog -RedirectStandardError $StderrLog -Environment $ChildEnvironment
  } catch {
    throw "Could not start the managed Obscura process: $($_.Exception.Message)"
  } finally {
    # Keep the secret out of the parent environment and release local references
    # after Start-Process has inherited its private child environment block.
    if ($ChildEnvironment) { $ChildEnvironment.Clear() }
    $CdpToken = $null
  }

  $Deadline = [DateTime]::UtcNow.AddSeconds($ReadyTimeoutSeconds)
  while ([DateTime]::UtcNow -lt $Deadline) {
    $Process.Refresh()
    if ($Process.HasExited) {
      $LastError = "Obscura exited with code $($Process.ExitCode). See $StderrLog"
      break
    }

    try {
      $VersionInfo = Invoke-RestMethod -Method Get -Uri "$BaseUri/json/version" -Headers $CdpHeaders -TimeoutSec 2
      $WebSocket = [Uri]$VersionInfo.webSocketDebuggerUrl
      if ($WebSocket.Scheme -ne "ws" -or
          $WebSocket.Host -ne "127.0.0.1" -or
          $WebSocket.Port -ne $Port -or
          -not [string]::IsNullOrEmpty($WebSocket.UserInfo)) {
        throw "CDP discovery returned a WebSocket endpoint outside the expected loopback origin."
      }
      break
    } catch {
      $LastError = $_.Exception.Message
      Start-Sleep -Milliseconds 400
    }
  }

  # The token is no longer needed after the authenticated readiness probe.
  $CdpHeaders = $null
  if (-not $VersionInfo) {
    Stop-ObscuraProcessHandle -Process $Process
    throw "Obscura did not become ready on loopback port $Port. $LastError"
  }

  $State = [ordered]@{
    schemaVersion = "1.0.0"
    provider = "obscura"
    processId = $Process.Id
    processStartTimeUtc = $Process.StartTime.ToUniversalTime().ToString("o")
    executable = $Executable
    port = $Port
    host = "127.0.0.1"
    webSocketDebuggerUrl = $VersionInfo.webSocketDebuggerUrl
    sessionDataPath = $SessionData
    stdoutLog = $StdoutLog
    stderrLog = $StderrLog
    startedAtUtc = [DateTime]::UtcNow.ToString("o")
    sourceRevision = $Manifest.revision
    credentialTarget = $CdpCredentialTarget
  }
  $State | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $StateTemporaryPath -Encoding UTF8
  Move-Item -LiteralPath $StateTemporaryPath -Destination $StatePath -Force
} catch {
  $StartupFailure = $_
  $CdpHeaders = $null
  $CleanupFailure = $null
  try {
    Stop-ObscuraProcessHandle -Process $Process
  } catch {
    $CleanupFailure = $_.Exception.Message
  } finally {
    try {
      Remove-ObscuraCdpCredentialToken -TargetName $CdpCredentialTarget
    } catch {
      if ($CleanupFailure) {
        $CleanupFailure = "$CleanupFailure; credential revocation failed: $($_.Exception.Message)"
      } else {
        $CleanupFailure = "Credential revocation failed: $($_.Exception.Message)"
      }
    }

    $ProcessStopped = $null -eq $Process
    if ($Process) { $ProcessStopped = $Process.HasExited }
    if ($ProcessStopped -and (Test-Path -LiteralPath $SessionData)) {
      Remove-Item -LiteralPath $SessionData -Recurse -Force
    }
    if (Test-Path -LiteralPath $StateTemporaryPath) {
      Remove-Item -LiteralPath $StateTemporaryPath -Force
    }
  }

  if ($CleanupFailure) {
    throw "Obscura startup failed ($($StartupFailure.Exception.Message)); cleanup also reported: $CleanupFailure."
  }
  throw $StartupFailure
} finally {
  $CdpToken = $null
  $CdpHeaders = $null
  if ($ChildEnvironment) { $ChildEnvironment.Clear() }
}

Write-Host "Obscura is ready on loopback:"
Write-Host "  CDP endpoint: $BaseUri"
Write-Host "  WebSocket: $($VersionInfo.webSocketDebuggerUrl)"
Write-Host "  PID: $($Process.Id)"
Write-Host "  Session storage: $SessionData"
Write-Host "Stop with: pnpm browser:obscura:stop"
