# Windows Credential Manager integration for the Obscura CDP bearer token.
# This protects the token at rest. It is NOT a same-user process-isolation boundary:
# another process running as the same logon identity may be able to read the same
# generic credential. Keep the Obscura capability PLANNED until the separate
# restricted-service/AppContainer broker and ACL-protected IPC are implemented.

$ErrorActionPreference = "Stop"

if (-not ("PersonalSkyDive.ObscuraCredentialApi" -as [type])) {
  Add-Type -TypeDefinition @'
using System;
using System.ComponentModel;
using System.Runtime.InteropServices;
using System.Runtime.InteropServices.ComTypes;

namespace PersonalSkyDive
{
    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    public struct NativeCredential
    {
        public uint Flags;
        public uint Type;
        [MarshalAs(UnmanagedType.LPWStr)] public string TargetName;
        [MarshalAs(UnmanagedType.LPWStr)] public string Comment;
        public FILETIME LastWritten;
        public uint CredentialBlobSize;
        public IntPtr CredentialBlob;
        public uint Persist;
        public uint AttributeCount;
        public IntPtr Attributes;
        [MarshalAs(UnmanagedType.LPWStr)] public string TargetAlias;
        [MarshalAs(UnmanagedType.LPWStr)] public string UserName;
    }

    public static class ObscuraCredentialApi
    {
        public const uint GenericCredential = 1;
        public const uint PersistLocalMachine = 2;
        public const int NotFound = 1168;

        [DllImport("Advapi32.dll", EntryPoint = "CredReadW", CharSet = CharSet.Unicode, SetLastError = true)]
        [return: MarshalAs(UnmanagedType.Bool)]
        public static extern bool CredRead(string target, uint type, uint flags, out IntPtr credential);

        [DllImport("Advapi32.dll", EntryPoint = "CredWriteW", CharSet = CharSet.Unicode, SetLastError = true)]
        [return: MarshalAs(UnmanagedType.Bool)]
        public static extern bool CredWrite(ref NativeCredential credential, uint flags);

        [DllImport("Advapi32.dll", EntryPoint = "CredDeleteW", CharSet = CharSet.Unicode, SetLastError = true)]
        [return: MarshalAs(UnmanagedType.Bool)]
        public static extern bool CredDelete(string target, uint type, uint flags);

        [DllImport("Advapi32.dll", EntryPoint = "CredFree")]
        public static extern void CredFree(IntPtr buffer);
    }
}
'@ -Language CSharp
}

function Get-ObscuraCdpCredentialToken {
  [CmdletBinding()]
  param(
    [Parameter()]
    [ValidateNotNullOrEmpty()]
    [string]$TargetName = "PersonalSkyDive/Obscura/CDP"
  )

  $pointer = [IntPtr]::Zero
  $found = [PersonalSkyDive.ObscuraCredentialApi]::CredRead(
    $TargetName,
    [PersonalSkyDive.ObscuraCredentialApi]::GenericCredential,
    0,
    [ref]$pointer
  )
  if (-not $found) {
    $code = [Runtime.InteropServices.Marshal]::GetLastWin32Error()
    if ($code -eq [PersonalSkyDive.ObscuraCredentialApi]::NotFound) { return $null }
    throw [ComponentModel.Win32Exception]::new($code, "Windows Credential Manager could not read the Obscura credential.")
  }

  try {
    $entry = [Runtime.InteropServices.Marshal]::PtrToStructure(
      $pointer,
      [type][PersonalSkyDive.NativeCredential]
    )
    if ($entry.CredentialBlobSize -lt 32 -or $entry.CredentialBlobSize -gt 4096) {
      throw "Stored Obscura credential has an invalid length."
    }
    $bytes = [byte[]]::new([int]$entry.CredentialBlobSize)
    [Runtime.InteropServices.Marshal]::Copy($entry.CredentialBlob, $bytes, 0, $bytes.Length)
    $token = [Text.Encoding]::ASCII.GetString($bytes)
    [Array]::Clear($bytes, 0, $bytes.Length)
    if ($token -notmatch '^[A-Fa-f0-9]{64}$') {
      throw "Stored Obscura credential is malformed; remove it and create a new one."
    }
    return $token.ToLowerInvariant()
  }
  finally {
    [PersonalSkyDive.ObscuraCredentialApi]::CredFree($pointer)
  }
}

function New-ObscuraCdpCredentialToken {
  [CmdletBinding()]
  param(
    [Parameter()]
    [ValidateNotNullOrEmpty()]
    [string]$TargetName = "PersonalSkyDive/Obscura/CDP"
  )

  $random = [byte[]]::new(32)
  $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
  try {
    $rng.GetBytes($random)
  }
  finally {
    $rng.Dispose()
  }

  $token = -join ($random | ForEach-Object { $_.ToString("x2") })
  $blob = [Text.Encoding]::ASCII.GetBytes($token)
  $blobPointer = [IntPtr]::Zero
  try {
    $blobPointer = [Runtime.InteropServices.Marshal]::AllocHGlobal($blob.Length)
    [Runtime.InteropServices.Marshal]::Copy($blob, 0, $blobPointer, $blob.Length)
    $credential = [PersonalSkyDive.NativeCredential]::new()
    $credential.Type = [PersonalSkyDive.ObscuraCredentialApi]::GenericCredential
    $credential.TargetName = $TargetName
    $credential.Comment = "Personal-SkyDive Obscura local CDP credential"
    $credential.CredentialBlobSize = [uint32]$blob.Length
    $credential.CredentialBlob = $blobPointer
    $credential.Persist = [PersonalSkyDive.ObscuraCredentialApi]::PersistLocalMachine
    $credential.UserName = "Personal-SkyDive"
    $written = [PersonalSkyDive.ObscuraCredentialApi]::CredWrite([ref]$credential, 0)
    if (-not $written) {
      $code = [Runtime.InteropServices.Marshal]::GetLastWin32Error()
      throw [ComponentModel.Win32Exception]::new($code, "Windows Credential Manager could not store the Obscura credential.")
    }
  }
  finally {
    if ($blobPointer -ne [IntPtr]::Zero) {
      [Runtime.InteropServices.Marshal]::ZeroFreeGlobalAllocUnicode($blobPointer)
      # ZeroFreeGlobalAllocUnicode is for Unicode allocations; clear the exact
      # ASCII byte range before releasing the unmanaged buffer.
      [Runtime.InteropServices.Marshal]::FreeHGlobal($blobPointer)
    }
    [Array]::Clear($blob, 0, $blob.Length)
    [Array]::Clear($random, 0, $random.Length)
  }
  return $token
}

function Get-OrCreateObscuraCdpToken {
  [CmdletBinding()]
  param(
    [Parameter()]
    [ValidateNotNullOrEmpty()]
    [string]$TargetName = "PersonalSkyDive/Obscura/CDP"
  )

  $mutex = [Threading.Mutex]::new($false, "Local\PersonalSkyDive.Obscura.CdpCredential")
  $locked = $false
  try {
    try {
      $locked = $mutex.WaitOne([TimeSpan]::FromSeconds(15))
    }
    catch [Threading.AbandonedMutexException] {
      $locked = $true
    }
    if (-not $locked) { throw "Timed out waiting for the Obscura credential lock." }

    $existing = Get-ObscuraCdpCredentialToken -TargetName $TargetName
    if ($existing) { return $existing }
    return New-ObscuraCdpCredentialToken -TargetName $TargetName
  }
  finally {
    if ($locked) { $mutex.ReleaseMutex() }
    $mutex.Dispose()
  }
}

function Remove-ObscuraCdpCredentialToken {
  [CmdletBinding()]
  param(
    [Parameter()]
    [ValidateNotNullOrEmpty()]
    [string]$TargetName = "PersonalSkyDive/Obscura/CDP"
  )

  $deleted = [PersonalSkyDive.ObscuraCredentialApi]::CredDelete(
    $TargetName,
    [PersonalSkyDive.ObscuraCredentialApi]::GenericCredential,
    0
  )
  if (-not $deleted) {
    $code = [Runtime.InteropServices.Marshal]::GetLastWin32Error()
    if ($code -ne [PersonalSkyDive.ObscuraCredentialApi]::NotFound) {
      throw [ComponentModel.Win32Exception]::new($code, "Windows Credential Manager could not delete the Obscura credential.")
    }
  }
}
