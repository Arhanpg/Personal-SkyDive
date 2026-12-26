param([string]$Only = "", [switch]$Force)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$projects = @(
  @{ Id="01-opensky"; Repo="https://github.com/saadkamal/opensky.git"; Branch="main"; Commit="34931880a62bea657eedc57275ec522a5c1ab9f1" },
  @{ Id="02-open-skydive-valen"; Repo="https://github.com/Valen-Team/open-skydive.git"; Branch="main"; Commit="3f4dbd34aea51098aaf75a22dc0d88f8c45a2c00" },
  @{ Id="03-windows-skydive"; Repo="https://github.com/DollarAkshay/Windows-Skydive.git"; Branch="master"; Commit="854a179d646a4604df76f25c94458e86b9bc3d61" },
  @{ Id="04-openskydive-thinkflow"; Repo="https://github.com/ThinkFlowLab/openSkydive.git"; Branch="main"; Commit="f634ef91e06fcb47b4f159ac98a3acbd815d3a44" },
  @{ Id="05-localdive"; Repo="https://github.com/EschatiaLabs/localdive.git"; Branch="main"; Commit="91c420d7b1ff5af93ad87700dccb1b3b48ca9c01" },
  @{ Id="06-freefall-windows"; Repo="https://github.com/voyager67/freefall-windows.git"; Branch="main"; Commit="dd696ddb946320d49cd5db0d38ac40375ae1521e" },
  @{ Id="07-zerodrag"; Repo="https://github.com/GeekLuffy/ZeroDrag.git"; Branch="main"; Commit="093387563446894d4eada32a67bb1870d409bea9" },
  @{ Id="08-opendive-elreco"; Repo="https://github.com/elreco/opendive.git"; Branch="main"; Commit="d7f420d75bf1b73687406d8bf7558ca70d29a88b" },
  @{ Id="09-opendive-bothari"; Repo="https://github.com/BOT-HARI-01/opendive.git"; Branch="main"; Commit="35aa61da877b022552951b30d9ffcd4a3df2afa8" },
  @{ Id="10-jiwa"; Repo="https://github.com/AryaBandhu/jiwa.git"; Branch="main"; Commit="ce31c17e8b9f8cadfa18e2dc3d9d85f2bf56798e" }
)
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "Git was not found. Install Git for Windows and retry." }
if ($Only) { $projects = @($projects | Where-Object { $_.Id -eq $Only }); if ($projects.Count -eq 0) { throw "Unknown project id: $Only" } }
foreach ($p in $projects) {
  $dest = Join-Path $root ("implementations/" + $p.Id + "/source")
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $dest) | Out-Null
  if (Test-Path $dest) {
    $items = @(Get-ChildItem -Force -Path $dest -ErrorAction SilentlyContinue)
    if ($items.Count -gt 0 -and -not $Force) { Write-Warning ("Skipping " + $p.Id + ": source already exists. Review it or pass -Force."); continue }
    if ($Force) { Remove-Item -Recurse -Force $dest }
  }
  Write-Host ("Cloning " + $p.Id) -ForegroundColor Cyan
  git clone --filter=blob:none --no-checkout --single-branch --branch $p.Branch $p.Repo $dest
  if ($LASTEXITCODE -ne 0) { throw ("git clone failed for " + $p.Id) }
  Push-Location $dest
  try {
    git fetch --depth 1 origin $p.Commit
    if ($LASTEXITCODE -ne 0) { throw ("fetch failed for " + $p.Id) }
    git checkout --detach $p.Commit
    if ($LASTEXITCODE -ne 0) { throw ("checkout failed for " + $p.Id) }
    $actual = (git rev-parse HEAD).Trim()
    if ($actual -ne $p.Commit) { throw ("SHA verification failed for " + $p.Id + ": " + $actual) }
    ("Repository: " + $p.Repo + "`nCommit: " + $actual + "`nHydrated: " + (Get-Date -Format o)) | Set-Content -Encoding UTF8 (Join-Path $dest "PERSONAL_SKYDIVE_SNAPSHOT.txt")
    Write-Host ("Verified " + $p.Id + " at " + $actual) -ForegroundColor Green
  } finally { Pop-Location }
}
    # Remove nested Git metadata so these files can be committed as ordinary vendored snapshots
    Remove-Item -Recurse -Force (Join-Path $dest ".git")
    Write-Host "Removed nested Git metadata; source files are ready to be tracked by Personal-SkyDive." -ForegroundColor DarkGray
Write-Host "Hydration complete. Source is under implementations/<id>/source." -ForegroundColor Green