import Link from "next/link";
import { notFound } from "next/navigation";
import { Phone, Clock, Calendar, FileText, User } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { CallOutcomeBadge } from "@/components/ui/StatusBadge";
import { getCallById } from "@/lib/mock-data";
import { CallAudioPlayer } from "@/components/ai-calls/CallAudioPlayer";

const sentimentColor: Record<string, string> = {
  positive: "text-[#15803D] bg-[#DCFCE7]",
  neutral: "text-[#475569] bg-[#F1F5F9]",
  negative: "text-[#B91C1C] bg-[#FEE2E2]",
};

export default async function AICallDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const call = getCallById(id);
  if (!call) notFound();

  return (
    <div>
      <PageHeader
        title={`Call with ${call.customerName}`}
        subtitle={call.id}
        backHref="/ai-calls"
        actions={
          <Link
            href={`/ai-calls/${id}/transcript`}
            className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            View Transcript
          </Link>
        }
      />

      {call.transcript.length > 0 && (
        <div className="mb-6">
          <CallAudioPlayer
            callId={call.id}
            customerName={call.customerName}
            durationStr={call.duration}
            transcript={call.transcript}
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-1">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Call Info</h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <User className="w-4 h-4 text-slate-400" />
              <Link href={`/customers/${call.customerId}`} className="hover:text-blue-600">
                {call.customerName}
              </Link>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Phone className="w-4 h-4 text-slate-400" /> {call.phone}
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Clock className="w-4 h-4 text-slate-400" /> {call.duration}
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="w-4 h-4 text-slate-400" /> {call.date}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-400 mb-1">Outcome</p>
              <CallOutcomeBadge outcome={call.outcome} />
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Sentiment</p>
              <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${sentimentColor[call.sentiment]}`}>
                {call.sentiment}
              </span>
            </div>
          </div>
        </Card>

        <Card className="p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">AI Summary</h2>
          <p className="text-sm text-slate-600 leading-relaxed">{call.summary}</p>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Transcript Preview</h3>
            {call.transcript.length === 0 ? (
              <p className="text-sm text-slate-400">No transcript available for this call.</p>
            ) : (
              <div className="space-y-2">
                {call.transcript.slice(0, 3).map((line, i) => (
                  <p key={i} className="text-xs text-slate-500">
                    <span className={`font-semibold ${line.speaker === "AI" ? "text-blue-600" : "text-slate-700"}`}>
                      {line.speaker}:
                    </span>{" "}
                    {line.text}
                  </p>
                ))}
                <Link href={`/ai-calls/${id}/transcript`} className="inline-block text-xs font-semibold text-blue-600 hover:underline mt-1">
                  Read full transcript →
                </Link>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

