# PowerShell script to automatically stage, commit, and push local changes every 30 minutes
$repoDir = "C:\Users\Aishwarya\.gemini\antigravity\scratch\aishwarya-scrapbook-stories"
$git = "C:\Program Files\Git\cmd\git.exe"

Set-Location $repoDir

# Stage all changes
& $git add -A

# Check if there are uncommitted changes
& $git diff --cached --quiet
$hasChanges = ($LASTEXITCODE -ne 0)

if ($hasChanges) {
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    Write-Output "[$timestamp] Detected local changes. Committing..."
    & $git commit -m "Auto-sync: $timestamp"
} else {
    Write-Output "No new uncommitted local changes."
}

# Push local commits to origin main
Write-Output "Pushing to GitHub origin main..."
& $git push origin main 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Output "Successfully synced to GitHub."
} else {
    Write-Output "Push pending or authentication required."
}
