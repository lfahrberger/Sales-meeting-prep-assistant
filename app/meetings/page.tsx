import Link from "next/link";
import { getMeetings } from "@/lib/db";
import { formatDate, truncate } from "@/lib/utils";

type MeetingHistoryPageProps = {
  searchParams: Promise<{
    success?: string;
    q?: string;
    type?: string;
  }>;
};

export default async function MeetingHistoryPage({ searchParams }: MeetingHistoryPageProps) {
  const { success, q, type } = await searchParams;
  const meetings = await getMeetings({
    query: q?.trim() || undefined,
    meetingType: type?.trim() || undefined
  });

  return (
    <>
      <section className="page-header">
        <h1>Meeting History</h1>
        <p>Review saved meetings and open any record to see details or generate follow-up content.</p>
      </section>

      {success === "1" ? (
        <div className="banner banner-success">Meeting saved successfully.</div>
      ) : null}

      <section className="card">
        <form method="GET" className="form-grid" style={{ marginBottom: 24 }}>
          <div className="grid-2">
            <div className="field">
              <label htmlFor="q">Search Meetings</label>
              <input
                id="q"
                name="q"
                type="text"
                defaultValue={q || ""}
                placeholder="Search by account, contact, or notes"
              />
            </div>
            <div className="field">
              <label htmlFor="type">Filter by Meeting Type</label>
              <select id="type" name="type" defaultValue={type || ""}>
                <option value="">All meeting types</option>
                <option value="intro">Intro</option>
                <option value="discovery">Discovery</option>
                <option value="technical">Technical</option>
                <option value="exec">Exec</option>
                <option value="follow-up">Follow-up</option>
              </select>
            </div>
          </div>
          <div className="section-actions" style={{ marginTop: 0 }}>
            <button type="submit" className="button button-primary">
              Apply Filters
            </button>
            <Link href="/meetings" className="button button-secondary">
              Clear
            </Link>
          </div>
        </form>

        {meetings.length === 0 ? (
          <div className="empty-state">
            <p>
              {q || type
                ? "No meetings matched the current filters."
                : "No meetings have been saved yet."}
            </p>
            <div className="section-actions" style={{ justifyContent: "center" }}>
              <Link href="/new-meeting" className="button button-primary">
                Add the first meeting
              </Link>
              {q || type ? (
                <Link href="/meetings" className="button button-secondary">
                  Reset filters
                </Link>
              ) : null}
            </div>
          </div>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Account</th>
                <th>Contact</th>
                <th>Date</th>
                <th>Notes Preview</th>
              </tr>
            </thead>
            <tbody>
              {meetings.map((meeting) => (
                <tr key={meeting.id} className="history-row">
                  <td>
                    <Link href={`/meetings/${meeting.id}`}>{meeting.account_name}</Link>
                  </td>
                  <td>{meeting.contact_name}</td>
                  <td>{formatDate(meeting.meeting_date)}</td>
                  <td>{truncate(meeting.notes, 100)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}
