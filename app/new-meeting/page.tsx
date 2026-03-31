import { MeetingForm } from "./MeetingForm";

export default function NewMeetingPage() {
  return (
    <>
      <section className="page-header">
        <h1>New Meeting</h1>
        <p>
          Enter the details from your latest customer conversation. The meeting record
          will be saved to the database and available in Meeting History.
        </p>
      </section>
      <MeetingForm />
    </>
  );
}
