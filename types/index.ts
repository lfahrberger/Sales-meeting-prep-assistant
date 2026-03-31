export type MeetingType = "intro" | "discovery" | "technical" | "exec" | "follow-up";

export interface Meeting {
  id: number;
  account_name: string;
  contact_name: string;
  meeting_date: string;
  meeting_type: MeetingType;
  notes: string;
  pain_points: string;
  follow_up_actions: string;
  created_at: string;
}

export interface GeneratedOutput {
  id: number;
  meeting_id: number;
  executive_summary: string;
  customer_pain_points: string;
  next_steps: string;
  follow_up_email: string;
  created_at: string;
}

export interface MeetingWithOutput {
  meeting: Meeting;
  generatedOutput: GeneratedOutput | null;
}
