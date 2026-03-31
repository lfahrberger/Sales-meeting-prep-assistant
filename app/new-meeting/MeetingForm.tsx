"use client";

import { useActionState } from "react";
import { createMeetingAction, type FormState } from "@/app/actions";
import { SubmitButton } from "@/components/SubmitButton";

const initialState: FormState = {};

export function MeetingForm() {
  const [state, formAction] = useActionState(createMeetingAction, initialState);

  return (
    <section className="card">
      {state.message ? (
        <div className={`banner ${state.errors ? "banner-error" : "banner-success"}`}>
          {state.message}
        </div>
      ) : null}

      <form action={formAction} className="form-grid">
        <div className="grid-2">
          <div className="field">
            <label htmlFor="account_name">Account Name</label>
            <input id="account_name" name="account_name" type="text" required />
            {state.errors?.accountName ? (
              <span className="field-error">{state.errors.accountName[0]}</span>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="contact_name">Contact Name</label>
            <input id="contact_name" name="contact_name" type="text" required />
            {state.errors?.contactName ? (
              <span className="field-error">{state.errors.contactName[0]}</span>
            ) : null}
          </div>
        </div>

        <div className="grid-2">
          <div className="field">
            <label htmlFor="meeting_date">Meeting Date</label>
            <input id="meeting_date" name="meeting_date" type="date" required />
            {state.errors?.meetingDate ? (
              <span className="field-error">{state.errors.meetingDate[0]}</span>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="meeting_type">Meeting Type</label>
            <select id="meeting_type" name="meeting_type" required defaultValue="intro">
              <option value="intro">Intro</option>
              <option value="discovery">Discovery</option>
              <option value="technical">Technical</option>
              <option value="exec">Exec</option>
              <option value="follow-up">Follow-up</option>
            </select>
            {state.errors?.meetingType ? (
              <span className="field-error">{state.errors.meetingType[0]}</span>
            ) : null}
          </div>
        </div>

        <div className="field">
          <label htmlFor="notes">Notes</label>
          <textarea id="notes" name="notes" required />
          {state.errors?.notes ? (
            <span className="field-error">{state.errors.notes[0]}</span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="pain_points">Pain Points</label>
          <textarea id="pain_points" name="pain_points" required />
          {state.errors?.painPoints ? (
            <span className="field-error">{state.errors.painPoints[0]}</span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="follow_up_actions">Follow-Up Actions</label>
          <textarea id="follow_up_actions" name="follow_up_actions" required />
          {state.errors?.followUpActions ? (
            <span className="field-error">{state.errors.followUpActions[0]}</span>
          ) : null}
        </div>

        <div className="section-actions">
          <SubmitButton label="Save Meeting" />
        </div>
      </form>
    </section>
  );
}
