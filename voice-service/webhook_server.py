#!/usr/bin/env python3
"""
webhook_server.py — Next.js dashboard আর Asterisk-এর মাঝের সেতু
====================================================================
Next.js এর /api/orders POST হ্যান্ডলার এই সার্ভিসের /trigger-call এ
request পাঠায়। এই স্ক্রিপ্ট Asterisk-কে "call file" রেখে বলে দেয়
কোন নম্বরে কল দিতে হবে, এবং voice_agent.py (AGI) কে কোন context
(কাস্টমারের নাম, অফার ইত্যাদি) দিয়ে চালাতে হবে।

চালাও: uvicorn webhook_server:app --host 0.0.0.0 --port 8080

TEST_MODE=true (.env এ) দিলে Asterisk ছাড়াই টার্মিনালে print করে
দেখাবে কল ট্রিগার হলে কী পাঠানো হতো — Asterisk সেটআপ শেষ না হওয়া পর্যন্ত
Next.js dashboard-এর অর্ডার ফ্লো টেস্ট করার জন্য এটা ব্যবহার করতে পারো।
"""

import os
import uuid

from typing import List, Optional

from dotenv import load_dotenv
from fastapi import FastAPI
from pydantic import BaseModel

load_dotenv()

app = FastAPI(title="AI Voice Agent — Webhook Bridge")

TEST_MODE = os.environ.get("TEST_MODE", "true").lower() == "true"
CALL_FILE_DIR = os.environ.get("ASTERISK_CALL_FILE_DIR", "/var/spool/asterisk/outgoing")
CHANNEL_PREFIX = os.environ.get("ASTERISK_CHANNEL_PREFIX", "PJSIP")
CALLER_ID = os.environ.get("CALLER_ID", '"দোকান" <096XXXXXXXX>')


class OtherOffer(BaseModel):
    item: str
    discount_percent: float
    price: str


class TriggerCallRequest(BaseModel):
    order_id: str = ""
    call_id: str = ""
    customer_name: str = "কাস্টমার"
    customer_phone: str = "1001"
    ordered_item: str = "অর্ডার"
    upsell_item: str = "মাটন বিরিয়ানি"
    upsell_discount_percent: float = 20
    other_offers: Optional[List[OtherOffer]] = None
    callback_url: str = ""


def encode_other_offers(offers: Optional[List[OtherOffer]]) -> str:
    """Asterisk .call ফাইলের Setvar-এ পাঠানোর জন্য simple pipe/semicolon ফরম্যাটে এনকোড করে।
    | বা ; নিজেই কোনো প্রোডাক্ট নামে থাকলে সমস্যা হবে — তাই সেগুলো বাদ দিয়ে sanitize করা হচ্ছে।"""
    if not offers:
        return ""

    def clean(s: str) -> str:
        return str(s).replace("|", "").replace(";", "").replace("\n", " ")

    return ";".join(f"{clean(o.item)}|{clean(o.discount_percent)}|{clean(o.price)}" for o in offers)


@app.post("/trigger-call")
def trigger_call(req: TriggerCallRequest):
    import datetime
    now_str = datetime.datetime.now().strftime("%Y%m%d%H%M%S")
    if not req.order_id:
        req.order_id = f"ORD{now_str}"
    if not req.call_id:
        req.call_id = f"CALL{now_str}"

    if TEST_MODE:
        print("=" * 60)
        print("[TEST_MODE] আসলে Asterisk-এ কল যাবে না, শুধু দেখানো হচ্ছে কী পাঠানো হতো:")
        print(req.model_dump_json(indent=2))
        print("=" * 60)
        return {"status": "simulated", "test_mode": True}

    call_file_id = uuid.uuid4().hex[:8]
    filename = f"upsell_{req.order_id}_{call_file_id}.call"
    tmp_path = f"/tmp/{filename}"
    final_path = os.path.join(CALL_FILE_DIR, filename)

    if "Local" in CHANNEL_PREFIX:
        channel_line = f"Channel: Local/{req.customer_phone}@dial-softphone/n"
    else:
        channel_line = f"Channel: {CHANNEL_PREFIX}/{req.customer_phone}"

    content = f"""{channel_line}
Context: outbound-calls
Extension: s
Priority: 1
CallerID: {CALLER_ID}
MaxRetries: 1
RetryTime: 60
WaitTime: 45
Archive: yes
Setvar: CALL_ID={req.call_id}
Setvar: ORDER_ID={req.order_id}
Setvar: CALLBACK_URL={req.callback_url}
Setvar: CUSTOMER_NAME={req.customer_name}
Setvar: ORDERED_ITEM={req.ordered_item}
Setvar: UPSELL_ITEM={req.upsell_item}
Setvar: UPSELL_DISCOUNT={req.upsell_discount_percent}
Setvar: OTHER_OFFERS={encode_other_offers(req.other_offers)}
"""

    import shutil
    with open(tmp_path, "w", encoding="utf-8") as f:
        f.write(content)
    try:
        shutil.chown(tmp_path, user="asterisk", group="asterisk")
    except Exception:
        pass
    os.chmod(tmp_path, 0o777)
    os.rename(tmp_path, final_path)
    try:
        os.utime(final_path, None)
    except Exception:
        pass
    try:
        shutil.chown(final_path, user="asterisk", group="asterisk")
    except Exception:
        pass
    os.chmod(final_path, 0o777)

    return {"status": "call_queued", "call_file": filename}


@app.get("/health")
def health():
    return {"status": "ok", "test_mode": TEST_MODE}
