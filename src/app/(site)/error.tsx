"use client";

import Link from "next/link";
import { useEffect } from "react";
import { clinic } from "@/data/site";

/** Shown inside the site header and footer when a page fails to render or a request is lost (e.g. offline). */
export default function SiteError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="sec" style={{ paddingBlock: "120px 140px" }}>
      <div className="wrap" role="alert" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 20, maxWidth: 640 }}>
        <span className="kick">Something went wrong</span>
        <h1 className="h2" style={{ fontSize: "clamp(34px, 4vw, 52px)", lineHeight: 1.05 }}>
          This page didn&apos;t load properly
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5F5C" }}>
          Please check your internet connection and try again. If it keeps happening, call or WhatsApp the clinic on{" "}
          <a href={clinic.phone.href}>{clinic.phone.display}</a>.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
          <button type="button" className="btn b1" onClick={() => retry()}>
            Try Again
          </button>
          <Link className="btn b2" href="/">
            Go to the Home Page
          </Link>
        </div>
      </div>
    </section>
  );
}
