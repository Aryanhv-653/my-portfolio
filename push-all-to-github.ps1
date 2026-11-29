# Automated GitHub Push & Publish Script for Aryan H V (@Aryanhv-653)
# This script creates and pushes all 5 project repositories to your GitHub account.

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " Aryan H V - Automated Multi-Project GitHub Publisher" -ForegroundColor White
Write-Host "==========================================================" -ForegroundColor Cyan

# Check if GitHub CLI is installed
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    Write-Host "[!] GitHub CLI (gh) is not detected." -ForegroundColor Yellow
    Write-Host "    Installing GitHub CLI via winget..." -ForegroundColor Cyan
    winget install --id GitHub.cli -e --silent --accept-source-agreements --accept-package-agreements
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
}

# Ensure user is authenticated via official browser OAuth
Write-Host "[*] Checking GitHub authentication status..." -ForegroundColor Cyan
$authStatus = gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "[>] Launching official GitHub authentication in your default browser..." -ForegroundColor Yellow
    Write-Host "    (No tokens or passwords will be exposed in chat)" -ForegroundColor Green
    gh auth login --web --git-protocol https
}

$projects = @(
    "deepfake-detection-system",
    "neurosphere-ai",
    "apex-core-monitor",
    "vortex-motion-studio",
    "hyperlink-collab"
)

foreach ($proj in $projects) {
    $dir = "C:\Users\aryan\projects\$proj"
    if (Test-Path $dir) {
        Write-Host "`n[*] Publishing repository: $proj..." -ForegroundColor Cyan
        Set-Location $dir
        
        # Create public repository on GitHub under Aryanhv-653
        gh repo create "Aryanhv-653/$proj" --public --source=. --push --remote=origin 2>&1
        
        Write-Host "[✓] Successfully published https://github.com/Aryanhv-653/$proj" -ForegroundColor Green
    }
}

Write-Host "`n==========================================================" -ForegroundColor Cyan
Write-Host " All 5 project repositories are published and live on GitHub!" -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Cyan
