"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

export function GenerateSummaryButton({ meetingId }: { meetingId: number }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPending, startTransition] = useTransition();

  const onClick = async () => {
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/meetings/${meetingId}/generate`, {
        method: "POST"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate summary.");
      }

      startTransition(() => {
        router.refresh();
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to generate summary.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        className="button button-primary"
        disabled={isSubmitting || isPending}
        onClick={onClick}
      >
        {isSubmitting || isPending ? "Generating..." : "Generate Summary"}
      </button>
      {error ? <div className="banner banner-error">{error}</div> : null}
    </div>
  );
}
