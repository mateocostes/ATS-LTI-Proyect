# install.ps1 — Windows setup script
param()
$ErrorActionPreference = 'Stop'

function Write-Step($msg) { Write-Host "[INFO] $msg" -ForegroundColor Green }
function Write-Warn($msg) { Write-Host "[WARN] $msg" -ForegroundColor Yellow }
function Write-Err($msg)  { Write-Host "[ERROR] $msg" -ForegroundColor Red; exit 1 }

$Root = Join-Path $PSScriptRoot '..'

# Step 1 — Check Node.js
Write-Step "Step 1/6 — Checking Node.js installation..."
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Err "Node.js is not installed. Install it from https://nodejs.org"
}
$nodeVer = node --version
Write-Step "Node.js found: $nodeVer"

# Step 2 — Install backend dependencies
Write-Step "Step 2/6 — Installing backend dependencies..."
Push-Location (Join-Path $Root 'backend')
npm install
Pop-Location

# Step 3 — Install frontend dependencies
Write-Step "Step 3/6 — Installing frontend dependencies..."
Push-Location (Join-Path $Root 'frontend')
npm install
Pop-Location

# Step 4 — Create .env files
Write-Step "Step 4/6 — Setting up environment files..."
$backendEnv  = Join-Path $Root 'backend\.env'
$frontendEnv = Join-Path $Root 'frontend\.env'

if (-not (Test-Path $backendEnv)) {
    Copy-Item (Join-Path $Root '.env.example') $backendEnv
    Write-Warn "Created backend/.env — review and adjust values."
} else {
    Write-Step "backend/.env already exists — skipping."
}

if (-not (Test-Path $frontendEnv)) {
    Copy-Item (Join-Path $Root 'frontend\.env.example') $frontendEnv
    Write-Warn "Created frontend/.env — review and adjust values."
} else {
    Write-Step "frontend/.env already exists — skipping."
}

# Step 5 — Start MongoDB
Write-Step "Step 5/6 — Starting MongoDB via Docker Compose..."
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Err "Docker is not installed. Install it from https://docker.com"
}
Push-Location $Root
docker compose up -d mongo
Write-Step "Waiting for MongoDB..."
Start-Sleep -Seconds 5
Pop-Location

# Step 6 — Done
Write-Step "Step 6/6 — Setup complete!"
Write-Host ""
Write-Host "  MongoDB  -> mongodb://localhost:27017/app_db"
Write-Host "  Backend  -> run: npm run dev:backend"
Write-Host "  Frontend -> run: npm run dev:frontend"
Write-Host "  Or run both with: npm run dev (from project root)"
Write-Host ""
