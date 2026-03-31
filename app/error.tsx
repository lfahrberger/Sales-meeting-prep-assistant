"use client";

export default function RootError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="card empty-state">
      <h1>Something went wrong</h1>
      <p>{error.message || "An unexpected error occurred."}</p>
      <div className="section-actions" style={{ justifyContent: "center" }}>
        <button type="button" className="button button-primary" onClick={() => reset()}>
          Try Again
        </button>
      </div>
    </section>
  );
}
