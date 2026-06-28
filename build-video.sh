#!/usr/bin/env bash
# Full rebuild. Subtitles are now rendered inside Remotion (fixed bottom strip,
# 15px thin font, scroll for long lines), so the Remotion render IS the final mp4.
set -e
cd "$(dirname "$0")"

echo "[1/2] Generate subtitles data (global .srt + Remotion .ts) ..."
node generate-srt.js

echo "[2/2] Render final video with Remotion (1920x1080, 30fps) ..."
npx remotion render Main "../医疗险智能问答竞品分析.mp4" --gl=angle --concurrency=6 --log=warn

cp out-frames/subtitles.srt ../"医疗险智能问答竞品分析.srt"
echo "Done -> ../医疗险智能问答竞品分析.mp4"