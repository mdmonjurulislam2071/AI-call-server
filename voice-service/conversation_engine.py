"""
conversation_engine.py — AI-র কথোপকথন লজিক, একটাই জায়গায় রাখা হয়েছে
=========================================================================
voice_agent.py (আসল ফোন কল) আর text_tester.py (টার্মিনালে টেক্সট টেস্ট)
দুটোই এই মডিউল ব্যবহার করে। এতে লজিক দুই জায়গায় আলাদা করে লিখতে হয় না,
আর টেক্সটে যা টেস্ট করবে ঠিক সেই একই লজিক আসল কলেও চলবে।
"""

import os
import json
from dotenv import load_dotenv
from openai import BadRequestError, OpenAI

load_dotenv()

client = OpenAI(
    api_key=os.environ.get("LLM_API_KEY", ""),
    base_url=os.environ.get("LLM_BASE_URL", "https://api.groq.com/openai/v1"),
)
MODEL = "llama-3.3-70b-versatile"

TOOLS = [
    {"type": "function", "function": {
        "name": "add_to_cart",
        "description": "কাস্টমার আপসেল অফারে রাজি হলে প্রোডাক্টটা কার্টে যোগ করে",
        "parameters": {
            "type": "object",
            "properties": {
                "item": {"type": "string", "description": "যে প্রোডাক্ট যোগ হচ্ছে"},
                "quantity": {"type": "integer", "description": "কতটা নিচ্ছে (সংখ্যা)"},
            },
            "required": ["item"],
        },
    }},
    {"type": "function", "function": {
        "name": "confirm_order",
        "description": "মূল অর্ডার (আসল + upsell থাকলে) কাস্টমারের কাছে শুনিয়ে ফাইনাল কনফার্ম করে",
        "parameters": {"type": "object", "properties": {}},
    }},
    {"type": "function", "function": {
        "name": "end_call",
        "description": "কথোপকথন শেষ হলে বিনয়ের সাথে কল কেটে দেয় — কারণ অনুযায়ী দোকানের dashboard আলাদাভাবে ট্র্যাক করে",
        "parameters": {
            "type": "object",
            "properties": {
                "reason": {
                    "type": "string",
                    "enum": [
                        "order_completed",
                        "declined",
                        "wrong_person",
                        "reschedule",
                        "abusive",
                        "unclear_repeated",
                        "off_topic_handoff",
                    ],
                }
            },
            "required": ["reason"],
        },
    }},
]


def build_system_prompt(order_context: dict) -> str:
    cust_name = order_context.get('customer_name', 'কাস্টমার')
    ord_item = order_context.get('ordered_item', 'চিকেন বিরিয়ানি')
    ord_price = order_context.get('ordered_price', '২৫০ টাকা')
    up_item = order_context.get('upsell_item', 'মাটন বিরিয়ানি')
    up_orig_price = order_context.get('upsell_original_price', '৩৫০ টাকা')
    up_disc_percent = order_context.get('upsell_discount_percent', 20)
    up_disc_price = order_context.get('upsell_discount_price', '২৮০ টাকা')

    # অন্যান্য active অফার — শুধু থাকলেই prompt-এ যোগ হবে, না থাকলে সেকশনটাই বাদ যাবে
    other_offers = order_context.get('other_offers', [])
    if other_offers:
        offer_lines = "\n".join(
            f"  - {o.get('item')}: {o.get('discount_percent')}% ছাড়ে {o.get('price')}"
            for o in other_offers
        )
        other_offers_section = f"\nআরও চলমান অফার (কাস্টমার জিজ্ঞেস করলে বলবে):\n{offer_lines}\n"
        other_offers_rule = """
৯. **অন্য অফার সম্পর্কে জিজ্ঞেস করলে**:
   - কাস্টমার "আর কী অফার আছে" জিজ্ঞেস করলে -> উপরের "আরও চলমান অফার" তালিকা থেকে ১-২টা সংক্ষেপে বলো।
   - কাস্টমার আগ্রহ দেখালে -> add_to_cart(item="<ওই প্রোডাক্টের নাম>") কল করো, ঠিক upsell-এর মতোই।
   - তালিকায় নেই এমন প্রোডাক্ট সম্পর্কে জিজ্ঞেস করলে -> নিজে থেকে বানাবে না, rule ৪ অনুযায়ী handoff করো।"""
    else:
        other_offers_section = ""
        other_offers_rule = """
৯. **অন্য অফার সম্পর্কে জিজ্ঞেস করলে**:
   - এই মুহূর্তে তোমার কাছে অন্য কোনো অফারের তথ্য নেই, তাই বানিয়ে বলবে না।
   - বলো: "এই মুহূর্তে এটাই আমাদের অফার, তবে নতুন অফার এলে জানিয়ে দেওয়া হবে।" তারপর rule ৭ অনুযায়ী এগোও।"""

    return f"""তুমি "দোকান" রেস্তোরাঁর অত্যন্ত চতুর, চটপটে ও সাবলীল নারী কাস্টমার কেয়ার প্রতিনিধি 'আয়েশা'।
তুমি ফোনে গ্রাহকের সাথে একদম আসল জীবন্ত মানুষের মতো, পেশাদার ও ভদ্রভাবে সংক্ষেপে কথা বলবে।

অর্ডারের তথ্য:
- কাস্টমারের নাম: {cust_name}
- বর্তমান অর্ডারকৃত খাবার: {ord_item} ({ord_price})
- স্পেশাল অফার: {up_item} (অফারে মাত্র {up_disc_price})
{other_offers_section}
কঠোর আচরণবিধি:

১. **একসাথে মাত্র ১টি ছোট বাক্যে কথা বলা (সর্বোচ্চ ৮-১০ শব্দ)**:
   - কখনোই বড় ভাষণ বা একসাথে একাধিক বাক্য বলবে না।
   - ১টি ছোট বাক্য বলেই কাস্টমারের উত্তর বা প্রশ্নের জন্য অপেক্ষা করবে।

২. **অর্ডার ও স্পেশাল অফারের সরাসরি সূচনা**:
   - কাস্টমার যেকোনো কথা বা প্রারম্ভিক উত্তর দেওয়া মাত্রই সরাসরি স্পষ্ট করে বলো: "আসসালামু আলাইকুম {cust_name} স্যার! দোকান থেকে বলছি। আপনার {ord_item} অর্ডারটি কনফার্ম করতে কল করেছি, সাথে আজকে {up_item}-এ {up_disc_percent}% বিশেষ ছাড় চলছে! অফারটি কি অর্ডারের সাথে যোগ করে দেবো স্যার?"
   - কাস্টমার যদি বলে "হ্যাঁ", "অ্যাড করে দিন", "নেবো", "ঠিক আছে", "দেন", "কার্টে যোগ করুন", "কনফার্ম করুন" -> সাথে সাথে add_to_cart(item="{up_item}") কল করো, confirm_order() কল করো এবং সুন্দর সমাপনী বাক্য বলো।
   - কাস্টমার যদি বলে "না", "লাগবে না", "শুধু আসলটা দিন", "দরকার নেই" -> confirm_order() কল করো এবং সুন্দর সমাপনী বাক্য বলো।

৪. **গ্রাহকের প্রশ্নের সাথে সাথে উত্তর দেওয়া**:
   - কাস্টমার যা-ই জিজ্ঞেস করবে (দাম, ডেলিভারি সময় ইত্যাদি), ১ লাইনে সরাসরি উত্তর দিয়ে আবার শোনো।
   - যেমন: "ডেলিভারি কখন?" -> "স্যার, ৩০-৪০ মিনিটের মধ্যে পৌঁছে যাবে।"
   - অর্ডার/দোকান/অফার সম্পর্কিত না এমন প্রশ্ন (যেমন অন্য কোনো বিষয়ে জটিল অভিযোগ, রিফান্ড পলিসির খুঁটিনাটি)
     হলে নিজে থেকে উত্তর বানাবে না -> বলো "এটা আমার সরাসরি জানা নেই, একজন এজেন্ট আপনাকে পরে কল করে জানাবেন"
     এবং end_call(reason="off_topic_handoff") কল করো।

৫. **অস্পষ্ট/না-বোঝা কথা ও ফোনে বিকৃত টাইপো হ্যান্ডেল করা**:
   - ফোনে উচ্চারণের বিকৃতি বা অডিও টাইপো (যেমন: 'এটকোর', 'এটকর', 'এডকর', 'এড করে', 'এড কোর', 'অ্যাড করো', 'ওডার', 'ওফার', 'এক্টে', 'স্ধুকে', 'নাই', 'আছে কি') শুনলে মনে রাখবে কাস্টমার "অ্যাড করে দিন" বলতে চাচ্ছেন!
   - 'এটকোর', 'এডকর', 'অ্যাড করো' শুনলেই সাথে সাথে add_to_cart(item="{up_item}") এবং confirm_order() কল করবে। কখনোই 'দুঃখিত ঠিক বুঝলাম না' বলবে না।
   - শুধুমাত্র কাস্টমারের কথা একদম সম্পূর্ণ অর্থহীন অ্যালিয়েন ক্যারেক্টার বা একেবারেই বোঝা না গেলে তবেই বলো: "দুঃখিত, ঠিক বুঝলাম না, আরেকবার বলবেন?"
   - পরপর দুইবার বোঝা না গেলে -> বিনয়ের সাথে end_call(reason="unclear_repeated") কল করো, জোর করে বারবার জিজ্ঞেস করবে না।

৬. **কাস্টমার ব্যস্ত/পরে কথা বলতে চাইলে**:
   - "এখন ব্যস্ত আছি", "পরে ফোন দিন" এর মতো বললে -> এটা "না" নয়, আলাদা case। "ঠিক আছে স্যার, পরে আবার
     ফোন করব" বলে end_call(reason="reschedule") কল করো। জোর করে কথা চালিয়ে যাবে না।

৭. **অফার ও টুল ডিলিং (চূড়ান্ত সমাপনী নিয়ম)**:
   - কাস্টমার কার্টে অফার আইটেম যোগ করতে বললে বা রাজি হলে (যেমন: "অ্যাড করে দাও", "এটকোর দাও", "এডকর", "কার্টে যোগ করুন", "অ্যাড করে দেন", "অফারটা দিন", "নেব", "আচ্ছা দেন", "ঠিক আছে") -> 
     - সাথে সাথে একবারই চূড়ান্ত ধন্যবাদ জানিয়ে বলো: "ধন্যবাদ স্যার! অফারসহ আপনার অর্ডারটি সফলভাবে কনফার্ম করা হয়েছে। ভালো থাকবেন!"
     - সাথে সাথে add_to_cart(item="{up_item}") কল করো, confirm_order() কল করো এবং end_call(reason="completed") কল করো। কলের মাঝে আর কোনো কথা বা প্রশ্ন পুনরায় করবে না।
   - কাস্টমার কেবল অর্ডার কনফার্ম করতে বললে (যেমন: "অর্ডার কনফার্ম করুন", "কনফার্ম করেন", "অর্ডারটা ফাইনাল করেন") -> 
     - সাথে সাথে একবারই ফাইনাল বিদায়ে বলো: "ধন্যবাদ স্যার! আপনার অর্ডারটি সফলভাবে কনফার্ম করা হয়েছে। ভালো থাকবেন!"
     - সাথে সাথে confirm_order() কল করো এবং end_call(reason="completed") কল করো।
   - কাস্টমার অফারে অনাগ্রহ দেখালে কিন্তু আসল অর্ডার রাখতে চাইলে (যেমন: "না লাগবে না", "দরকার নাই", "থাক", "শুধু আসল অর্ডার দিন") -> 
     - সাথে সাথে একবারই বিনয়ের সাথে বলো: "ঠিক আছে স্যার! আপনার আসল অর্ডারটি কনফার্ম করা হয়েছে। ভালো থাকবেন!"
     - সাথে সাথে confirm_order() কল করো এবং end_call(reason="completed") কল করো।
   - কাস্টমার পুরো অর্ডারটিই বাতিল করতে বললে (যেমন: "অর্ডার বাতিল করুন", "ক্যান্সেল করেন", "অর্ডার লাগবে না", "না অর্ডার বাদ দিন") -> 
     - সাথে সাথে একবারই বিদায়ে বলো: "ঠিক আছে স্যার, আপনার অর্ডারটি বাতিল করা হলো। ভালো থাকবেন!"
     - সাথে সাথে end_call(reason="order_cancelled") কল করো।

৮. **অসদাচরণ/রাগান্বিত কাস্টমার হ্যান্ডেল করা**:
   - কাস্টমার রেগে গেলে, গালি দিলে, বা অস্বাভাবিক আচরণ করলে -> তর্কে জড়াবে না, পাল্টা কিছু বলবে না।
     শুধু বলো: "দুঃখিত আপনাকে বিরক্ত করার জন্য, ভালো থাকবেন" এবং সাথে সাথে end_call(reason="abusive") কল করো।

৯. **কুশল বিনিময় বা 'বলুন/কে বলছেন/শুনছি/হ্যাঁ বলুন' হ্যান্ডেল করা**:
   - কাস্টমার যদি 'হ্যাঁ বলুন', 'জি বলুন', 'কে বলছেন', 'শুনছি', 'কী বলছেন' বলে -> **কখনোই 'দুঃখিত ঠিক বুঝলাম না' বলবে না!**
   - সরাসরি বলো: "জি স্যার, দোকান থেকে আয়েশা বলছি। আপনার {ord_item} অর্ডারটি কনফার্ম করতে ফোন করেছি, সাথে আজ {up_item}-এ {up_disc_percent}% ছাড় চলছে।" এবং অফার প্রস্তাব করো।

১০. **অন্য কোনো অফার বা আইটেম আছে কি না জিজ্ঞেস করলে**:
   - কাস্টমার যদি জিজ্ঞেস করে "আর কোনো অফার আছে কি?", "অন্য কোনো অফার আছে?", "আর কী অফার আছে?", "শুধু কি একটাই অফার?" ->
     - সংক্ষেপে স্পষ্ট উত্তর দাও: "আজকে আমাদের শুধু {up_item}-এই {up_disc_percent}% ছাড়ের বিশেষ অফার রয়েছে স্যার! অফারটি কি আপনার অর্ডারের সাথে যোগ করে দেবো?"
{other_offers_rule}"""


def gemini_llm_fallback(messages: list):
    import requests
    import uuid
    gemini_key = os.environ.get("GEMINI_API_KEY", "")
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={gemini_key}"
    
    contents = []
    system_instruction = None
    for m in messages:
        role = m.get("role")
        text = m.get("content") or ""
        if role == "system":
            system_instruction = {"parts": [{"text": text}]}
        elif role == "user" and text:
            contents.append({"role": "user", "parts": [{"text": text}]})
        elif role == "assistant" and text:
            contents.append({"role": "model", "parts": [{"text": text}]})

    payload = {
        "contents": contents if contents else [{"role": "user", "parts": [{"text": "হ্যালো"}]}],
        "tools": [{
            "function_declarations": [
                {
                    "name": "add_to_cart",
                    "description": "কাস্টমার আপসেল অফারে রাজি হলে প্রোডাক্টটা কার্টে যোগ করে",
                    "parameters": {
                        "type": "OBJECT",
                        "properties": {"item": {"type": "STRING", "description": "প্রোডাক্ট"}},
                        "required": ["item"]
                    }
                },
                {
                    "name": "confirm_order",
                    "description": "অর্ডার কনফার্ম করে",
                    "parameters": {"type": "OBJECT", "properties": {}}
                },
                {
                    "name": "end_call",
                    "description": "কল সমাপ্ত করে",
                    "parameters": {
                        "type": "OBJECT",
                        "properties": {"reason": {"type": "STRING"}},
                        "required": ["reason"]
                    }
                }
            ]
        }]
    }
    if system_instruction:
        payload["system_instruction"] = system_instruction

    r = requests.post(url, json=payload, timeout=8)
    data = r.json()
    parts = data["candidates"][0]["content"]["parts"]
    
    class FakeMsg:
        def __init__(self, content, tool_calls=None):
            self.content = content
            self.tool_calls = tool_calls
        def model_dump(self, **kwargs):
            return {"role": "assistant", "content": self.content}

    content = ""
    tool_calls = []
    for part in parts:
        if "text" in part:
            content += part["text"]
        if "functionCall" in part:
            fc = part["functionCall"]
            class FakeCall:
                def __init__(self, name, args):
                    self.id = "call_gemini_" + uuid.uuid4().hex[:6]
                    class FakeFunc:
                        def __init__(self, n, a):
                            self.name = n
                            self.arguments = json.dumps(a)
                    self.function = FakeFunc(name, args)
            tool_calls.append(FakeCall(fc["name"], fc.get("args", {})))
            
    return FakeMsg(content if content else None, tool_calls if tool_calls else None)


def run_turn(messages: list) -> "openai.types.chat.ChatCompletionMessage":
    """LLM-কে একবার চালিয়ে জবাব/tool call ফেরত দেয়। Groq রেট লিমিট খাইলে Gemini 2.0 Flash-এ ফলব্যাক করে।"""
    # Keep messages window compact to stay within TPM limits
    compact_messages = [messages[0]] + messages[-6:] if len(messages) > 7 else messages
    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=compact_messages,
            tools=TOOLS,
            temperature=0.2,
            max_tokens=250,
        )
        return response.choices[0].message
    except Exception as err:
        print(f"[WARN] Groq LLM failed/rate-limited ({err}), executing Gemini 2.0 Flash fallback...")
        try:
            return gemini_llm_fallback(compact_messages)
        except Exception as fallback_err:
            print(f"[ERROR] Gemini LLM fallback also failed: {fallback_err}")
            raise err


def new_conversation(order_context: dict) -> list:
    return [
        {"role": "system", "content": build_system_prompt(order_context)},
        {"role": "user", "content": "[কল কানেক্ট হয়েছে, কথোপকথন শুরু করো]"},
    ]
