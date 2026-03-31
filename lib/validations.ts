import { z } from "zod";

export const meetingFormSchema = z.object({
  accountName: z.string().trim().min(1, "Account name is required."),
  contactName: z.string().trim().min(1, "Contact name is required."),
  meetingDate: z.string().trim().min(1, "Meeting date is required."),
  meetingType: z.enum(["intro", "discovery", "technical", "exec", "follow-up"]),
  notes: z.string().trim().min(1, "Notes are required."),
  painPoints: z.string().trim().min(1, "Pain points are required."),
  followUpActions: z.string().trim().min(1, "Follow-up actions are required.")
});
