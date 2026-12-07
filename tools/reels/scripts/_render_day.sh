#!/usr/bin/env bash
# يصدّر ريل يوم ويضغطه ويعمل الغلاف: bash scripts/_render_day.sh 16
set -euo pipefail
N=$1; cd "$(dirname "$0")/.."
B=/home/user/rm-browser/chrome-headless-shell-linux64/chrome-headless-shell
npx remotion render Voice$N out/v$N.mp4 --browser-executable=$B --gl=swangle --concurrency=4 2>&1 | tail -1
ffmpeg -v error -y -i out/v$N.mp4 -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart ../../day-$N/reel.mp4
rm -f out/v$N.mp4
sed "s/\['09','10','11','12'\]/['$N']/" /tmp/claude-0/covers.js > scripts/_covers_$N.js && node scripts/_covers_$N.js 2>&1 | tail -1; rm -f scripts/_covers_$N.js
find /tmp -maxdepth 1 -name 'remotion-webpack-bundle-*' -mmin +5 -exec rm -rf {} + || true
ls -la ../../day-$N/reel.mp4
