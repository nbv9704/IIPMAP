# Push branch to origin
# Usage: .\push-branch.ps1

Write-Host "🚀 Pushing branch to origin..." -ForegroundColor Cyan

# Get current branch name
$branch = git rev-parse --abbrev-ref HEAD
Write-Host "📌 Current branch: $branch" -ForegroundColor Yellow

# Push to origin
Write-Host "⬆️  Pushing to origin/$branch..." -ForegroundColor Green
git push -u origin $branch

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Successfully pushed to origin/$branch" -ForegroundColor Green
    Write-Host ""
    Write-Host "🔗 Create merge request at:" -ForegroundColor Cyan
    Write-Host "   https://git.iipmap.com/iipmap/feiipmap/-/merge_requests/new?merge_request[source_branch]=$branch" -ForegroundColor Blue
} else {
    Write-Host "❌ Failed to push. Please check your credentials." -ForegroundColor Red
    Write-Host ""
    Write-Host "💡 Tips:" -ForegroundColor Yellow
    Write-Host "   1. Make sure you have access to the repository" -ForegroundColor White
    Write-Host "   2. Check your Git credentials" -ForegroundColor White
    Write-Host "   3. Try: git config --global credential.helper store" -ForegroundColor White
}
