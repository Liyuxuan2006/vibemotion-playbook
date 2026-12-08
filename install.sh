#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_DEST="$HOME/.gemini/config/skills/vibemotion-tech-video"
ASSETS_DEST="$HOME/.gemini/antigravity/scratch/vibemotion-assets"
GEMINI_RULE="$HOME/.gemini/config/GEMINI.md"

echo "[1/3] Installing global skill -> $SKILL_DEST"
mkdir -p "$SKILL_DEST"
cp -R "$REPO_ROOT/skills/vibemotion-tech-video/"* "$SKILL_DEST/"

echo "[2/3] Initializing reusable asset vault & style cards -> $ASSETS_DEST"
for sub in 3d-ip physics-engines motion-components style-cards textures-props audio reference-videos; do
  mkdir -p "$ASSETS_DEST/$sub"
done
cp -R "$REPO_ROOT/assets/style-cards/"* "$ASSETS_DEST/style-cards/"
cp -R "$REPO_ROOT/assets/reference-videos/"* "$ASSETS_DEST/reference-videos/"

echo "[3/3] Checking global GEMINI.md rule -> $GEMINI_RULE"
if [ ! -f "$GEMINI_RULE" ]; then
  mkdir -p "$(dirname "$GEMINI_RULE")"
  cp "$REPO_ROOT/config/GEMINI.template.md" "$GEMINI_RULE"
  echo "  Created $GEMINI_RULE from template."
else
  echo "  Existing $GEMINI_RULE kept untouched (merge config/GEMINI.template.md manually if needed)."
fi

echo ""
echo "Done! Export MINIMAX_API_KEY in your shell profile if using MiniMax TTS."
