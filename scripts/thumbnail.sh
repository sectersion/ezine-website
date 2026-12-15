#!/usr/bin/env bash
# Exports the 1000x1000 group thumbnail from /thumbnail/.
# Needs the site running (npm run dev) or any static server on the built dist.
# Usage: ./scripts/thumbnail.sh [base-url] [output.jpg]
set -euo pipefail

BASE_URL="${1:-http://localhost:4321}"
OUT="${2:-assets/thumbnail-1000.jpg}"
TMP="$(mktemp -d)/thumbnail.png"

mkdir -p "$(dirname "$OUT")"

chromium --headless=new --disable-gpu --hide-scrollbars --no-sandbox \
  --force-device-scale-factor=1 --window-size=1000,1000 --virtual-time-budget=6000 \
  --screenshot="$TMP" "${BASE_URL%/}/thumbnail/" >/dev/null 2>&1

python3 - "$TMP" "$OUT" <<'PY'
import sys
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
image = Image.open(src).convert('RGB')
if image.size != (1000, 1000):
    raise SystemExit(f'expected 1000x1000, got {image.size}')
image.save(out, 'JPEG', quality=94, optimize=True, subsampling=0)
print(f'{out}: {image.size[0]}x{image.size[1]} JPEG')
PY
