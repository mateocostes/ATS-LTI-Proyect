#!/usr/bin/env bash
set -euo pipefail

# ── Colours ───────────────────────────────────────────────────────────────────
GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; NC='\033[0m'
info()  { echo -e "${GREEN}[INFO]${NC}  $*"; }
warn()  { echo -e "${YELLOW}[WARN]${NC}  $*"; }
error() { echo -e "${RED}[ERROR]${NC} $*" >&2; exit 1; }

# ── Step 1: Check Node.js ─────────────────────────────────────────────────────
info "Step 1/6 — Checking Node.js installation…"
command -v node >/dev/null 2>&1 || error "Node.js is not installed. Install it from https://nodejs.org"
NODE_VER=$(node --version)
info "Node.js found: $NODE_VER"
[[ "${NODE_VER:1:2}" -ge 20 ]] || warn "Node.js >= 20 is recommended (found $NODE_VER)"

# ── Step 2: Install backend dependencies ─────────────────────────────────────
info "Step 2/6 — Installing backend dependencies…"
cd "$(dirname "$0")/../backend"
npm install
cd -

# ── Step 3: Install frontend dependencies ────────────────────────────────────
info "Step 3/6 — Installing frontend dependencies…"
cd "$(dirname "$0")/../frontend"
npm install
cd -

# ── Step 4: Create .env files if missing ─────────────────────────────────────
info "Step 4/6 — Setting up environment files…"
ROOT="$(dirname "$0")/.."

if [[ ! -f "$ROOT/backend/.env" ]]; then
  cp "$ROOT/.env.example" "$ROOT/backend/.env"
  warn "Created backend/.env from .env.example — review and adjust values."
else
  info "backend/.env already exists — skipping."
fi

if [[ ! -f "$ROOT/frontend/.env" ]]; then
  cp "$ROOT/frontend/.env.example" "$ROOT/frontend/.env"
  warn "Created frontend/.env from frontend/.env.example — review and adjust values."
else
  info "frontend/.env already exists — skipping."
fi

# ── Step 5: Start MongoDB via Docker Compose ─────────────────────────────────
info "Step 5/6 — Starting MongoDB via Docker Compose…"
command -v docker >/dev/null 2>&1 || error "Docker is not installed. Install it from https://docker.com"
cd "$ROOT"
docker compose up -d mongo
info "Waiting for MongoDB to be healthy…"
sleep 5

# ── Step 6: Show connection info ─────────────────────────────────────────────
info "Step 6/6 — Setup complete!"
echo ""
echo "  MongoDB  → mongodb://localhost:27017/app_db"
echo "  Backend  → run: npm run dev:backend"
echo "  Frontend → run: npm run dev:frontend"
echo "  Or run both with: npm run dev (from project root)"
echo ""
