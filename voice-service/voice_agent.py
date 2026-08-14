#!/usr/bin/env python3
"""
voice_agent.py — Asterisk AGI script (আসল ফোন কল হ্যান্ডেল করে)
====================================================================
Asterisk যখন কল কানেক্ট করে, এই স্ক্রিপ্ট চলতে থাকে (extensions.conf দ্রষ্টব্য)।
outbound_caller.py কল originate করার সময় channel variable হিসেবে
CALL_ID, ORDER_ID, CALLBACK_URL, CUSTOMER_NAME, ORDERED_ITEM, UPSELL_ITEM,
UPSELL_DISCOUNT পাঠায় — এই স্ক্রিপ্ট সেগুলো agi.env থেকে পড়ে।

কাজের ধারা: Answer -> loop { AI বলে (TTS) -> কাস্টমার বলে (record+STT) } ->
end_call() হলে Hangup, প্রতিটা ধাপে Next.js dashboard-এ status/transcript পাঠায়।

চালানোর আগে ইনস্টল করতে হবে (VPS/Ubuntu VM-এ):
    sudo apt install asterisk ffmpeg
    pip install -r requirements.txt
    # Piper বাইনারি + বাংলা ভয়েস মডেল ডাউনলোড করে path বসাও (.env এ PIPER_MODEL_PATH)

ফাইলটা /var/lib/asterisk/agi-bin/voice_agent.py এ রাখো, chmod +x করো, আর
এই ফোল্ডারের conversation_engine.py, .env ও একই জায়গায় (বা PYTHONPATH এ) থাকতে হবে।
"""

import sys
import builtins

def _agi_log(*args, **kwargs):
    kwargs["file"] = sys.stderr
    builtins.print(*args, **kwargs)

print = _agi_log

import os
import threading
if "HF_HOME" not in os.environ:
    os.environ["HF_HOME"] = "/root/.cache/huggingface"
if "XDG_CACHE_HOME" not in os.environ:
    os.environ["XDG_CACHE_HOME"] = "/root/.cache"
import json
import re
import subprocess
import uuid
import hashlib

import requests
from dotenv import load_dotenv
from asterisk.agi import AGI
from faster_whisper import WhisperModel
from openai import OpenAI

from conversation_engine import new_conversation, run_turn

load_dotenv()

STT_MODEL = None
STT_CLIENT = OpenAI(
    api_key=os.environ.get("STT_API_KEY") or os.environ.get("LLM_API_KEY", ""),
    base_url=os.environ.get("STT_BASE_URL") or os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"),
)

def get_stt_model():
    global STT_MODEL
    if STT_MODEL is None:
        model_size = os.environ.get("WHISPER_MODEL_SIZE", "small")
        try:
            STT_MODEL = WhisperModel(
                model_size,
                device="cpu",
                compute_type="int8",
                cpu_threads=4,
                local_files_only=False,
                download_root=os.environ.get("HF_HOME", "/root/.cache/huggingface")
            )
        except Exception as e:
            print(f"[WARN] Local Whisper load error: {e}")
            return None
    return STT_MODEL

PIPER_MODEL_PATH = os.environ.get("PIPER_MODEL_PATH", "/opt/piper/bn_BD-voice.onnx")
TMP_DIR = "/tmp/voice_agent"
os.makedirs(TMP_DIR, exist_ok=True)


import sys
import asyncio
import edge_tts

TTS_VOICE = os.environ.get("TTS_VOICE", "bn-BD-NabanitaNeural")
TTS_ENGINE = os.environ.get("TTS_ENGINE", "piper").lower()
STT_REMOTE_MODEL = os.environ.get("STT_REMOTE_MODEL", "whisper-large-v3")
STT_USE_REMOTE = os.environ.get("STT_USE_REMOTE", "true").lower() == "true"
RECORD_TIMEOUT_MS = int(os.environ.get("RECORD_TIMEOUT_MS", "9000"))
RECORD_SILENCE_SECONDS = int(os.environ.get("RECORD_SILENCE_SECONDS", "2"))
MAX_EMPTY_REPLIES = int(os.environ.get("MAX_EMPTY_REPLIES", "3"))
MAX_TURNS = int(os.environ.get("MAX_TURNS", "12"))
TTS_CACHE = {}
COMMON_TTS_TEXTS = [
    "হ্যালো, শুনতে পাচ্ছেন?",
    "স্যার, ৩০ থেকে ৪০ মিনিটের মধ্যে পৌঁছে যাবে।",
    "চিকেন বিরিয়ানি ২৫০, মাটন অফারে ২৮০ টাকা।",
    "আপনার চিকেন বিরিয়ানি অর্ডারটা কনফার্ম করবো?",
    "ঠিক আছে স্যার, চিকেন বিরিয়ানি অর্ডারটাই রাখছি।",
    "দুঃখিত, ঠিক বুঝলাম না, আরেকবার বলবেন?",
    "দুঃখিত স্যার, আপনার কথা শুনতে পাইনি, আরেকবার বলবেন?",
    "দুঃখিত স্যার, আপনার কথা পরিষ্কার শুনতে পাচ্ছি না, পরে আবার কল করছি।",
    "দোকান থেকে আয়েশা বলছি, আপনার অর্ডার কনফার্ম করতে কল করেছি।",
]

def text_to_speech(text: str) -> str:
    if text in TTS_CACHE and os.path.exists(f"{TTS_CACHE[text]}.wav"):
        return TTS_CACHE[text]

    cache_key = hashlib.sha1(f"{TTS_VOICE}|{text}".encode("utf-8")).hexdigest()
    out_path = os.path.join(TMP_DIR, f"tts_{cache_key}")
    if os.path.exists(f"{out_path}_8k.wav"):
        TTS_CACHE[text] = f"{out_path}_8k"
        return f"{out_path}_8k"

    source_path = f"{out_path}.wav"

    def _gen_with_piper():
        speaker_id = os.environ.get("PIPER_SPEAKER_ID", "1")
        subprocess.run(
            [sys.executable, "-m", "piper", "--model", PIPER_MODEL_PATH, "--speaker", speaker_id, "--output_file", source_path],
            input=text.encode("utf-8"),
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

    async def _gen_with_edge():
        communicate = edge_tts.Communicate(text, TTS_VOICE, rate="+20%")
        await communicate.save(source_path)

    if TTS_ENGINE == "edge":
        try:
            asyncio.run(_gen_with_edge())
        except Exception as e:
            print(f"[WARN] edge-tts fallback to piper: {e}")
            _gen_with_piper()
    else:
        try:
            _gen_with_piper()
        except Exception as e:
            print(f"[WARN] piper fallback to edge-tts: {e}")
            asyncio.run(_gen_with_edge())

    subprocess.run(
        ["ffmpeg", "-y", "-i", source_path, "-ar", "8000", "-ac", "1", f"{out_path}_8k.wav"],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    TTS_CACHE[text] = f"{out_path}_8k"
    return f"{out_path}_8k"


def prewarm_tts_cache():
    for text in COMMON_TTS_TEXTS:
        try:
            text_to_speech(text)
            print(f"[TTS] prewarmed: {text}")
        except Exception as e:
            print(f"[WARN] TTS prewarm failed for '{text}': {e}")


def prepare_stt_audio(wav_path: str) -> str:
    out_path = f"{wav_path}_clean.flac"
    filters = "highpass=f=80,lowpass=f=3800,dynaudnorm=f=75:g=7"
    subprocess.run(
        ["ffmpeg", "-y", "-i", wav_path, "-af", filters, "-ar", "16000", "-ac", "1", "-c:a", "flac", out_path],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
    )
    return out_path if os.path.exists(out_path) and os.path.getsize(out_path) > 0 else wav_path


def looks_like_real_transcript(text: str) -> bool:
    if not text or not text.strip():
        return False
    cleaned = text.strip()
    if "Transcription(" in cleaned or "\ufffd" in cleaned:
        return False

    bangla_chars = sum(1 for ch in cleaned if "\u0980" <= ch <= "\u09ff")
    ascii_chars = sum(1 for ch in cleaned if "a" <= ch.lower() <= "z")

    if bangla_chars >= 1:
        return True
    if ascii_chars >= 1:
        return True
    return False


def speech_to_text(wav_path: str) -> str:
    target_file = prepare_stt_audio(wav_path)

    if os.path.exists(target_file) and os.path.getsize(target_file) < 1000:
        print(f"[STT] Audio file too small ({os.path.getsize(target_file)} bytes), skipping STT")
        return ""

    if STT_USE_REMOTE and (os.environ.get("STT_API_KEY") or os.environ.get("LLM_API_KEY")):
        try:
            with open(target_file, "rb") as audio_file:
                result = STT_CLIENT.audio.transcriptions.create(
                    file=(os.path.basename(target_file), audio_file.read(), "audio/flac"),
                    model=STT_REMOTE_MODEL,
                    language="bn",
                    prompt="বাংলা ফোন কল। খাবারের অর্ডার, ডেলিভারি, দাম, হ্যাঁ, না, ঠিকানা, চিকেন বিরিয়ানি, মাটন বিরিয়ানি।",
                    response_format="text",
                    temperature=0,
                    timeout=6,
                )
            text = (result if isinstance(result, str) else getattr(result, "text", "") or "").strip()
            print(f"[STT:remote] Customer said: '{text}'")
            if looks_like_real_transcript(text):
                return text
            print(f"[STT:remote] Discarded transcript by validator: '{text}'")
        except Exception as e:
            print(f"[WARN] remote STT failed: {e}")

    try:
        model = get_stt_model()
        if model is None:
            return ""
        segments, _ = model.transcribe(
            target_file,
            language="bn",
            beam_size=5,
            best_of=5,
            vad_filter=True,
            condition_on_previous_text=False,
            initial_prompt="বাংলায় অর্ডারের কথা: হ্যাঁ, না, কত দাম, ডেলিভারি কখন, মাটন বিরিয়ানি"
        )
        text = " ".join(seg.text for seg in segments).strip()
        print(f"[STT:local] Customer said: '{text}'")
        return text if looks_like_real_transcript(text) else ""
    except Exception as err:
        print(f"[WARN] local STT failed: {err}")
        return ""


def notify_dashboard(callback_url: str, payload: dict):
    if not callback_url:
        return
    try:
        requests.post(callback_url, json=payload, timeout=5)
    except Exception as e:
        print(f"[WARN] dashboard callback ব্যর্থ হয়েছে: {e}")


def sanitize_ai_text(text: str) -> str:
    if not text:
        return ""

    cleaned = re.sub(r"<function\b[^>]*>.*?</function>", "", text, flags=re.IGNORECASE | re.DOTALL)
    cleaned = re.split(r"</?function\b[^>]*>", cleaned, maxsplit=1, flags=re.IGNORECASE)[0]
    cleaned = re.sub(r"</?[\w:-]+[^>]*>", "", cleaned)
    return cleaned.strip().strip('"').strip()


def safe_stream_file(agi: AGI, audio_path: str) -> bool:
    try:
        agi.stream_file(audio_path)
        return True
    except Exception as e:
        print(f"[WARN] safe_stream_file error: {e}")
        return False


def safe_record_file(agi: AGI, record_path: str) -> bool:
    try:
        agi.execute("RECORD FILE", f'"{record_path}" wav "#" {RECORD_TIMEOUT_MS} 0 beep s=5')
        wav_path = f"{record_path}.wav"
        if os.path.exists(wav_path):
            size = os.path.getsize(wav_path)
            print(f"[REC] saved {wav_path}, size={size} bytes")
            return True
        print(f"[WARN] record_file output missing: {wav_path}")
        return False
    except Exception as e:
        print(f"[WARN] safe_record_file error: {e}")
        return False


def safe_hangup(agi: AGI):
    try:
        agi.hangup()
    except Exception:
        pass


def parse_other_offers(raw: str) -> list:
    """Asterisk channel variable-এ pipe/semicolon দিয়ে encode করা offer list পার্স করে।
    ফরম্যাট: "প্রোডাক্ট|ছাড়%|দাম;প্রোডাক্ট২|ছাড়%|দাম২" — খালি হলে ফাঁকা লিস্ট।"""
    if not raw:
        return []
    offers = []
    for chunk in raw.split(";"):
        parts = chunk.split("|")
        if len(parts) == 3:
            offers.append({
                "item": parts[0].strip(),
                "discount_percent": parts[1].strip(),
                "price": parts[2].strip(),
            })
    return offers


def run_call(agi: AGI):
    try:
        agi.set_autohangup(0)
    except Exception as e:
        print(f"[WARN] could not disable autohangup: {e}")

    env = agi.env  # Asterisk AGI environment, channel variables এখান থেকে পড়া যায়
    call_id = agi.get_variable("CALL_ID") or "unknown"
    order_id = agi.get_variable("ORDER_ID") or ""
    callback_url = agi.get_variable("CALLBACK_URL") or ""

    order_context = {
        "customer_name": agi.get_variable("CUSTOMER_NAME") or "কাস্টমার",
        "ordered_item": agi.get_variable("ORDERED_ITEM") or "চিকেন বিরিয়ানি",
        "ordered_price": "২৫০ টাকা",
        "upsell_item": agi.get_variable("UPSELL_ITEM") or "মাটন বিরিয়ানি",
        "upsell_original_price": "৩৫০ টাকা",
        "upsell_discount_percent": agi.get_variable("UPSELL_DISCOUNT") or "20",
        "upsell_discount_price": "২৮০ টাকা",
        "other_offers": parse_other_offers(agi.get_variable("OTHER_OFFERS") or ""),
    }

    notify_dashboard(callback_url, {"call_id": call_id, "event": "status", "status": "in_progress"})

    messages = new_conversation(order_context)
    call_ended = False
    outcome = "no_answer"
    empty_replies = 0
    turns = 0

    cust_name = order_context.get("customer_name") or "কাস্টমার"
    opening_text = f"হ্যালো, দোকান থেকে আয়েশা বলছি। আমি কি {cust_name} সাহেবের সাথে কথা বলছি?"
    notify_dashboard(callback_url, {"call_id": call_id, "event": "transcript", "role": "ai", "text": opening_text})
    audio_path = text_to_speech(opening_text)
    if not safe_stream_file(agi, audio_path):
        notify_dashboard(callback_url, {"call_id": call_id, "event": "completed", "outcome": outcome, "order_id": order_id})
        return
    messages.append({"role": "assistant", "content": opening_text})

    while not call_ended and turns < MAX_TURNS:
        turns += 1
        record_path = os.path.join(TMP_DIR, f"rec_{uuid.uuid4().hex}")
        if not safe_record_file(agi, record_path):
            break

        transcript = speech_to_text(f"{record_path}.wav")
        if not transcript:
            empty_replies += 1
            if empty_replies >= MAX_EMPTY_REPLIES:
                final_text = "দুঃখিত স্যার, আপনার কথা পরিষ্কার শুনতে পাচ্ছি না, পরে আবার কল করছি।"
                notify_dashboard(callback_url, {"call_id": call_id, "event": "transcript", "role": "ai", "text": final_text})
                audio_path = text_to_speech(final_text)
                safe_stream_file(agi, audio_path)
                call_ended = True
                break

            retry_text = "দুঃখিত স্যার, আপনার কথা শুনতে পাইনি, আরেকবার বলবেন?"
            notify_dashboard(callback_url, {"call_id": call_id, "event": "transcript", "role": "ai", "text": retry_text})
            audio_path = text_to_speech(retry_text)
            if not safe_stream_file(agi, audio_path):
                break
            continue

        empty_replies = 0
        notify_dashboard(callback_url, {"call_id": call_id, "event": "transcript", "role": "customer", "text": transcript})
        messages.append({"role": "user", "content": transcript})

        try:
            msg = run_turn(messages)
        except Exception as err:
            print(f"[ERROR] run_turn exception: {err}")
            fallback_text = "দুঃখিত স্যার, একটু সমস্যা হচ্ছে, একজন এজেন্ট আপনাকে পরে কল করবেন।"
            notify_dashboard(callback_url, {"call_id": call_id, "event": "transcript", "role": "ai", "text": fallback_text})
            audio_path = text_to_speech(fallback_text)
            safe_stream_file(agi, audio_path)
            break

        messages.append(msg.model_dump(exclude_none=True))

        if msg.content:
            ai_text = sanitize_ai_text(msg.content)
            if ai_text:
                notify_dashboard(callback_url, {"call_id": call_id, "event": "transcript", "role": "ai", "text": ai_text})
                audio_path = text_to_speech(ai_text)
                if not safe_stream_file(agi, audio_path):
                    break

        if msg.tool_calls:
            for call in msg.tool_calls:
                try:
                    args = json.loads(call.function.arguments or "{}")
                except Exception:
                    args = {}
                messages.append({"role": "tool", "tool_call_id": call.id, "content": json.dumps({"status": "ok"})})
                if call.function.name == "add_to_cart":
                    outcome = "upsell_accepted"
                elif call.function.name == "confirm_order":
                    if outcome == "no_answer":
                        outcome = "order_confirmed"
                elif call.function.name == "end_call":
                    if outcome == "no_answer":
                        outcome = str(args.get("reason") or "order_completed")
                    call_ended = True
            if call_ended:
                safe_hangup(agi)
                break

    notify_dashboard(callback_url, {"call_id": call_id, "event": "completed", "outcome": outcome, "order_id": order_id})


def main():
    agi = AGI()
    try:
        # TTS-এর মতো STT মডেলও agi.answer() এর আগে ব্যাকগ্রাউন্ডে prewarm করা
        # শুরু করি — কাস্টমার প্রথম কথা বলার আগেই (কল ধরা, গ্রিটিং শোনা,
        # নিজে বলা — এই সময়টুকুতে) মডেল লোড হয়ে যাওয়ার সুযোগ পায়, ফলে
        # প্রথম STT কলে বড় দেরি হওয়ার সম্ভাবনা কমে।
        stt_warmup_thread = threading.Thread(target=get_stt_model, daemon=True)
        stt_warmup_thread.start()

        prewarm_tts_cache()
        agi.answer()
        run_call(agi)
    except Exception as e:
        print(f"[ERROR] main exception: {e}")
    finally:
        safe_hangup(agi)


if __name__ == "__main__":
    main()
