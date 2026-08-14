# সেটআপ ইনস্ট্রাকশন — AI Call Center প্রজেক্ট

এই ফাইলটা Antigravity (বা যেকোনো coding agent) এবং তুমি নিজে — দুজনেরই
অনুসরণ করার জন্য লেখা। প্রতিটা ধাপ ক্রম অনুযায়ী করো, টপকিও না।

## প্রথমে জেনে নাও — এই প্রজেক্টে কী কী আছে

```
project/
├── app/                    ← Next.js dashboard (UI) — অর্ডার, প্রোডাক্ট, অফার,
│                              AI calls, settings দেখানোর জন্য
├── app/api/                ← ★ নতুন যোগ করা backend API (আসল ডেটা সেভ করে)
├── lib/db.ts                ← ★ নতুন — সহজ ফাইল-ভিত্তিক ডাটাবেস
├── voice-service/           ← ★ নতুন — Python দিয়ে বানানো আসল AI calling ইঞ্জিন
│   ├── conversation_engine.py   (AI-র কথোপকথন লজিক)
│   ├── text_tester.py           (ফোন ছাড়া টেক্সট টেস্ট)
│   ├── voice_agent.py           (Asterisk AGI script — আসল কল হ্যান্ডেল করে)
│   ├── webhook_server.py        (Next.js ↔ Asterisk এর মাঝের সেতু)
│   ├── Dockerfile                (Asterisk+Python একসাথে প্যাকেজ করে)
│   ├── docker-entrypoint.sh
│   └── asterisk-config/
│       ├── extensions.conf       (Asterisk dialplan)
│       └── pjsip.conf            (softphone/trunk কনফিগ)
└── data/                    ← এখানে JSON ফাইলে অর্ডার/সেটিংস/কল-লগ সেভ হবে
```

**সততার সাথে বলা দরকার:** dashboard-এর Products, Customers, Offers,
Dashboard, Reports পেজগুলো এখনো demo mock data দিয়ে চলছে (আগে থেকেই
এমন ছিল)। আমি যেটা আসল বানিয়েছি সেটা হলো **AI calling ফ্লো**-টা —
Orders API, AI Call Settings, AI Calls log, আর পুরো voice-service।
এটাই ছিল মূল কাজ। বাকি পেজগুলো পরে দরকার হলে একইভাবে real API-তে
জোড়া লাগানো যাবে।

---

## ধাপ ১ — Next.js dashboard চালু করো

```bash
npm install
cp .env.example .env.local
npm run dev
```
http://localhost:3000 এ dashboard খুলবে। এখনো AI call কিছু করবে না,
কারণ voice-service চালু নেই — এটাই স্বাভাবিক, পরের ধাপে সেটা করব।

**যদি error আসে:** `xlsx` প্যাকেজ নিয়ে সমস্যা হলে (network/firewall
কারণে), সেটা bulk-upload ফিচারের জন্য (Products/Offers পেজে), মূল
AI calling ফ্লোর জন্য দরকার নেই — উপেক্ষা করে এগোতে পারো, অথবা
`package.json` থেকে ঐ লাইন সাময়িকভাবে সরিয়ে `npm install` করো।

## ধাপ ২ — voice-service সেটআপ + টেক্সট টেস্ট (কোনো ফোন লাগবে না)

```bash
cd voice-service
python -m venv venv
source venv/bin/activate        # Windows এ: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
```
`.env` ফাইল খুলে `LLM_API_KEY` এ তোমার Groq API key বসাও
(console.groq.com থেকে ফ্রি পাওয়া যায়)।

```bash
python text_tester.py
```
টার্মিনালে কাস্টমারের ভূমিকায় টাইপ করে কথা বলো। AI স্বাভাবিক বাংলায়
জবাব দেবে, "না" বললে কল কেটে দেবে (`end_call` tool call print হবে)।
**এই ধাপ পাস না করা পর্যন্ত পরের ধাপে যেও না** — এখানেই বেশিরভাগ
লজিক বাগ ধরা পড়বে।

## ধাপ ৩ — dashboard ↔ voice-service জোড়া লাগাও (এখনো Asterisk লাগবে না)

`voice-service/.env` এ `TEST_MODE=true` আছে কিনা নিশ্চিত করো (ডিফল্ট এটাই)।

একটা টার্মিনালে:
```bash
cd voice-service
uvicorn webhook_server:app --host 0.0.0.0 --port 8080
```

আরেকটা টার্মিনালে (dashboard `npm run dev` চলা অবস্থায়) একটা টেস্ট
অর্ডার পাঠাও:
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "রহিম সাহেব",
    "customerPhone": "01712345678",
    "items": [{"name": "চিকেন বিরিয়ানি", "quantity": 1, "price": 250}],
    "upsellItem": "মাটন বিরিয়ানি",
    "upsellDiscountPercent": 20
  }'
```

`webhook_server.py` চলা টার্মিনালে দেখবে অর্ডারের তথ্য print হয়েছে —
এর মানে dashboard → API → voice-service পুরো চেইন কাজ করছে। এখন
dashboard-এর AI Calls পেজে (http://localhost:3000/ai-calls) গিয়ে
দেখো একটা নতুন কল লগ (status: queued) তৈরি হয়েছে কিনা।

## ধাপ ৪ — Docker দিয়ে Asterisk চালাও (Ubuntu/VM কিছুই লাগবে না)

তোমার আগের কথোপকথন অনুযায়ী — Asterisk-এর জন্য Linux দরকার, কিন্তু
Docker ব্যবহার করলে তোমাকে নিজে হাতে কোনো Ubuntu desktop/VM
ইনস্টল-কনফিগার করতে হবে না। **কোনো টাকা লাগবে না।**

### ৪.১ — Docker Desktop ইনস্টল করো
1. https://docker.com/products/docker-desktop এ গিয়ে Windows ভার্সন
   ডাউনলোড করো, ইনস্টল করো (default settings)
2. এটা পেছনে নিজে থেকেই WSL2 backend সেটআপ করে নেবে — রিস্টার্ট লাগতে পারে
3. Docker Desktop একবার খুলে রাখো (background এ চলবে)

### ৪.২ — Image বানাও
Windows-এর Command Prompt/PowerShell খুলে প্রজেক্ট ফোল্ডারের
`voice-service` এ যাও:
```bash
cd voice-service
docker build -t ai-voice-agent .
```
এতে কয়েক মিনিট লাগবে (Asterisk + Python dependencies ইনস্টল হচ্ছে)।

### ৪.৩ — pjsip.conf এ পাসওয়ার্ড বদলাও
`voice-service/asterisk-config/pjsip.conf` ফাইলে
`password=change_this_password` লাইনটা একটা নিজের পাসওয়ার্ড দিয়ে
বদলাও (মনে রেখো, এটা Zoiper এ লাগবে)। বদলানোর পর আবার ৪.২ এর মতো
`docker build` চালাও যাতে নতুন পাসওয়ার্ড image-এ বসে।

### ৪.৪ — Container চালাও
```bash
cd voice-service
copy .env.example .env
```
`.env` ফাইলে `LLM_API_KEY` বসাও (আগেই বসিয়ে থাকলে, একই ফাইল)।

```bash
docker run -d --name voice-agent ^
  -p 5060:5060/udp -p 5060:5060/tcp ^
  -p 10000-20000:10000-20000/udp ^
  -p 8080:8080 ^
  --env-file .env ^
  ai-voice-agent
```
(Windows CMD-তে লাইন ভাঙতে `^` ব্যবহার হয়; PowerShell-এ হলে
`` ` `` (backtick) দিয়ে, বা পুরো কমান্ড এক লাইনে লিখলেও চলবে।)

`docker ps` লিখে দেখো container চলছে কিনা (`STATUS: Up`)।

### ৪.৫ — Windows Firewall-এ পোর্ট খুলো
Windows Defender Firewall > Advanced Settings > Inbound Rules > New Rule
— UDP পোর্ট `5060` এবং `10000-20000` এর জন্য একটা allow rule বানাও।
এটা না করলে বাইরের ফোন থেকে (Zoiper) কানেক্ট করা যাবে না।

### ৪.৬ — নিজের ল্যাপটপের IP বের করো
Command Prompt এ:
```bash
ipconfig
```
"IPv4 Address" এর পাশে যে নম্বর দেখাবে (যেমন `192.168.1.50`) — এটাই
পরের ধাপে Zoiper-এ লাগবে। ল্যাপটপ আর ফোন **একই WiFi**-তে থাকতে হবে।

## ধাপ ৫ — Piper বাংলা ভয়েস মডেল যোগ করো

`voice_agent.py`, `conversation_engine.py` আগেই Docker image-এর ভেতরে
বসানো হয়ে গেছে (ধাপ ৪.২ এর build এই হয়ে গেছে) — এখন শুধু TTS ভয়েস
মডেলটা দরকার।

1. https://github.com/rhasspy/piper রিলিজ পেজ থেকে `bn_BD` (বাংলা)
   ভয়েস মডেল ডাউনলোড করো (`.onnx` ফাইল)
2. সেটা `voice-service/piper-models/` ফোল্ডারে রাখো (না থাকলে বানাও)
3. Container চালানোর কমান্ডে (ধাপ ৪.৪) একটা volume mount যোগ করো:
```bash
docker run -d --name voice-agent ^
  -p 5060:5060/udp -p 5060:5060/tcp ^
  -p 10000-20000:10000-20000/udp ^
  -p 8080:8080 ^
  --env-file .env ^
  -v %cd%/piper-models:/opt/piper ^
  ai-voice-agent
```
4. `.env` এ `PIPER_MODEL_PATH=/opt/piper/bn_BD-voice.onnx` (তোমার
   ডাউনলোড করা ফাইলের exact নাম দিয়ে বসাও)

যদি আগে থেকে container চলমান থাকে, আগে বন্ধ করো: `docker rm -f voice-agent`
তারপর উপরের নতুন কমান্ড দিয়ে আবার চালাও।

## ধাপ ৬ — নিজের অন্য ফোনে softphone দিয়ে আসল টেস্ট কল (সম্পূর্ণ ফ্রি)

প্রথমে `.env` ফাইলে `TEST_MODE=false` করো, তারপর container রিস্টার্ট করো:
```bash
docker restart voice-agent
```

1. দ্বিতীয় ফোনে **Zoiper** অ্যাপ ইনস্টল করো (Play Store/App Store, ফ্রি)
2. Zoiper-এ নতুন account যোগ করার সময় দাও:
   - **Host/Domain**: তোমার ল্যাপটপের IP (ধাপ ৪.৬ এ `ipconfig` থেকে
     পাওয়া, যেমন `192.168.1.50`)
   - **Username**: `1001`
   - **Password**: যেটা `pjsip.conf` এ (ধাপ ৪.৩) সেট করেছিলে
3. ফোন আর ল্যাপটপ **একই WiFi নেটওয়ার্কে** থাকতে হবে
4. Register সফল হলে Zoiper-এ সবুজ/connected স্ট্যাটাস দেখাবে
5. এখন ধাপ ৩-এর মতো একটা টেস্ট অর্ডার পাঠাও (`curl` কমান্ড দিয়ে,
   `customerPhone` এর জায়গায় `1001` দিয়ো — কারণ Asterisk এই extension
   নম্বর দিয়েই কল করবে):
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "রহিম সাহেব",
    "customerPhone": "1001",
    "items": [{"name": "চিকেন বিরিয়ানি", "quantity": 1, "price": 250}],
    "upsellItem": "মাটন বিরিয়ানি",
    "upsellDiscountPercent": 20
  }'
```
6. দ্বিতীয় ফোনে Zoiper **রিং করবে** — ধরলে AI বাংলায় কথা বলা শুরু করবে

**এই পুরো ধাপ পর্যন্ত কোথাও কোনো টাকা লাগে না** — VirtualBox, Ubuntu,
Asterisk, Zoiper, Groq LLM (free tier) — সব ফ্রি। টাকা লাগবে শুধু
পরের ধাপ ৭-এ, যখন IPTSP থেকে আসল ফোন নম্বর কিনবে।

## ধাপ ৭ — IPTSP নম্বর কিনে প্রোডাকশনে যাওয়া

এই ধাপ শুধু তখনই করবে যখন ধাপ ৬ পুরোপুরি নির্ভরযোগ্যভাবে কাজ করছে।
এখানেই প্রথম টাকা লাগবে (নম্বর ~৳৪৯৯ + প্রতি মিনিট কল খরচ)।

- IPTSP (Amber IT, Link3 ইত্যাদি) থেকে নম্বর নাও, auto-dial policy
  লিখিতভাবে যাচাই করো
- `voice-service/asterisk-config/pjsip.conf` এ তাদের দেওয়া SIP trunk
  credentials বসাও (একটা নতুন `[iptsp-trunk]` সেকশন, IPTSP-র
  ডকুমেন্টেশন অনুযায়ী)
- `voice-service/.env` এ `ASTERISK_CHANNEL_PREFIX=PJSIP/iptsp-trunk`
  (তোমার trunk-এর নাম অনুযায়ী) করে দাও
- পরিবর্তনের পর আবার build+run করো:
```bash
docker rm -f voice-agent
docker build -t ai-voice-agent .
docker run -d --name voice-agent ^
  -p 5060:5060/udp -p 5060:5060/tcp ^
  -p 10000-20000:10000-20000/udp -p 8080:8080 ^
  --env-file .env -v %cd%/piper-models:/opt/piper ^
  ai-voice-agent
```
এখন থেকে কাস্টমারের আসল মোবাইল নম্বরে কল যাবে।

---

## যদি কোথাও আটকে যাও

প্রতিটা ধাপে যা করেছ আর কী error/output পেয়েছ (screenshot বা টেক্সট)
নিয়ে আবার এসো — একসাথে ঠিক করে ফেলব। এই সিস্টেমটা কোনো আসল ফোন
লাইনে টেস্ট করা হয়নি (আমার কাছে টেলিফোনি অ্যাক্সেস নেই), তাই ধাপ
৪-৭ এ কিছু trial-and-error লাগতে পারে — এটাই স্বাভাবিক, PDF-এর
নিজের রোডম্যাপও এটাই বলেছিল।
