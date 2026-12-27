# PERSONAL SKYDIVE — STATIC FILE AUDIT
# File: build-release.ps1
# Role: Build, installation, update, diagnostics or release tooling.
# Declarations: no function/class declarations detected by static scanner
# Imports/dependencies detected: none detected
# Execution context: Rust workspace; root package and desktop crate are built with Cargo on Windows x64. For a specific module, see imports and symbol references in FILE_AUDIT.md.
# Full path/function/import inventory: FILE_AUDIT.md
# Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
param([string]$ReleaseTag)

$ErrorActionPreference = 'Stop'
Push-Location $PSScriptRoot
try {
    $version = (Get-Content -Raw -LiteralPath desktop/tauri.conf.json | ConvertFrom-Json).version
    if ($ReleaseTag -and $ReleaseTag -cne "v$version") {
        throw "Release tag $ReleaseTag does not match the app version v$version."
    }

    cargo build --locked --release -p windows-skydive-gui --features portable
    if ($LASTEXITCODE) { throw 'Portable build failed.' }

    New-Item -ItemType Directory -Force dist | Out-Null
    Copy-Item -LiteralPath target/release/windows-skydive-gui.exe -Destination dist/Windows-Skydive.exe -Force
    $hash = (Get-FileHash -LiteralPath dist/Windows-Skydive.exe -Algorithm SHA256).Hash
    "$hash  Windows-Skydive.exe" | Set-Content -LiteralPath dist/SHA256SUMS.txt -Encoding ascii
}
finally {
    Pop-Location
}
