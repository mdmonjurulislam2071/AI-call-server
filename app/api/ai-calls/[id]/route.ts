import { NextRequest, NextResponse } from "next/server";
import { getAICall } from "@/lib/db";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const call = getAICall(id);
  if (!call) return NextResponse.json({ error: "কল পাওয়া যায়নি" }, { status: 404 });
  return NextResponse.json(call);
}
