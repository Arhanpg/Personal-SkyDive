param([string]$CommitMessage = "Import and audit ten Skydive desktop-agent source snapshots")
$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
function Invoke-Git { param([string[]]$Arguments); & git @Arguments; if ($LASTEXITCODE -ne 0) { throw "Git command failed: git $($Arguments -join ' ')" } }
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "Install Git for Windows first." }
if (-not (Test-Path (Join-Path $repoRoot ".git"))) { throw "Run this inside a cloned Personal-SkyDive repository." }
Push-Location $repoRoot
try {
  $origin = (& git remote get-url origin).Trim()
  if ($LASTEXITCODE -ne 0 -or $origin -notmatch "github\.com[:/]Arhanpg/Personal-SkyDive(?:\.git)?$") { throw "Wrong origin remote: $origin" }
  $branch = (& git branch --show-current).Trim()
  if ($branch -ne "main") { throw "Switch to main first. Current branch: $branch" }
  $ids = @("01-opensky","02-open-skydive-valen","03-windows-skydive","04-openskydive-thinkflow","05-localdive","06-freefall-windows","07-zerodrag","08-opendive-elreco","09-opendive-bothari","10-jiwa")
  foreach ($id in $ids) {
    $folder = Join-Path $repoRoot ("implementations/" + $id)
    foreach ($required in @("source/README.md","PROJECT_AUDIT.md","FILE_AUDIT.md","FILE_AUDIT.csv","FUNCTION_AUDIT.csv","UPSTREAM.md")) {
      $path = Join-Path $folder $required
      if (-not (Test-Path $path -PathType Leaf)) { throw "Missing required bundle file: $path" }
    }
  }
  $dirs = @(Get-ChildItem (Join-Path $repoRoot "implementations") -Directory | Where-Object { $_.Name -match "^\d{2}-" })
  if ($dirs.Count -ne 10) { throw "Expected 10 ranked project folders; found $($dirs.Count)." }
  $large = @(Get-ChildItem (Join-Path $repoRoot "implementations") -Recurse -File | Where-Object { $_.Length -ge 100MB })
  if ($large.Count -gt 0) { throw "A file is at least 100 MB; GitHub will reject it. Inspect the files before continuing." }
  Invoke-Git @("fetch","origin","main")
  & git merge-base --is-ancestor origin/main HEAD
  if ($LASTEXITCODE -ne 0) { throw "Local main is behind/diverged. Run git pull --ff-only origin main before importing." }
  if (-not (git config user.name) -or -not (git config user.email)) { throw "Set git user.name and git user.email first." }
  Invoke-Git @("add","--","implementations/","README.md","AUDIT_SUMMARY.md","SECURITY_REVIEW.md","scripts/push-audited-sources.ps1")
  Invoke-Git @("diff","--cached","--check")
  $staged = @(git diff --cached --name-only)
  if ($staged.Count -eq 0) { Write-Host "No source changes to commit."; return }
  Write-Host ("Files staged: " + $staged.Count) -ForegroundColor Green
  Invoke-Git @("commit","-m",$CommitMessage)
  Invoke-Git @("push","origin","main")
  Write-Host "Audited source snapshots pushed to Arhanpg/Personal-SkyDive:main." -ForegroundColor Green
} finally { Pop-Location }