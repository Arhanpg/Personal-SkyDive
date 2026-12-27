param([string]$RepoRoot = "")

$ErrorActionPreference = "Stop"
if (-not $RepoRoot) { $RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path }

$expected = [ordered]@{
    "01-opensky" = 515
    "02-open-skydive-valen" = 395
    "03-windows-skydive" = 51
    "04-openskydive-thinkflow" = 966
    "05-localdive" = 342
    "06-freefall-windows" = 447
    "07-zerodrag" = 123
    "08-opendive-elreco" = 522
    "09-opendive-bothari" = 223
    "10-jiwa" = 369
}
$sidecars = @("PROJECT_AUDIT.md", "FILE_AUDIT.md", "FILE_AUDIT.csv", "FUNCTION_AUDIT.csv", "UPSTREAM.md")
$failed = $false

foreach ($id in $expected.Keys) {
    $project = Join-Path $RepoRoot ("implementations/" + $id)
    $source = Join-Path $project "source"
    if (-not (Test-Path $source -PathType Container)) {
        Write-Host "FAIL $id : source directory missing" -ForegroundColor Red
        $failed = $true
        continue
    }
    $actual = @(Get-ChildItem -LiteralPath $source -File -Recurse).Count
    $missing = @($sidecars | Where-Object { -not (Test-Path (Join-Path $project $_) -PathType Leaf) })
    if ($actual -ne $expected[$id] -or $missing.Count -gt 0) {
        Write-Host ("FAIL {0}: expected {1}, found {2}; missing sidecars: {3}" -f $id, $expected[$id], $actual, ($missing -join ", ")) -ForegroundColor Red
        $failed = $true
    } else {
        Write-Host ("PASS {0}: {1} source files and all audit sidecars" -f $id, $actual) -ForegroundColor Green
    }
}

$indexPath = Join-Path $RepoRoot "docs/SOURCE_INDEX.csv"
if (-not (Test-Path $indexPath -PathType Leaf)) { throw "Missing docs/SOURCE_INDEX.csv" }
$index = @(Import-Csv -LiteralPath $indexPath)
$archiveFiles = ($index | Measure-Object -Property files -Sum).Sum
$annotated = ($index | Measure-Object -Property annotated_files -Sum).Sum
$functions = ($index | Measure-Object -Property functions_ast_or_regex -Sum).Sum
$types = ($index | Measure-Object -Property classes_or_types -Sum).Sum
if ($index.Count -ne 10 -or $archiveFiles -ne 4402 -or $annotated -ne 3093 -or $functions -ne 35511 -or $types -ne 3024) {
    Write-Host "FAIL source index totals" -ForegroundColor Red
    $failed = $true
} else {
    Write-Host "PASS source index: 4,402 files; 3,093 annotated; 35,511 declarations; 3,024 types" -ForegroundColor Green
}

$manifestPath = Join-Path $RepoRoot "docs/SOURCE_BINARY_ASSET_MANIFEST.csv"
if (-not (Test-Path $manifestPath -PathType Leaf)) { throw "Missing docs/SOURCE_BINARY_ASSET_MANIFEST.csv" }
$binary = @(Import-Csv -LiteralPath $manifestPath)
$binaryBytes = ($binary | Measure-Object -Property size_bytes -Sum).Sum
if ($binary.Count -ne 449 -or $binaryBytes -ne 306596520) {
    Write-Host ("FAIL binary manifest: rows={0}, bytes={1}" -f $binary.Count, $binaryBytes) -ForegroundColor Red
    $failed = $true
} else {
    Write-Host "PASS binary manifest: 449 assets; 306,596,520 bytes" -ForegroundColor Green
}

if ($failed) { throw "Source import verification failed." }
Write-Host "Source import verification passed. No upstream application was executed." -ForegroundColor Green
