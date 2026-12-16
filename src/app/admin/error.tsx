"use client";

import { useEffect } from "react";

/** Admin fallback when a page or action fails (for example, the database is unreachable). */
export default function AdminError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main style={{ padding: 32, maxWidth: 640 }}>
      <div className="adm-alert" role="alert">
        <strong>Something went wrong.</strong>
        <span>The change may not have been saved. Check your connection and that the database is running, then try again.</span>
        <span>
          <button type="button" className="adm-btn" onClick={() => retry()}>
            Try again
          </button>
        </span>
      </div>
    </main>
  );
}
