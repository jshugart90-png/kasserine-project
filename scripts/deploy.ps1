# Run after: gh auth login && vercel login
# Creates GitHub repo and triggers first Vercel production deploy.

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "Checking GitHub auth..."
gh auth status

Write-Host "Creating/pushing GitHub repo..."
if (-not (git remote get-url origin 2>$null)) {
  gh repo create kasserine-project --public --source=. --remote=origin --push --description "Socratic AI coach for leaders"
} else {
  git push -u origin main
}

Write-Host "Deploying to Vercel production..."
vercel --prod

Write-Host "Done. Add env vars in Vercel Dashboard if not set yet — see DEPLOY.md"
