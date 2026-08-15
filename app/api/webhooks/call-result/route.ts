import { NextRequest, NextResponse } from "next/server";
import { updateAICallLog, appendTranscriptLine, updateOrderStatus } from "@/lib/db";

/**
 * voice-service (Python) এই এন্ডপয়েন্টে POST করে —
 *
 * 1. কল শুরু/রিং/কানেক্ট হলে: { call_id, event: "status", status: "ringing" | "in_progress" | ... }
 * 2. প্রতিটা কথোপকথনের লাইনের পর: { call_id, event: "transcript", role: "ai" | "customer", text: "..." }
 * 3. কল শেষে: { call_id, event: "completed", outcome: "upsell_accepted" | "declined" | ..., order_id }
 */
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { call_id, event } = body;

  if (!call_id) {
    return NextResponse.json({ error: "call_id আবশ্যক" }, { status: 400 });
  }

  if (event === "status") {
    updateAICallLog(call_id, {
      status: body.status,
      startedAt: body.status === "in_progress" ? new Date().toISOString() : undefined,
    });
  } else if (event === "transcript") {
    appendTranscriptLine(call_id, body.role, body.text);
  } else if (event === "completed") {
    updateAICallLog(call_id, {
      status: "completed",
      outcome: body.outcome,
      endedAt: new Date().toISOString(),
    });
    if (body.order_id) {
      if (body.outcome === "order_confirmed" || body.outcome === "upsell_accepted") {
        updateOrderStatus(body.order_id, "confirmed");
      } else if (body.outcome === "order_cancelled" || body.outcome === "cancelled") {
        updateOrderStatus(body.order_id, "cancelled");
      } else if (body.outcome === "declined") {
        updateOrderStatus(body.order_id, "confirmed");
      }
    }
  }

  return NextResponse.json({ ok: true });
}
