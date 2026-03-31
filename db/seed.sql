INSERT INTO meetings (
  account_name,
  contact_name,
  meeting_date,
  meeting_type,
  notes,
  pain_points,
  follow_up_actions
) VALUES (
  'Acme Industrial',
  'Sarah Chen',
  '2026-03-29',
  'discovery',
  'Initial discovery call with VP of Operations. Sarah explained that their team manages sales handoffs and post-meeting follow-up manually across spreadsheets and email. They are evaluating lightweight tools that can improve consistency without a large IT project. She asked about ease of adoption, how quickly reps could start using the tool, and whether summaries can be generated automatically from meeting notes.',
  'Manual follow-up process causes inconsistent customer communication.\nMeeting notes are stored in too many places and are hard to retrieve later.\nSales reps spend too much time writing recap emails after calls.\nLeadership lacks visibility into historical account conversations.',
  'Send a short recap email.\nSchedule a product demo for next week.\nPrepare examples of AI-generated follow-up emails and executive summaries.\nShare expected implementation steps and estimated rollout effort.'
);

INSERT INTO generated_outputs (
  meeting_id,
  executive_summary,
  customer_pain_points,
  next_steps,
  follow_up_email
)
SELECT
  m.id,
  'Acme Industrial is looking for a simple way to standardize sales follow-up and improve visibility into account conversations. The prospect is focused on ease of adoption, reducing manual work for reps, and giving leadership clearer insight into meeting outcomes.',
  '- Manual follow-up is inconsistent across reps.\n- Meeting notes are fragmented across spreadsheets and email.\n- Reps spend too much time drafting recap emails.\n- Leadership has limited visibility into prior account conversations.',
  '- Send a concise recap of the discovery call.\n- Schedule a live product demo for next week.\n- Share examples of AI-generated summaries and follow-up emails.\n- Outline a lightweight rollout plan and implementation effort.',
  'Subject: Great speaking with you about improving sales follow-up\n\nHi Sarah,\n\nThank you for taking the time to walk through your current sales follow-up process. It was helpful to hear where the team is feeling friction, especially around manual recap work, fragmented notes, and limited visibility into prior account conversations.\n\nBased on our discussion, it sounds like the biggest opportunity is giving reps a simple workflow for capturing meeting details and generating consistent follow-up content without creating a heavy implementation burden.\n\nAs a next step, I would be glad to schedule a product demo next week and share examples of AI-generated summaries and follow-up emails so your team can see the workflow in practice.\n\nPlease let me know what time works best, and I will coordinate the next session.\n\nBest,\n[Your Name]'
FROM meetings m
WHERE m.account_name = 'Acme Industrial'
  AND m.contact_name = 'Sarah Chen'
  AND NOT EXISTS (
    SELECT 1
    FROM generated_outputs go
    WHERE go.meeting_id = m.id
  )
ORDER BY m.id DESC
LIMIT 1;
