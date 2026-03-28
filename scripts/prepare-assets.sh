#!/usr/bin/env sh

set -e
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
ATTACHED_DIR="$ROOT_DIR/attached_assets"
TARGET_PUBLIC="$ROOT_DIR/artifacts/park-pilot/public"

echo "Preparando assets públicos..."
mkdir -p "$TARGET_PUBLIC"
if [ -d "$ATTACHED_DIR" ]; then
  cp -R "$ATTACHED_DIR/"* "$TARGET_PUBLIC/" || true
  echo "Assets copiados a $TARGET_PUBLIC"
else
  echo "No se encontró $ATTACHED_DIR. Nada que copiar."
fi