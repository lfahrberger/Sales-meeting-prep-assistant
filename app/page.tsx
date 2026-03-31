import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="page-header">
        <h1>Prepare faster. Follow up smarter.</h1>
        <p>
          A lightweight assistant for sales teams to capture meeting details,
          generate polished follow-up content, and maintain a reliable meeting history.
        </p>
      </section>

      <section className="hero">
        <div className="card hero-panel">
          <h2>Built for fast-moving sales conversations</h2>
          <p>
            Capture the essentials from each meeting, preserve them in a structured
            database, and generate practical AI outputs that help reps move deals forward.
          </p>
          <div className="hero-actions">
            <Link href="/new-meeting" className="button button-primary">
              New Meeting
            </Link>
            <Link href="/meetings" className="button button-secondary">
              Meeting History
            </Link>
          </div>
        </div>

        <div className="card">
          <h2>What this MVP includes</h2>
          <div className="stats-list">
            <div className="stats-item">
              <strong>Structured meeting capture</strong>
              <div>Save account, contact, notes, pain points, and next actions.</div>
            </div>
            <div className="stats-item">
              <strong>AI-generated follow-up</strong>
              <div>Create summaries, pain point recap, next steps, and an email draft.</div>
            </div>
            <div className="stats-item">
              <strong>Historical visibility</strong>
              <div>Review past meetings through a clean history and detail workflow.</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
