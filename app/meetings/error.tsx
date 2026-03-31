"use client";

export default function MeetingsError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="card empty-state">
      <h1>Unable to load meetings</h1>
      <p>{error.message || "Please verify the database connection and try again."}</p>
      <div className="section-actions" style={{ justifyContent: "center" }}>
        <button type="button" className="button button-primary" onClick={() => reset()}>
          Retry
        </button>
      </div>
    </section>
  );
}
