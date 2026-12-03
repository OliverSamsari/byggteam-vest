#!/usr/bin/env bash
# Eksporterer bannere til PNG med headless Edge. Kjør fra prosjektroten: bash design/banners/export.sh
EDGE="${EDGE:-/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe}"
D="$(cd "$(dirname "$0")" && pwd -W 2>/dev/null || pwd)"
for spec in og-1200x630:1200:630 facebook-cover-1640x624:1640:624 instagram-1080x1080:1080:1080; do
  IFS=: read -r n w h <<< "$spec"
  "$EDGE" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --force-device-scale-factor=1 --window-size="$w,$h" --virtual-time-budget=3000 \
    --screenshot="$D/$n.png" "file:///$D/$n.html" 2>/dev/null
done
cp "$D/og-1200x630.png" "$D/../../public/og/byggteam-vest-og.png"
echo "Eksportert til $D og public/og/"
