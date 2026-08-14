"use client";

import { useState } from "react";
import { Bot, User } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { CallAudioPlayer } from "@/components/ai-calls/CallAudioPlayer";
import type { TranscriptLine } from "@/lib/mock-data";

interface TranscriptViewerProps {
  callId: string;
  customerName: string;
  duration: string;
  transcript: TranscriptLine[];
}

export function TranscriptViewer({
  callId,
  customerName,
  duration,
  transcript,
}: TranscriptViewerProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <div className="max-w-3xl space-y-6">
      {transcript.length > 0 && (
        <CallAudioPlayer
          callId={callId}
          customerName={customerName}
          durationStr={duration}
          transcript={transcript}
          onActiveLineChange={(idx) => setActiveIdx(idx)}
        />
      )}

      <Card className="p-6">
        {transcript.length === 0 ? (
          <p className="text-sm text-slate-400">No transcript recorded for this call (no answer).</p>
        ) : (
          <div className="space-y-5">
            {transcript.map((line, i) => (
              <div
                key={i}
                className={`flex gap-3 transition-all ${
                  line.speaker === "Customer" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                    activeIdx === i ? "scale-110 ring-2 ring-blue-500" : ""
                  } ${
                    line.speaker === "AI" ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {line.speaker === "AI" ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>
                <div className={`max-w-md ${line.speaker === "Customer" ? "text-right" : ""}`}>
                  <div
                    className={`inline-block px-4 py-2.5 rounded-2xl text-sm transition-all duration-200 ${
                      activeIdx === i
                        ? "bg-blue-600 text-white font-medium shadow-lg shadow-blue-500/25 scale-[1.02]"
                        : line.speaker === "AI"
                        ? "bg-blue-50 text-slate-800 rounded-tl-sm"
                        : "bg-slate-100 text-slate-800 rounded-tr-sm"
                    }`}
                  >
                    {line.text}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 px-1">{line.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
