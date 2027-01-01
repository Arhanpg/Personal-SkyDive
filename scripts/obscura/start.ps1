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
$InstallRoot = [System.IO.Path]::GetFullPath($InstallRoot)
$Executable = Join-Path $InstallRoot "bin\obscura.exe"
$ManifestPath = Join-Path $InstallRoot "install-manifest.json"
$RuntimeRoot = Join-Path $InstallRoot "runtime-state"
$DataRoot = Join-Path $InstallRoot "session-data"
$StatePath = Join-Path $RuntimeRoot "obscura-$Port.json"
$BaseUri = "http://127.0.0.1:$Port"

if (-not (Test-Path $Executable -PathType Leaf) -or -not (Test-Path $ManifestPath -PathType Leaf)) {
  throw "Obscura is not installed. Run pnpm browser:obscura:setup first."
}
if (Test-Path $StatePath) {
  $ExistingState = Get-Content -Raw -LiteralPath $StatePath | ConvertFrom-Json
  $ExistingProcess = Get-Process -Id ([int]$ExistingState.processId) -ErrorAction SilentlyContinue
  if ($ExistingProcess) {
    throw "A Personal-SkyDive-managed Obscura process is already recorded for port $Port (PID $($ExistingState.processId))."
  }
  $OldSessionPath = [System.IO.Path]::GetFullPath([string]$ExistingState.sessionDataPath)
  $Separator = [System.IO.Path]::DirectorySeparatorChar
  $AlternateSeparator = [System.IO.Path]::AltDirectorySeparatorChar
  $DataRootFull = [System.IO.Path]::GetFullPath($DataRoot).TrimEnd([char[]]@($Separator, $AlternateSeparator)) + $Separator
  if (-not $OldSessionPath.StartsWith($DataRootFull, [StringComparison]::OrdinalIgnoreCase) -or
      (Split-Path -Leaf $OldSessionPath) -notlike "session-*") {
    throw "Stale Obscura state points outside the managed session-data directory. Refusing cleanup."
  }
  if (Test-Path -LiteralPath $OldSessionPath) {
    Remove-Item -LiteralPath $OldSessionPath -Recurse -Force
  }
  $OldCredentialTarget = [string]$ExistingState.credentialTarget
  if (-not [string]::IsNullOrWhiteSpace($OldCredentialTarget)) {
    if ($OldCredentialTarget -notmatch '^PersonalSkyDive/Obscura/CDP/[0-9a-f]{32}
}
$Manifest = Get-Content -Raw -LiteralPath $ManifestPath | ConvertFrom-Json
$ActualHash = (Get-FileHash -Algorithm SHA256 -LiteralPath $Executable).Hash.ToLowerInvariant()
if ($ActualHash -ne $Manifest.sha256) { throw "Installed Obscura executable hash differs from install-manifest.json. Re-run setup." }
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
$CdpCredentialTarget = "PersonalSkyDive/Obscura/CDP/$SessionId"
$CdpToken = New-ObscuraCdpCredentialToken -TargetName $CdpCredentialTarget
if ([string]::IsNullOrWhiteSpace($CdpToken) -or $CdpToken.Length -ne 64 -or $CdpToken -notmatch '^[a-f0-9]{64}
New-Item -ItemType Directory -Force -Path $SessionData | Out-Null
$StdoutLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stdout.log"
$StderrLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stderr.log"

# Bind explicitly to loopback. Do not pass private-network, file-access, stealth, proxy or identity flags.
$Arguments = @("serve", "--host", "127.0.0.1", "--port", "$Port", "--workers", "1", "--storage-dir", ('"' + $SessionData + '"'))
$ChildEnvironment = @{
  OBSCURA_CDP_TOKEN = $CdpToken
  OBSCURA_ALLOW_PRIVATE_NETWORK = $null
  OBSCURA_CDP_ALLOWED_ORIGINS = $null
}
try {
  $Process = Start-Process -FilePath $Executable -ArgumentList $Arguments -PassThru -WindowStyle Hidden -RedirectStandardOutput $StdoutLog -RedirectStandardError $StderrLog -Environment $ChildEnvironment
} catch {
  $ChildEnvironment.Clear()
  $CdpToken = $null
  $CdpHeaders = $null
  Remove-ObscuraCdpCredentialToken -TargetName $CdpCredentialTarget
  if (Test-Path -LiteralPath $SessionData) { Remove-Item -LiteralPath $SessionData -Recurse -Force }
  throw
}
# Keep the token out of the parent process environment and release local references
# as soon as the child process has inherited its private environment block.
$ChildEnvironment.Clear()
$CdpToken = $null
$Deadline = [DateTime]::UtcNow.AddSeconds($ReadyTimeoutSeconds)
$VersionInfo = $null
$LastError = $null

while ([DateTime]::UtcNow -lt $Deadline) {
  $Process.Refresh()
  if ($Process.HasExited) {
    $LastError = "Obscura exited with code $($Process.ExitCode). See $StderrLog"
    break
  }
  try {
    $VersionInfo = Invoke-RestMethod -Method Get -Uri "$BaseUri/json/version" -Headers $CdpHeaders -TimeoutSec 2
    $WebSocket = [Uri]$VersionInfo.webSocketDebuggerUrl
    if ($WebSocket.Scheme -ne "ws" -or $WebSocket.Host -ne "127.0.0.1" -or $WebSocket.Port -ne $Port) {
      throw "CDP discovery returned a WebSocket endpoint outside 127.0.0.1:$Port."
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
  Stop-Process -Id $Process.Id -Force -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 500
  if (Test-Path $SessionData) { Remove-Item -LiteralPath $SessionData -Recurse -Force }
  Remove-ObscuraCdpCredentialToken -TargetName $CdpCredentialTarget
  throw "Obscura did not become ready on loopback port $Port. $LastError"
}

$State = [ordered]@{
  schemaVersion = "1.0.0"
  provider = "obscura"
  processId = $Process.Id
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
$TemporaryState = "$StatePath.tmp"
try {
  $State | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $TemporaryState -Encoding UTF8
  Move-Item -LiteralPath $TemporaryState -Destination $StatePath -Force
} catch {
  Stop-Process -Id $Process.Id -Force -ErrorAction SilentlyContinue
  Remove-ObscuraCdpCredentialToken -TargetName $CdpCredentialTarget
  if (Test-Path -LiteralPath $SessionData) { Remove-Item -LiteralPath $SessionData -Recurse -Force }
  throw
}

Write-Host "Obscura is ready on loopback:"
Write-Host "  CDP endpoint: $BaseUri"
Write-Host "  WebSocket: $($VersionInfo.webSocketDebuggerUrl)"
Write-Host "  PID: $($Process.Id)"
Write-Host "  Session storage: $SessionData"
Write-Host "Stop with: pnpm browser:obscura:stop"
) {
      throw "Stale Obscura state contains an invalid credential target. Refusing credential cleanup."
    }
    Remove-ObscuraCdpCredentialToken -TargetName $OldCredentialTarget
  }
  Remove-Item -LiteralPath $StatePath -Force
}
$Manifest = Get-Content -Raw -LiteralPath $ManifestPath | ConvertFrom-Json
$ActualHash = (Get-FileHash -Algorithm SHA256 -LiteralPath $Executable).Hash.ToLowerInvariant()
if ($ActualHash -ne $Manifest.sha256) { throw "Installed Obscura executable hash differs from install-manifest.json. Re-run setup." }
if ($Manifest.revision -ne "d7f03a4f6effda4907c6ea2464120dc30bff32c5") {
  throw "Unexpected Obscura source revision in install manifest."
}

 . (Join-Path $PSScriptRoot "credential-store.ps1")
$CdpToken = Get-OrCreateObscuraCdpToken
if ([string]::IsNullOrWhiteSpace($CdpToken) -or $CdpToken.Length -lt 32 -or $CdpToken -match "\s") {
  throw "Windows Credential Manager returned an invalid Obscura CDP token. Startup is disabled."
}
$CdpHeaders = @{ Authorization = "Bearer $CdpToken" }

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
New-Item -ItemType Directory -Force -Path $SessionData | Out-Null
$StdoutLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stdout.log"
$StderrLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stderr.log"

# Bind explicitly to loopback. Do not pass private-network, file-access, stealth, proxy or identity flags.
$Arguments = @("serve", "--host", "127.0.0.1", "--port", "$Port", "--workers", "1", "--storage-dir", ('"' + $SessionData + '"'))
$ChildEnvironment = @{
  OBSCURA_CDP_TOKEN = $CdpToken
  OBSCURA_ALLOW_PRIVATE_NETWORK = $null
  OBSCURA_CDP_ALLOWED_ORIGINS = $null
}
$Process = Start-Process -FilePath $Executable -ArgumentList $Arguments -PassThru -WindowStyle Hidden -RedirectStandardOutput $StdoutLog -RedirectStandardError $StderrLog -Environment $ChildEnvironment
# Keep the token out of the parent process environment and release local references
# as soon as the child process has inherited its private environment block.
$ChildEnvironment.Clear()
$CdpToken = $null
$Deadline = [DateTime]::UtcNow.AddSeconds($ReadyTimeoutSeconds)
$VersionInfo = $null
$LastError = $null

while ([DateTime]::UtcNow -lt $Deadline) {
  $Process.Refresh()
  if ($Process.HasExited) {
    $LastError = "Obscura exited with code $($Process.ExitCode). See $StderrLog"
    break
  }
  try {
    $VersionInfo = Invoke-RestMethod -Method Get -Uri "$BaseUri/json/version" -Headers $CdpHeaders -TimeoutSec 2
    $WebSocket = [Uri]$VersionInfo.webSocketDebuggerUrl
    if ($WebSocket.Scheme -ne "ws" -or $WebSocket.Host -ne "127.0.0.1" -or $WebSocket.Port -ne $Port) {
      throw "CDP discovery returned a WebSocket endpoint outside 127.0.0.1:$Port."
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
  Stop-Process -Id $Process.Id -Force -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 500
  if (Test-Path $SessionData) { Remove-Item -LiteralPath $SessionData -Recurse -Force }
  throw "Obscura did not become ready on loopback port $Port. $LastError"
}

$State = [ordered]@{
  schemaVersion = "1.0.0"
  provider = "obscura"
  processId = $Process.Id
  executable = $Executable
  port = $Port
  host = "127.0.0.1"
  webSocketDebuggerUrl = $VersionInfo.webSocketDebuggerUrl
  sessionDataPath = $SessionData
  stdoutLog = $StdoutLog
  stderrLog = $StderrLog
  startedAtUtc = [DateTime]::UtcNow.ToString("o")
  sourceRevision = $Manifest.revision
}
$TemporaryState = "$StatePath.tmp"
$State | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $TemporaryState -Encoding UTF8
Move-Item -LiteralPath $TemporaryState -Destination $StatePath -Force

Write-Host "Obscura is ready on loopback:"
Write-Host "  CDP endpoint: $BaseUri"
Write-Host "  WebSocket: $($VersionInfo.webSocketDebuggerUrl)"
Write-Host "  PID: $($Process.Id)"
Write-Host "  Session storage: $SessionData"
Write-Host "Stop with: pnpm browser:obscura:stop"
) {
  Remove-ObscuraCdpCredentialToken -TargetName $CdpCredentialTarget
  throw "Windows Credential Manager returned an invalid session CDP token. Startup is disabled."
}
$CdpHeaders = @{ Authorization = "Bearer $CdpToken" }
$SessionData = Join-Path $DataRoot "session-$SessionId"
New-Item -ItemType Directory -Force -Path $SessionData | Out-Null
$StdoutLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stdout.log"
$StderrLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stderr.log"

# Bind explicitly to loopback. Do not pass private-network, file-access, stealth, proxy or identity flags.
$Arguments = @("serve", "--host", "127.0.0.1", "--port", "$Port", "--workers", "1", "--storage-dir", ('"' + $SessionData + '"'))
$ChildEnvironment = @{
  OBSCURA_CDP_TOKEN = $CdpToken
  OBSCURA_ALLOW_PRIVATE_NETWORK = $null
  OBSCURA_CDP_ALLOWED_ORIGINS = $null
}
$Process = Start-Process -FilePath $Executable -ArgumentList $Arguments -PassThru -WindowStyle Hidden -RedirectStandardOutput $StdoutLog -RedirectStandardError $StderrLog -Environment $ChildEnvironment
# Keep the token out of the parent process environment and release local references
# as soon as the child process has inherited its private environment block.
$ChildEnvironment.Clear()
$CdpToken = $null
$Deadline = [DateTime]::UtcNow.AddSeconds($ReadyTimeoutSeconds)
$VersionInfo = $null
$LastError = $null

while ([DateTime]::UtcNow -lt $Deadline) {
  $Process.Refresh()
  if ($Process.HasExited) {
    $LastError = "Obscura exited with code $($Process.ExitCode). See $StderrLog"
    break
  }
  try {
    $VersionInfo = Invoke-RestMethod -Method Get -Uri "$BaseUri/json/version" -Headers $CdpHeaders -TimeoutSec 2
    $WebSocket = [Uri]$VersionInfo.webSocketDebuggerUrl
    if ($WebSocket.Scheme -ne "ws" -or $WebSocket.Host -ne "127.0.0.1" -or $WebSocket.Port -ne $Port) {
      throw "CDP discovery returned a WebSocket endpoint outside 127.0.0.1:$Port."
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
  Stop-Process -Id $Process.Id -Force -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 500
  if (Test-Path $SessionData) { Remove-Item -LiteralPath $SessionData -Recurse -Force }
  throw "Obscura did not become ready on loopback port $Port. $LastError"
}

$State = [ordered]@{
  schemaVersion = "1.0.0"
  provider = "obscura"
  processId = $Process.Id
  executable = $Executable
  port = $Port
  host = "127.0.0.1"
  webSocketDebuggerUrl = $VersionInfo.webSocketDebuggerUrl
  sessionDataPath = $SessionData
  stdoutLog = $StdoutLog
  stderrLog = $StderrLog
  startedAtUtc = [DateTime]::UtcNow.ToString("o")
  sourceRevision = $Manifest.revision
}
$TemporaryState = "$StatePath.tmp"
$State | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $TemporaryState -Encoding UTF8
Move-Item -LiteralPath $TemporaryState -Destination $StatePath -Force

Write-Host "Obscura is ready on loopback:"
Write-Host "  CDP endpoint: $BaseUri"
Write-Host "  WebSocket: $($VersionInfo.webSocketDebuggerUrl)"
Write-Host "  PID: $($Process.Id)"
Write-Host "  Session storage: $SessionData"
Write-Host "Stop with: pnpm browser:obscura:stop"
) {
      throw "Stale Obscura state contains an invalid credential target. Refusing credential cleanup."
    }
    Remove-ObscuraCdpCredentialToken -TargetName $OldCredentialTarget
  }
  Remove-Item -LiteralPath $StatePath -Force
}
$Manifest = Get-Content -Raw -LiteralPath $ManifestPath | ConvertFrom-Json
$ActualHash = (Get-FileHash -Algorithm SHA256 -LiteralPath $Executable).Hash.ToLowerInvariant()
if ($ActualHash -ne $Manifest.sha256) { throw "Installed Obscura executable hash differs from install-manifest.json. Re-run setup." }
if ($Manifest.revision -ne "d7f03a4f6effda4907c6ea2464120dc30bff32c5") {
  throw "Unexpected Obscura source revision in install manifest."
}

 . (Join-Path $PSScriptRoot "credential-store.ps1")
$CdpToken = Get-OrCreateObscuraCdpToken
if ([string]::IsNullOrWhiteSpace($CdpToken) -or $CdpToken.Length -lt 32 -or $CdpToken -match "\s") {
  throw "Windows Credential Manager returned an invalid Obscura CDP token. Startup is disabled."
}
$CdpHeaders = @{ Authorization = "Bearer $CdpToken" }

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
New-Item -ItemType Directory -Force -Path $SessionData | Out-Null
$StdoutLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stdout.log"
$StderrLog = Join-Path $RuntimeRoot "obscura-$Port-$SessionId.stderr.log"

# Bind explicitly to loopback. Do not pass private-network, file-access, stealth, proxy or identity flags.
$Arguments = @("serve", "--host", "127.0.0.1", "--port", "$Port", "--workers", "1", "--storage-dir", ('"' + $SessionData + '"'))
$ChildEnvironment = @{
  OBSCURA_CDP_TOKEN = $CdpToken
  OBSCURA_ALLOW_PRIVATE_NETWORK = $null
  OBSCURA_CDP_ALLOWED_ORIGINS = $null
}
$Process = Start-Process -FilePath $Executable -ArgumentList $Arguments -PassThru -WindowStyle Hidden -RedirectStandardOutput $StdoutLog -RedirectStandardError $StderrLog -Environment $ChildEnvironment
# Keep the token out of the parent process environment and release local references
# as soon as the child process has inherited its private environment block.
$ChildEnvironment.Clear()
$CdpToken = $null
$Deadline = [DateTime]::UtcNow.AddSeconds($ReadyTimeoutSeconds)
$VersionInfo = $null
$LastError = $null

while ([DateTime]::UtcNow -lt $Deadline) {
  $Process.Refresh()
  if ($Process.HasExited) {
    $LastError = "Obscura exited with code $($Process.ExitCode). See $StderrLog"
    break
  }
  try {
    $VersionInfo = Invoke-RestMethod -Method Get -Uri "$BaseUri/json/version" -Headers $CdpHeaders -TimeoutSec 2
    $WebSocket = [Uri]$VersionInfo.webSocketDebuggerUrl
    if ($WebSocket.Scheme -ne "ws" -or $WebSocket.Host -ne "127.0.0.1" -or $WebSocket.Port -ne $Port) {
      throw "CDP discovery returned a WebSocket endpoint outside 127.0.0.1:$Port."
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
  Stop-Process -Id $Process.Id -Force -ErrorAction SilentlyContinue
  Start-Sleep -Milliseconds 500
  if (Test-Path $SessionData) { Remove-Item -LiteralPath $SessionData -Recurse -Force }
  throw "Obscura did not become ready on loopback port $Port. $LastError"
}

$State = [ordered]@{
  schemaVersion = "1.0.0"
  provider = "obscura"
  processId = $Process.Id
  executable = $Executable
  port = $Port
  host = "127.0.0.1"
  webSocketDebuggerUrl = $VersionInfo.webSocketDebuggerUrl
  sessionDataPath = $SessionData
  stdoutLog = $StdoutLog
  stderrLog = $StderrLog
  startedAtUtc = [DateTime]::UtcNow.ToString("o")
  sourceRevision = $Manifest.revision
}
$TemporaryState = "$StatePath.tmp"
$State | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $TemporaryState -Encoding UTF8
Move-Item -LiteralPath $TemporaryState -Destination $StatePath -Force

Write-Host "Obscura is ready on loopback:"
Write-Host "  CDP endpoint: $BaseUri"
Write-Host "  WebSocket: $($VersionInfo.webSocketDebuggerUrl)"
Write-Host "  PID: $($Process.Id)"
Write-Host "  Session storage: $SessionData"
Write-Host "Stop with: pnpm browser:obscura:stop"
