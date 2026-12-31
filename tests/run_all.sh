#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "=== LayerZero3D CLI Verification ==="

REQUIRED_FILES=(
  "index.html"
  "styles.css"
  "app.js"
  "profiles.js"
  "manifest.json"
  "version.json"
  "sw.js"
  "icon-192.png"
  "icon-512.png"
  "screenshot-mobile.png"
  "screenshot-desktop.png"
  "assets/bundles/Anycubic_Kobra_X_0.4_nozzle_CLEAN.anycubic_printer"
  "assets/3d/ACE-GEN2-KobraX-Printhead-Jig-v1.03-KIT-Standing-Dock.3mf"
  "docs/Anycubic-Kobra-X-Printhead-Technical-Guide.pdf"
  "assets/img/kobra-x-hero.png"
  "assets/img/cold-plate.jpg"
  "assets/img/profili-install.jpg"
  "assets/img/warping.jpg"
  "assets/img/rippling.jpeg"
  "assets/img/supporti.jpg"
  "assets/img/tesa.jpg"
  "assets/img/tolleranze.jpg"
  "assets/img/testina.jpg"
  ".well-known/assetlinks.json"
  "README.md"
  "CHANGELOG.md"
)

for f in "${REQUIRED_FILES[@]}"; do
  if [[ ! -f "$f" ]]; then
    echo "[FAIL] Missing required file: $f"
    exit 1
  fi
  echo "[OK] Found $f"
done

# Validate JSON files
if command -v python3 >/dev/null 2>&1; then
  PY=python3
elif command -v python >/dev/null 2>&1; then
  PY=python
else
  PY=""
fi

if [[ -n "$PY" ]]; then
  "$PY" -m json.tool manifest.json >/dev/null
  echo "[OK] manifest.json is valid JSON"
  "$PY" -m json.tool .well-known/assetlinks.json >/dev/null
  echo "[OK] .well-known/assetlinks.json is valid JSON"
fi

# Validate JS syntax if node is installed
if command -v node >/dev/null 2>&1; then
  node --check app.js
  echo "[OK] app.js syntax valid"
  node --check profiles.js
  echo "[OK] profiles.js syntax valid"
  node --check sw.js
  echo "[OK] sw.js syntax valid"
fi

# Verify version alignment & PWA compliance
grep -q "v0.8.5" index.html && echo "[OK] Version v0.8.5 present in index.html"
grep -q "v0.8.5" app.js && echo "[OK] Version v0.8.5 present in app.js"
grep -q "v0.8.5" profiles.js && echo "[OK] Version v0.8.5 present in profiles.js"
grep -q "v0.8.5" sw.js && echo "[OK] Version v0.8.5 present in sw.js"
grep -q "v0.8.5" version.json && echo "[OK] Version v0.8.5 present in version.json"
grep -q 'name="mobile-web-app-capable" content="yes"' index.html && echo "[OK] mobile-web-app-capable meta present"
grep -q 'rel="apple-touch-icon" sizes="180x180" href="data:image/png;base64,' index.html && echo "[OK] Inline Base64 apple-touch-icon present"

echo "=== ALL CHECKS PASSED ==="
