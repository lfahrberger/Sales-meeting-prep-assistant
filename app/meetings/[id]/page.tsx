import Link from "next/link";
import { notFound } from "next/navigation";
import { GenerateSummaryButton } from "@/components/GenerateSummaryButton";
import { getMeetingById } from "@/lib/db";
import { formatDate } from "@/lib/utils";

type MeetingDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MeetingDetailPage({ params }: MeetingDetailPageProps) {
  const { id } = await params;
  const meetingId = Number(id);

  if (Number.isNaN(meetingId)) {
    notFound();
  }

  const record = await getMeetingById(meetingId);

  if (!record) {
    notFound();
  }

  const { meeting, generatedOutput } = record;

  return (
    <>
      <section className="page-header">
        <h1>{meeting.account_name}</h1>
        <p>
          Meeting with {meeting.contact_name} on {formatDate(meeting.meeting_date)}.
        </p>
      </section>

      <section className="detail-grid">
        <div className="card detail-block">
          <div className="section-actions">
            <Link href="/meetings" className="button button-muted">
              Back to History
            </Link>
            <GenerateSummaryButton meetingId={meeting.id} />
          </div>

          <div className="detail-list">
            <div className="detail-item">
              <h3>Meeting Type</h3>
              <p>{meeting.meeting_type}</p>
            </div>
            <div className="detail-item">
              <h3>Notes</h3>
              <p>{meeting.notes}</p>
            </div>
            <div className="detail-item">
              <h3>Pain Points</h3>
              <p>{meeting.pain_points}</p>
            </div>
            <div className="detail-item">
              <h3>Follow-Up Actions</h3>
              <p>{meeting.follow_up_actions}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Generated Outputs</h2>
          {generatedOutput ? (
            <div className="output-stack">
              <div className="output-card">
                <h3>Executive Summary</h3>
                <p>{generatedOutput.executive_summary}</p>
              </div>
              <div className="output-card">
                <h3>Customer Pain Points</h3>
                <pre>{generatedOutput.customer_pain_points}</pre>
              </div>
              <div className="output-card">
                <h3>Recommended Next Steps</h3>
                <pre>{generatedOutput.next_steps}</pre>
              </div>
              <div className="output-card">
                <h3>Follow-Up Email Draft</h3>
                <pre>{generatedOutput.follow_up_email}</pre>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <p>No AI output has been generated for this meeting yet.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
