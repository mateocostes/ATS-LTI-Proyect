# run.ps1 — Windows run script
param()
$ErrorActionPreference = 'Stop'

function Write-Step($msg) { Write-Host "[INFO] $msg" -ForegroundColor Green }

$Root = Join-Path $PSScriptRoot '..'

# Step 1 — Ensure Docker containers are running
Write-Step "Step 1/3 — Ensuring Docker containers are running..."
Push-Location $Root
docker compose up -d mongo
Write-Step "MongoDB container is up."
Pop-Location

# Step 2 & 3 — Start backend + frontend
Write-Step "Step 2/3 — Starting backend and frontend..."
Write-Host ""
Write-Host "  Frontend  -> http://localhost:5173"
Write-Host "  Backend   -> http://localhost:3000"
Write-Host "  Health    -> http://localhost:3000/api/v1/health"
Write-Host ""

Push-Location $Root
npm run dev
Pop-Location
