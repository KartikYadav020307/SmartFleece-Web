"use client";

import { useEffect } from "react";
import { Card, EmptyState, PageHeader } from "@/components/ui";

/**
 * Global App Router error boundary for all authenticated pages in app/(app).
 * Honest error handling: surfaces real operational error states with a retry
 * trigger rather than falling back to mock or demo data.
 */
export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error for debugging while preserving user privacy
    console.error("Mill application error boundary caught:", error);
  }, [error]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Unable to load mill data"
        description="A database query or runtime exception occurred while preparing this view."
      />
      <Card>
        <EmptyState
          icon="⚠️"
          title="Data retrieval failed"
          description={
            error.message && !error.message.includes("digest")
              ? error.message
              : "Failed to fetch live production records from the database. Please try again."
          }
          action={
            <button
              type="button"
              onClick={() => reset()}
              className="btn-primary"
            >
              🔄 Retry Query
            </button>
          }
        />
      </Card>
    </div>
  );
}
