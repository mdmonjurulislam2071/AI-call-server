# voice-service

এই ফোল্ডারটা Python + Asterisk দিয়ে বানানো — এটাই আসল AI voice calling
ইঞ্জিন। Next.js dashboard (মূল প্রজেক্ট ফোল্ডার) UI/অর্ডার/settings
দেখায়, আর এই `voice-service` আসল ফোন কল, STT, TTS, LLM কনভার্সেশন
হ্যান্ডেল করে। পুরোটা একটা Docker image-এ প্যাকেজ করা — আলাদা করে
Ubuntu/VM ইনস্টল করতে হয় না।

## ফাইল গঠন

| ফাইল | কাজ |
|---|---|
| `conversation_engine.py` | AI-র কথোপকথন লজিক (system prompt, tools) — শেয়ার্ড মডিউল |
| `text_tester.py` | কোনো ফোন/Asterisk ছাড়াই টার্মিনালে টেক্সট দিয়ে টেস্ট করার স্ক্রিপ্ট |
| `voice_agent.py` | Asterisk AGI script — আসল ফোন কল হ্যান্ডেল করে (STT+LLM+TTS লুপ) |
| `webhook_server.py` | FastAPI — Next.js থেকে request পেয়ে Asterisk-কে কল ট্রিগার করে |
| `Dockerfile` | Asterisk + Python + সব স্ক্রিপ্ট একসাথে প্যাকেজ করে |
| `asterisk-config/` | dialplan (`extensions.conf`) ও softphone/trunk কনফিগ (`pjsip.conf`) |

সম্পূর্ণ ধাপে ধাপে গাইড মূল প্রজেক্ট ফোল্ডারের **`SETUP_INSTRUCTIONS_BN.md`**
ফাইলে আছে। সংক্ষেপে ক্রম:

1. **টেক্সট টেস্ট** (`text_tester.py`) — কোনো Docker/Asterisk লাগে না,
   শুধু `pip install -r requirements.txt` + `.env` এ `LLM_API_KEY` দাও
2. **dashboard ↔ voice-service** জোড়া লাগানো — `TEST_MODE=true` রেখে
   `webhook_server.py` লোকালি চালিয়ে যাচাই করা
3. **Docker দিয়ে Asterisk** — `docker build` + `docker run`, Piper
   ভয়েস মডেল mount করা
4. **নিজের ফোনে Zoiper দিয়ে** সম্পূর্ণ ফ্রি টেস্ট কল
5. **IPTSP নম্বর** কিনে প্রোডাকশনে যাওয়া

## গুরুত্বপূর্ণ সতর্কতা

- **Piper বাংলা ভয়েস মডেল** আলাদাভাবে ডাউনলোড করতে হবে (এই রিপোতে নেই,
  সাইজ বড়) — https://github.com/rhasspy/piper রিলিজ পেজ থেকে `bn_BD`
  ভয়েস খুঁজে ডাউনলোড করে `piper-models/` ফোল্ডারে রাখো এবং `docker run`
  এ volume mount করো (SETUP_INSTRUCTIONS_BN.md দ্রষ্টব্য)।
- **Whisper মডেল** container প্রথমবার চালানোর সময় নিজে থেকেই ডাউনলোড
  হবে (ইন্টারনেট লাগবে)।
- এই কোড সিনট্যাক্স-ভ্যালিড এবং লজিক্যালি সম্পূর্ণ, কিন্তু **আসল Docker/
  Asterisk পরিবেশে চালিয়ে টেস্ট করা হয়নি** (এই সহায়ক পরিবেশে Docker/
  ফোন লাইন নেই)। text tester ধাপেই বেশিরভাগ conversation logic bug
  ধরা পড়বে; Docker/Asterisk ধাপে গিয়ে infra-related debugging লাগতে পারে।
