$repoUrl = "https://github.com/chinaling1/lyhforzi.git"

Write-Host "=== GitHub Upload Script ===" -ForegroundColor Cyan
Write-Host ""

Write-Host "Step 1: Checking Git status..." -ForegroundColor Yellow
git status

Write-Host ""
Write-Host "Step 2: Setting remote URL..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin $repoUrl
git remote -v

Write-Host ""
Write-Host "Step 3: Adding all files..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "Step 4: Creating commit..." -ForegroundColor Yellow
$commitMsg = Read-Host "Enter commit message (press Enter for default)"
if ([string]::IsNullOrWhiteSpace($commitMsg)) {
    $commitMsg = "Update: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
}
git commit -m $commitMsg

Write-Host ""
Write-Host "Step 5: Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "Trying direct connection..." -ForegroundColor Gray
git push -u origin main 2>$null

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "Direct connection failed, trying mirror..." -ForegroundColor Yellow
    
    git remote set-url origin "https://mirror.ghproxy.com/https://github.com/chinaling1/lyhforzi.git"
    git push -u origin main 2>$null
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "Mirror also failed. Please try:" -ForegroundColor Red
        Write-Host "1. Enable VPN and run this script again" -ForegroundColor White
        Write-Host "2. Use GitHub Desktop client" -ForegroundColor White
        Write-Host "3. Set Git proxy: git config --global http.proxy http://127.0.0.1:PORT" -ForegroundColor White
    } else {
        Write-Host ""
        Write-Host "Push successful!" -ForegroundColor Green
        git remote set-url origin $repoUrl
    }
} else {
    Write-Host ""
    Write-Host "Push successful!" -ForegroundColor Green
}

Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
