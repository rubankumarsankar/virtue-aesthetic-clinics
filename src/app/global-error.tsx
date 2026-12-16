"use client";

import { useEffect } from "react";

/** Last-resort fallback when the root layout itself fails. Replaces the whole document, so styles are inline. */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en-IN">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", color: "#173532", background: "#fff" }}>
        <title>Something went wrong | Virtue Aesthetic Clinic</title>
        <main role="alert" style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center", maxWidth: 520 }}>
            <h1 style={{ fontSize: 32, margin: 0 }}>This page didn&apos;t load properly</h1>
            <p style={{ fontSize: 17, lineHeight: 1.6, margin: 0, color: "#4A5F5C" }}>
              Please check your internet connection and try again, or call the clinic on <a href="tel:+917530030580">+91 75300 30580</a>.
            </p>
            <button
              type="button"
              onClick={() => retry()}
              style={{ minHeight: 48, padding: "0 24px", borderRadius: 999, border: 0, background: "#173532", color: "#fff", font: "600 15px system-ui, sans-serif", cursor: "pointer" }}
            >
              Try Again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
