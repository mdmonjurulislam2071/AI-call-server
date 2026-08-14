#!/usr/bin/env python3
"""
text_tester.py — কোনো ফোন/Asterisk ছাড়াই কনভার্সেশন লজিক টেস্ট করো
=======================================================================
চালানোর আগে: pip install -r requirements.txt, .env ফাইলে LLM_API_KEY দাও।
চালাও: python text_tester.py
"""

import sys
import json

if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stdin.reconfigure(encoding="utf-8")
    except Exception:
        pass

from conversation_engine import new_conversation, run_turn

ORDER_CONTEXT = {
    "customer_name": "রহিম সাহেব",
    "ordered_item": "চিকেন বিরিয়ানি",
    "upsell_item": "মাটন বিরিয়ানি",
    "upsell_discount_percent": 20,
    "other_offers": [
        {"item": "বিফ তেহারি", "discount_percent": 15, "price": "৩০০ টাকা"},
        {"item": "চিকেন রোস্ট", "discount_percent": 10, "price": "১৮০ টাকা"},
    ],
}


def execute_tool(name: str, args: dict) -> str:
    if name == "add_to_cart":
        print(f"   >> [SHOP API] add_to_cart({args.get('item')}, qty={args.get('quantity', 1)})")
    elif name == "confirm_order":
        print("   >> [SHOP API] confirm_order()")
    elif name == "end_call":
        print(f"   >> [TELEPHONY] hangup() — কারণ: {args.get('reason')}")
    return json.dumps({"status": "ok"})


def main():
    messages = new_conversation(ORDER_CONTEXT)
    call_ended = False

    print("=" * 60)
    print("Text tester — টাইপ করে কাস্টমারের ভূমিকায় কথা বলো (exit লিখে বের হও)")
    print("=" * 60)

    while not call_ended:
        msg = run_turn(messages)
        messages.append(msg.model_dump(exclude_none=True))

        if msg.content:
            print(f"\nAI: {msg.content}")

        if msg.tool_calls:
            for call in msg.tool_calls:
                args = json.loads(call.function.arguments or "{}")
                result = execute_tool(call.function.name, args)
                messages.append({"role": "tool", "tool_call_id": call.id, "content": result})
                if call.function.name == "end_call":
                    call_ended = True
            if call_ended:
                print("\n[কল কাটা হয়েছে]")
                break
            continue

        user_input = input("\nতুমি (কাস্টমার): ").strip()
        if user_input.lower() in ("exit", "quit"):
            break
        messages.append({"role": "user", "content": user_input})


if __name__ == "__main__":
    main()
