# voice-service/Dockerfile
# ============================================================
# এই একটা Docker image-এর ভেতরেই Asterisk + Python (STT/LLM/TTS
# পাইপলাইন) + webhook bridge — সব একসাথে চলে। তোমাকে ম্যানুয়ালি
# কোনো Ubuntu ইনস্টল/কনফিগার করতে হবে না, শুধু `docker build` +
# `docker run` চালালেই হবে।
# ============================================================
FROM ubuntu:22.04

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y --no-install-recommends \
    asterisk \
    ffmpeg \
    python3 \
    python3-pip \
    python3-venv \
    supervisor \
    curl \
    locales \
    && locale-gen en_US.UTF-8 \
    && rm -rf /var/lib/apt/lists/*

# --- গুরুত্বপূর্ণ ফিক্স: UTF-8 locale সেট করা ---
# এটা না থাকলে Asterisk/Python বাংলা (multi-byte UTF-8) টেক্সট
# ঠিকমতো হ্যান্ডেল করতে পারে না — channel variable এ বাংলা পাঠালে
# "?????" এ ভেঙে যায়।
ENV LANG=en_US.UTF-8
ENV LC_ALL=en_US.UTF-8
ENV PYTHONIOENCODING=UTF-8

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Pre-download Faster-Whisper models into Docker image during build
RUN python3 -c "from faster_whisper import WhisperModel; WhisperModel('small', device='cpu', compute_type='int8'); WhisperModel('tiny', device='cpu', compute_type='int8')"

ENV HF_HUB_OFFLINE=1
ENV HF_HOME=/root/.cache/huggingface

COPY conversation_engine.py voice_agent.py webhook_server.py .env.example ./
COPY asterisk-config/extensions.conf /etc/asterisk/extensions.conf
COPY asterisk-config/pjsip.conf /etc/asterisk/pjsip.conf
COPY asterisk-config/rtp.conf /etc/asterisk/rtp.conf

RUN mkdir -p /var/lib/asterisk/agi-bin /usr/share/asterisk/agi-bin && \
    cp voice_agent.py conversation_engine.py /var/lib/asterisk/agi-bin/ && \
    cp voice_agent.py conversation_engine.py /usr/share/asterisk/agi-bin/ && \
    chmod +x /var/lib/asterisk/agi-bin/voice_agent.py /usr/share/asterisk/agi-bin/voice_agent.py

COPY docker-entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# SIP সিগন্যালিং + RTP (অডিও) পোর্ট
EXPOSE 5060/udp 5060/tcp 10000-20000/udp
# webhook_server.py (Next.js এখানে POST করবে)
EXPOSE 8080

ENTRYPOINT ["/entrypoint.sh"]
