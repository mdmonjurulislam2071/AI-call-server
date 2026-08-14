import { NextRequest, NextResponse } from "next/server";
import { getAICallSettings, saveAICallSettings } from "@/lib/db";

export async function GET() {
  return NextResponse.json(getAICallSettings());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const saved = saveAICallSettings(body);
  return NextResponse.json(saved);
}
