import OpenAI from "openai";
import { z } from "zod";
import { getLlmApiKey, getLlmModel } from "@/lib/env";
import type { Meeting } from "@/types";

let openAiClient: OpenAI | null = null;

const generatedOutputSchema = z.object({
  executive_summary: z.string().min(1),
  customer_pain_points: z.string().min(1),
  next_steps: z.string().min(1),
  follow_up_email: z.string().min(1)
});

const promptTemplate = `
You are a sales enablement assistant helping a sales representative prepare clear, professional follow-up material after a customer meeting.

Use ONLY the meeting data provided below. Do not invent facts, product claims, pricing, technical details, or commitments that are not explicitly stated.

Return valid JSON with exactly these keys:
- executive_summary
- customer_pain_points
- next_steps
- follow_up_email

Writing instructions:
- executive_summary: 2-4 sentences, concise and executive-friendly
- customer_pain_points: bullet-style text using hyphens, focused only on the customer's challenges mentioned in the meeting
- next_steps: bullet-style text using hyphens, practical actions the sales rep should take next
- follow_up_email: a polished follow-up email draft with subject line on the first line in the format "Subject: ..."

Meeting Data:
Account Name: {{account_name}}
Contact Name: {{contact_name}}
Meeting Date: {{meeting_date}}
Meeting Type: {{meeting_type}}
Notes:
{{notes}}

Pain Points:
{{pain_points}}

Follow-Up Actions:
{{follow_up_actions}}
`.trim();

const getOpenAiClient = () => {
  if (!openAiClient) {
    openAiClient = new OpenAI({
      apiKey: getLlmApiKey()
    });
  }

  return openAiClient;
};

export const buildPromptFromMeeting = (meeting: Meeting) =>
  promptTemplate
    .replace("{{account_name}}", meeting.account_name)
    .replace("{{contact_name}}", meeting.contact_name)
    .replace("{{meeting_date}}", meeting.meeting_date)
    .replace("{{meeting_type}}", meeting.meeting_type)
    .replace("{{notes}}", meeting.notes)
    .replace("{{pain_points}}", meeting.pain_points)
    .replace("{{follow_up_actions}}", meeting.follow_up_actions);

export const generateMeetingOutput = async (meeting: Meeting) => {
  const response = await getOpenAiClient().responses.create({
    model: getLlmModel(),
    input: buildPromptFromMeeting(meeting),
    text: {
      format: {
        type: "json_schema",
        name: "meeting_summary",
        schema: {
          type: "object",
          properties: {
            executive_summary: { type: "string" },
            customer_pain_points: { type: "string" },
            next_steps: { type: "string" },
            follow_up_email: { type: "string" }
          },
          required: [
            "executive_summary",
            "customer_pain_points",
            "next_steps",
            "follow_up_email"
          ],
          additionalProperties: false
        }
      }
    }
  });

  const content = response.output_text;

  if (!content) {
    throw new Error("The language model returned an empty response.");
  }

  return generatedOutputSchema.parse(JSON.parse(content));
};

export const aiPromptTemplate = promptTemplate;
