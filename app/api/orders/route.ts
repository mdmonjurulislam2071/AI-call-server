import { NextRequest, NextResponse } from "next/server";
import { createOrder, getOrders, createAICallLog, getAICallSettings } from "@/lib/db";

// GET /api/orders — সব অর্ডার লিস্ট করে
export async function GET() {
  return NextResponse.json(getOrders());
}

// POST /api/orders — নতুন অর্ডার তৈরি করে, তারপর AI call mode "Auto Call" হলে
// voice-service কে কল ট্রিগার করার জন্য request পাঠায়
export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.customerName || !body.customerPhone || !Array.isArray(body.items)) {
    return NextResponse.json(
      { error: "customerName, customerPhone, items — এই তিনটা ফিল্ড আবশ্যক" },
      { status: 400 }
    );
  }

  const total = body.items.reduce(
    (sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity,
    0
  );

  const order = createOrder({
    customerName: body.customerName,
    customerPhone: body.customerPhone,
    items: body.items,
    total,
  });

  const settings = getAICallSettings();

  // Manual Only মোডে থাকলে অটো কল যাবে না — dashboard থেকে ম্যানুয়ালি ট্রিগার করতে হবে
  if (settings.callMode === "Auto Call") {
    const callLog = createAICallLog(order.id, order.customerPhone);
    triggerVoiceServiceCall(
      order,
      callLog.id,
      body.upsellItem,
      body.upsellDiscountPercent,
      body.otherOffers
    ).catch((err) => {
      console.error("voice-service call ট্রিগার করতে ব্যর্থ:", err);
    });
  }

  return NextResponse.json(order, { status: 201 });
}

interface OtherOffer {
  item: string;
  discountPercent: number;
  price: string;
}

async function triggerVoiceServiceCall(
  order: { id: string; customerName: string; customerPhone: string; items: { name: string }[] },
  callId: string,
  upsellItem?: string,
  upsellDiscountPercent?: number,
  otherOffers?: OtherOffer[]
) {
  const voiceServiceUrl = process.env.VOICE_SERVICE_URL || "http://localhost:8080";
  const callbackBaseUrl =
    process.env.VOICE_CALLBACK_URL ||
    (voiceServiceUrl.includes("localhost")
      ? "http://host.docker.internal:3000"
      : process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000");
  const res = await fetch(`${voiceServiceUrl}/trigger-call`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      order_id: order.id,
      call_id: callId,
      customer_name: order.customerName,
      customer_phone: order.customerPhone,
      ordered_item: order.items.map((i) => i.name).join(", "),
      upsell_item: upsellItem || "",
      upsell_discount_percent: upsellDiscountPercent || 0,
      // দোকানের অন্য চলমান অফার — কাস্টমার জিজ্ঞেস করলে AI এখান থেকে বলতে পারবে
      other_offers: (otherOffers || []).map((o) => ({
        item: o.item,
        discount_percent: o.discountPercent,
        price: o.price,
      })),
      // এই callback URL-এ voice-service কল শেষে transcript/outcome ফেরত পাঠাবে
      callback_url: `${callbackBaseUrl}/api/webhooks/call-result`,
    }),
  });
  if (!res.ok) {
    throw new Error(`voice-service জবাব দিল: ${res.status} ${await res.text()}`);
  }
}
