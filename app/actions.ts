"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createMeeting } from "@/lib/db";
import { meetingFormSchema } from "@/lib/validations";

export type FormState = {
  errors?: Record<string, string[]>;
  message?: string;
};

export async function createMeetingAction(
  _previousState: FormState,
  formData: FormData
): Promise<FormState> {
  const payload = {
    accountName: String(formData.get("account_name") || ""),
    contactName: String(formData.get("contact_name") || ""),
    meetingDate: String(formData.get("meeting_date") || ""),
    meetingType: String(formData.get("meeting_type") || ""),
    notes: String(formData.get("notes") || ""),
    painPoints: String(formData.get("pain_points") || ""),
    followUpActions: String(formData.get("follow_up_actions") || "")
  };

  const validated = meetingFormSchema.safeParse(payload);

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      message: "Please correct the highlighted fields."
    };
  }

  try {
    await createMeeting(validated.data);
  } catch (error) {
    return {
      message:
        error instanceof Error
          ? error.message
          : "Unable to save the meeting. Please check your database connection."
    };
  }

  revalidatePath("/meetings");
  redirect("/meetings?success=1");
}
