[CmdletBinding()]
param(
  [string]$InstallRoot = (Join-Path $env:RUNNER_TEMP "PersonalSkyDive\ObscuraLiveSmoke"),
  [ValidateRange(1024, 65535)]
  [int]$Port = 9235
)

$ErrorActionPreference = "Stop"
if ($PSVersionTable.PSVersion -lt [version]"7.4.0") {
  throw "The live Obscura smoke test requires PowerShell 7.4+."
}

$InstallRoot = [System.IO.Path]::GetFullPath($InstallRoot)
$RepoRoot = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot "..\.."))
$BaseUri = "http://127.0.0.1:$Port"
$CredentialStore = Join-Path $PSScriptRoot "credential-store.ps1"
$SetupScript = Join-Path $PSScriptRoot "setup.ps1"
$StartScript = Join-Path $PSScriptRoot "start.ps1"
$StopScript = Join-Path $PSScriptRoot "stop.ps1"
$NodeScript = Join-Path $PSScriptRoot "live-adapter-smoke.mjs"
$started = $false
$token = $null
$credentialTarget = $null
$http = $null

. $CredentialStore

try {
  Write-Host "Building the pinned Obscura revision for the live CDP smoke test."
  & $SetupScript -InstallRoot $InstallRoot

  & $StartScript -InstallRoot $InstallRoot -Port $Port
  $started = $true

  $statePath = Join-Path (Join-Path $InstallRoot "runtime-state") "obscura-$Port.json"
  $state = Get-Content -Raw -LiteralPath $statePath | ConvertFrom-Json
  $credentialTarget = [string]$state.credentialTarget
  if ($credentialTarget -notmatch '^PersonalSkyDive/Obscura/CDP/[0-9a-f]{32}

  $handler = [System.Net.Http.HttpClientHandler]::new()
  $handler.AllowAutoRedirect = $false
  $http = [System.Net.Http.HttpClient]::new($handler)

  $unauthenticated = $http.GetAsync("$BaseUri/json/version").GetAwaiter().GetResult()
  if ($unauthenticated.StatusCode -ne [System.Net.HttpStatusCode]::Unauthorized) {
    throw "Unauthenticated CDP discovery was not rejected with HTTP 401."
  }
  $unauthenticated.Dispose()

  $wrongRequest = [System.Net.Http.HttpRequestMessage]::new([System.Net.Http.HttpMethod]::Get, "$BaseUri/json/version")
  $wrongRequest.Headers.Authorization = [System.Net.Http.Headers.AuthenticationHeaderValue]::new("Bearer", ("0" * 64))
  $wrong = $http.SendAsync($wrongRequest).GetAwaiter().GetResult()
  if ($wrong.StatusCode -ne [System.Net.HttpStatusCode]::Unauthorized) {
    throw "CDP discovery accepted an incorrect bearer token."
  }
  $wrong.Dispose()
  $wrongRequest.Dispose()

  $node = (Get-Command node.exe -ErrorAction Stop).Source
  $childEnvironment = @{
    CI_OBSCURA_CDP_TOKEN = $token
    CI_OBSCURA_CDP_ENDPOINT = $BaseUri
  }
  $nodeProcess = Start-Process -FilePath $node -ArgumentList @($NodeScript) -WorkingDirectory $RepoRoot -PassThru -Wait -NoNewWindow -Environment $childEnvironment
  $childEnvironment.Clear()
  if ($nodeProcess.ExitCode -ne 0) {
    throw "Live Obscura adapter smoke test failed with exit code $($nodeProcess.ExitCode)."
  }

  Write-Host "PASS: pinned Obscura source build, token-required CDP discovery, invalid-token rejection, and live browser.read adapter session."
}
finally {
  $token = $null
  if ($null -ne $http) { $http.Dispose() }
  try {
    if ($started) {
      & $StopScript -InstallRoot $InstallRoot -Port $Port
      if ($credentialTarget -and $null -ne (Get-ObscuraCdpCredentialToken -TargetName $credentialTarget)) {
        throw "Stop did not revoke the per-session Obscura credential."
      }
    }
  }
  finally {
    if (-not [string]::IsNullOrWhiteSpace($env:RUNNER_TEMP)) {
      $runnerTempRoot = [System.IO.Path]::GetFullPath($env:RUNNER_TEMP).TrimEnd("\") + "\"
      if ($InstallRoot.StartsWith($runnerTempRoot, [StringComparison]::OrdinalIgnoreCase)) {
        Remove-Item -LiteralPath $InstallRoot -Recurse -Force -ErrorAction SilentlyContinue
      }
    }
  }
}
) {
    throw "Managed Obscura state did not contain a valid session credential target."
  }
  $token = Get-ObscuraCdpCredentialToken -TargetName $credentialTarget
  if ([string]::IsNullOrWhiteSpace($token) -or $token.Length -ne 64 -or $token -notmatch '^[a-f0-9]{64}

  $handler = [System.Net.Http.HttpClientHandler]::new()
  $handler.AllowAutoRedirect = $false
  $http = [System.Net.Http.HttpClient]::new($handler)

  $unauthenticated = $http.GetAsync("$BaseUri/json/version").GetAwaiter().GetResult()
  if ($unauthenticated.StatusCode -ne [System.Net.HttpStatusCode]::Unauthorized) {
    throw "Unauthenticated CDP discovery was not rejected with HTTP 401."
  }
  $unauthenticated.Dispose()

  $wrongRequest = [System.Net.Http.HttpRequestMessage]::new([System.Net.Http.HttpMethod]::Get, "$BaseUri/json/version")
  $wrongRequest.Headers.Authorization = [System.Net.Http.Headers.AuthenticationHeaderValue]::new("Bearer", ("0" * 64))
  $wrong = $http.SendAsync($wrongRequest).GetAwaiter().GetResult()
  if ($wrong.StatusCode -ne [System.Net.HttpStatusCode]::Unauthorized) {
    throw "CDP discovery accepted an incorrect bearer token."
  }
  $wrong.Dispose()
  $wrongRequest.Dispose()

  $node = (Get-Command node.exe -ErrorAction Stop).Source
  $childEnvironment = @{
    CI_OBSCURA_CDP_TOKEN = $token
    CI_OBSCURA_CDP_ENDPOINT = $BaseUri
  }
  $nodeProcess = Start-Process -FilePath $node -ArgumentList @($NodeScript) -WorkingDirectory $RepoRoot -PassThru -Wait -NoNewWindow -Environment $childEnvironment
  $childEnvironment.Clear()
  if ($nodeProcess.ExitCode -ne 0) {
    throw "Live Obscura adapter smoke test failed with exit code $($nodeProcess.ExitCode)."
  }

  Write-Host "PASS: pinned Obscura source build, token-required CDP discovery, invalid-token rejection, and live browser.read adapter session."
}
finally {
  $token = $null
  if ($null -ne $http) { $http.Dispose() }
  try {
    if ($started) {
      & $StopScript -InstallRoot $InstallRoot -Port $Port
    }
  }
  finally {
    Remove-ObscuraCdpCredentialToken
    if (-not [string]::IsNullOrWhiteSpace($env:RUNNER_TEMP)) {
      $runnerTempRoot = [System.IO.Path]::GetFullPath($env:RUNNER_TEMP).TrimEnd("\") + "\"
      if ($InstallRoot.StartsWith($runnerTempRoot, [StringComparison]::OrdinalIgnoreCase)) {
        Remove-Item -LiteralPath $InstallRoot -Recurse -Force -ErrorAction SilentlyContinue
      }
    }
  }
}
) {
    throw "Credential Manager returned an invalid live-test session token."
  }

  $handler = [System.Net.Http.HttpClientHandler]::new()
  $handler.AllowAutoRedirect = $false
  $http = [System.Net.Http.HttpClient]::new($handler)

  $unauthenticated = $http.GetAsync("$BaseUri/json/version").GetAwaiter().GetResult()
  if ($unauthenticated.StatusCode -ne [System.Net.HttpStatusCode]::Unauthorized) {
    throw "Unauthenticated CDP discovery was not rejected with HTTP 401."
  }
  $unauthenticated.Dispose()

  $wrongRequest = [System.Net.Http.HttpRequestMessage]::new([System.Net.Http.HttpMethod]::Get, "$BaseUri/json/version")
  $wrongRequest.Headers.Authorization = [System.Net.Http.Headers.AuthenticationHeaderValue]::new("Bearer", ("0" * 64))
  $wrong = $http.SendAsync($wrongRequest).GetAwaiter().GetResult()
  if ($wrong.StatusCode -ne [System.Net.HttpStatusCode]::Unauthorized) {
    throw "CDP discovery accepted an incorrect bearer token."
  }
  $wrong.Dispose()
  $wrongRequest.Dispose()

  $node = (Get-Command node.exe -ErrorAction Stop).Source
  $childEnvironment = @{
    CI_OBSCURA_CDP_TOKEN = $token
    CI_OBSCURA_CDP_ENDPOINT = $BaseUri
  }
  $nodeProcess = Start-Process -FilePath $node -ArgumentList @($NodeScript) -WorkingDirectory $RepoRoot -PassThru -Wait -NoNewWindow -Environment $childEnvironment
  $childEnvironment.Clear()
  if ($nodeProcess.ExitCode -ne 0) {
    throw "Live Obscura adapter smoke test failed with exit code $($nodeProcess.ExitCode)."
  }

  Write-Host "PASS: pinned Obscura source build, token-required CDP discovery, invalid-token rejection, and live browser.read adapter session."
}
finally {
  $token = $null
  if ($null -ne $http) { $http.Dispose() }
  try {
    if ($started) {
      & $StopScript -InstallRoot $InstallRoot -Port $Port
    }
  }
  finally {
    Remove-ObscuraCdpCredentialToken
    if (-not [string]::IsNullOrWhiteSpace($env:RUNNER_TEMP)) {
      $runnerTempRoot = [System.IO.Path]::GetFullPath($env:RUNNER_TEMP).TrimEnd("\") + "\"
      if ($InstallRoot.StartsWith($runnerTempRoot, [StringComparison]::OrdinalIgnoreCase)) {
        Remove-Item -LiteralPath $InstallRoot -Recurse -Force -ErrorAction SilentlyContinue
      }
    }
  }
}
