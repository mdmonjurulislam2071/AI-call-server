import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCallById } from "@/lib/mock-data";
import { TranscriptViewer } from "@/components/ai-calls/TranscriptViewer";
import { ExportTranscriptButton } from "@/components/ai-calls/ExportTranscriptButton";

export default async function CallTranscriptPage({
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
        title="Call Transcript & Recording"
        subtitle={`${call.customerName} · ${call.date} · ${call.duration}`}
        backHref={`/ai-calls/${id}`}
        actions={<ExportTranscriptButton callId={call.id} />}
      />

      <TranscriptViewer
        callId={call.id}
        customerName={call.customerName}
        duration={call.duration}
        transcript={call.transcript}
      />
    </div>
  );
}
