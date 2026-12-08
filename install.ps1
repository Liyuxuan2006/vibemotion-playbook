# Install Vibe Motion Playbook Skill & Asset Vault on Windows
$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

$SkillDest = Join-Path $env:USERPROFILE ".gemini\config\skills\vibemotion-tech-video"
$AssetsDest = Join-Path $env:USERPROFILE ".gemini\antigravity\scratch\vibemotion-assets"
$GeminiRule = Join-Path $env:USERPROFILE ".gemini\config\GEMINI.md"

Write-Host "[1/3] Installing global skill -> $SkillDest" -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path $SkillDest | Out-Null
Copy-Item -Path (Join-Path $RepoRoot "skills\vibemotion-tech-video\*") -Destination $SkillDest -Recurse -Force

Write-Host "[2/3] Initializing reusable asset vault & style cards -> $AssetsDest" -ForegroundColor Cyan
foreach ($sub in @("3d-ip", "physics-engines", "motion-components", "style-cards", "textures-props", "audio", "reference-videos")) {
    New-Item -ItemType Directory -Force -Path (Join-Path $AssetsDest $sub) | Out-Null
}
Copy-Item -Path (Join-Path $RepoRoot "assets\style-cards\*") -Destination (Join-Path $AssetsDest "style-cards") -Recurse -Force
Copy-Item -Path (Join-Path $RepoRoot "assets\reference-videos\*") -Destination (Join-Path $AssetsDest "reference-videos") -Recurse -Force

Write-Host "[3/3] Checking global GEMINI.md rule -> $GeminiRule" -ForegroundColor Cyan
if (-not (Test-Path $GeminiRule)) {
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $GeminiRule) | Out-Null
    Copy-Item -Path (Join-Path $RepoRoot "config\GEMINI.template.md") -Destination $GeminiRule
    Write-Host "  Created $GeminiRule from template." -ForegroundColor Green
} else {
    Write-Host "  Existing $GeminiRule kept untouched (merge config\GEMINI.template.md manually if needed)." -ForegroundColor Yellow
}

Write-Host "`nDone! Remember to set MINIMAX_API_KEY in your user environment variables if using MiniMax TTS:" -ForegroundColor Green
Write-Host '  [Environment]::SetEnvironmentVariable("MINIMAX_API_KEY", "<your-key>", "User")'
