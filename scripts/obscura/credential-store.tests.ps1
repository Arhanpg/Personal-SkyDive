$ErrorActionPreference = "Stop"
. (Join-Path $PSScriptRoot "credential-store.ps1")

$target = "PersonalSkyDive/Obscura/Test/$([Guid]::NewGuid().ToString('N'))"
try {
  $first = Get-OrCreateObscuraCdpToken -TargetName $target
  $second = Get-OrCreateObscuraCdpToken -TargetName $target
  $loaded = Get-ObscuraCdpCredentialToken -TargetName $target

  if ($first -notmatch '^[a-f0-9]{64}$') {
    throw "Credential Manager did not return a 256-bit hex token."
  }
  if ($first -cne $second -or $first -cne $loaded) {
    throw "Credential Manager token read/write round-trip did not preserve the value."
  }

  Write-Host "PASS: Windows Credential Manager token create/read/idempotency."
}
finally {
  Remove-ObscuraCdpCredentialToken -TargetName $target
  if ($null -ne (Get-ObscuraCdpCredentialToken -TargetName $target)) {
    throw "Test credential was not removed."
  }
}
