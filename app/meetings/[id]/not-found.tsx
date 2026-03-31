import Link from "next/link";

export default function MeetingNotFound() {
  return (
    <section className="card empty-state">
      <h1>Meeting not found</h1>
      <p>The requested meeting record could not be found.</p>
      <Link href="/meetings" className="button button-primary">
        Return to Meeting History
      </Link>
    </section>
  );
}
