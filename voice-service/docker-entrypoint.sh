#!/bin/bash
set -e

echo "[entrypoint] Asterisk শুরু হচ্ছে..."
asterisk -f -U asterisk -G asterisk &

sleep 3

echo "[entrypoint] webhook_server.py (FastAPI) শুরু হচ্ছে..."
cd /app
mkdir -p /tmp/voice_agent
chmod 777 /tmp/voice_agent
python3 -c "from voice_agent import prewarm_tts_cache; prewarm_tts_cache()" || echo "[entrypoint] TTS prewarm skipped"
chmod -R a+rwX /tmp/voice_agent
exec python3 -m uvicorn webhook_server:app --host 0.0.0.0 --port 8080
