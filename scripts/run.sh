#!/usr/bin/env bash
set -euo pipefail

GREEN='\033[0;32m'; NC='\033[0m'
info() { echo -e "${GREEN}[INFO]${NC}  $*"; }

ROOT="$(dirname "$0")/.."

# ── Step 1: Ensure Docker containers are running ──────────────────────────────
info "Step 1/3 — Ensuring Docker containers are running…"
cd "$ROOT"
docker compose up -d mongo
info "MongoDB container is up."

# ── Step 2 & 3: Start backend and frontend concurrently ───────────────────────
info "Step 2/3 — Starting backend…"
info "Step 3/3 — Starting frontend…"

echo ""
echo "  Frontend  → http://localhost:5173"
echo "  Backend   → http://localhost:3000"
echo "  Health    → http://localhost:3000/api/v1/health"
echo ""

cd "$ROOT"
npm run dev
