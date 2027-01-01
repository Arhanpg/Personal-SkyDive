$ErrorActionPreference = "Stop"
. (Join-Path $PSScriptRoot "credential-store.ps1")

$testId = [Guid]::NewGuid().ToString("N")
$firstTarget = "PersonalSkyDive/Obscura/Test/$testId/session-one"
$secondTarget = "PersonalSkyDive/Obscura/Test/$testId/session-two"
$first = $null
$second = $null
$firstReloaded = $null
$secondReloaded = $null

try {
  $first = New-ObscuraCdpCredentialToken -TargetName $firstTarget
  $second = New-ObscuraCdpCredentialToken -TargetName $secondTarget
  $firstReloaded = Get-ObscuraCdpCredentialToken -TargetName $firstTarget
  $secondReloaded = Get-ObscuraCdpCredentialToken -TargetName $secondTarget

  foreach ($token in @($first, $second, $firstReloaded, $secondReloaded)) {
    if ($token -notmatch '^[a-f0-9]{64}$') {
      throw "Credential Manager did not return a 256-bit lowercase hexadecimal token."
    }
  }
  if ($first -ceq $second) {
    throw "Two independent Obscura sessions received the same bearer token."
  }
  if ($first -cne $firstReloaded -or $second -cne $secondReloaded) {
    throw "Credential Manager did not preserve each session token independently."
  }

  $idempotent = Get-OrCreateObscuraCdpToken -TargetName $firstTarget
  if ($idempotent -cne $first) {
    throw "The compatibility Get-OrCreate helper unexpectedly rotated an existing target."
  }

  Remove-ObscuraCdpCredentialToken -TargetName $firstTarget
  if ($null -ne (Get-ObscuraCdpCredentialToken -TargetName $firstTarget)) {
    throw "The first session credential was not removed."
  }
  if ((Get-ObscuraCdpCredentialToken -TargetName $secondTarget) -cne $second) {
    throw "Removing the first session also affected the second session credential."
  }

  Write-Host "PASS: per-session token uniqueness, independent reads, isolated revocation and Get-OrCreate compatibility."
}
finally {
  $first = $null
  $second = $null
  $firstReloaded = $null
  $secondReloaded = $null
  Remove-ObscuraCdpCredentialToken -TargetName $firstTarget
  Remove-ObscuraCdpCredentialToken -TargetName $secondTarget
  if ($null -ne (Get-ObscuraCdpCredentialToken -TargetName $firstTarget) -or
      $null -ne (Get-ObscuraCdpCredentialToken -TargetName $secondTarget)) {
    throw "One or more disposable Obscura test credentials were not removed."
  }
}
