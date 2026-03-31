import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { generateMeetingOutput } from "@/lib/ai";
import { getMeetingById, upsertGeneratedOutput } from "@/lib/db";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const meetingId = Number(id);

    if (Number.isNaN(meetingId)) {
      return NextResponse.json({ error: "Invalid meeting id." }, { status: 400 });
    }

    const record = await getMeetingById(meetingId);

    if (!record) {
      return NextResponse.json({ error: "Meeting not found." }, { status: 404 });
    }

    const generated = await generateMeetingOutput(record.meeting);
    await upsertGeneratedOutput(record.meeting.id, generated);
    revalidatePath("/meetings");
    revalidatePath(`/meetings/${record.meeting.id}`);

    return NextResponse.json({ ok: true, generated });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to generate summary. Please review your LLM and database configuration."
      },
      { status: 500 }
    );
  }
}
