#!/bin/bash
# start.sh — Lance les 3 services VideoGen en parallèle
# Usage depuis la RACINE du projet : chmod +x start.sh && ./start.sh

set -e

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo ""
echo -e "${BLUE}🎬 VideoGen v2 — Démarrage des services${NC}"
echo "────────────────────────────────────────"

# Vérifier ffmpeg
if ! command -v ffmpeg &> /dev/null; then
  echo -e "${YELLOW}⚠  ffmpeg non trouvé. Installe-le avant d'exporter en .mp4${NC}"
fi

# ── Backend Flask (TTS) ─────────────────────────────────────────────
echo -e "${GREEN}[1/3]${NC} Démarrage du backend Flask (port 5000)..."
cd "$ROOT_DIR/back"

if [ ! -d "venv" ]; then
  echo "  → Création du venv Python..."
  python3 -m venv venv
  ./venv/bin/pip install -q -r requirements.txt
fi

source venv/bin/activate
python3 app.py &
FLASK_PID=$!
deactivate

sleep 1

# ── Renderer Remotion ───────────────────────────────────────────────
echo -e "${GREEN}[2/3]${NC} Démarrage du renderer Remotion (port 3001)..."
cd "$ROOT_DIR/video-gen-renderer"   # ← chemin corrigé (était "renderer")
npm run dev &
RENDERER_PID=$!

sleep 2

# ── Frontend React ──────────────────────────────────────────────────
echo -e "${GREEN}[3/3]${NC} Démarrage du frontend React (port 5173)..."
cd "$ROOT_DIR/front"
npm run dev &
FRONT_PID=$!

echo ""
echo "────────────────────────────────────────"
echo -e "${GREEN}✓ Tous les services démarrés !${NC}"
echo ""
echo "  Frontend  → http://localhost:5173"
echo "  Renderer  → http://localhost:3001"
echo "  Flask TTS → http://localhost:5000"
echo ""
echo "  Ctrl+C pour tout arrêter"
echo "────────────────────────────────────────"

# Arrêter tous les processus au Ctrl+C
cleanup() {
  echo ""
  echo "Arrêt des services..."
  kill $FLASK_PID $RENDERER_PID $FRONT_PID 2>/dev/null
  exit 0
}
trap cleanup SIGINT SIGTERM

# Attendre indéfiniment
wait
