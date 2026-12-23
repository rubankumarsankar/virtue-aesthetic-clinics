"use client";

import Link from "next/link";
import { useDeferredValue, useState } from "react";
import BookTrigger from "@/components/booking/BookTrigger";
import { ArrowRight, SearchIcon } from "@/components/ui/Icons";
import { concernRows } from "@/data/treatments-hub";
import Words from "@/components/ui/Words";

/**
 * Searchable concern → treatment guide, built as a real table (cards on mobile).
 * Hrefs are resolved on the server and list only built pages; other names render as plain text.
 */
export default function BrowseByConcern({ hrefs }: { hrefs: Record<string, string> }) {
  const [q, setQ] = useState("");
  const query = useDeferredValue(q).trim().toLowerCase();
  const rows = concernRows.filter((r) => !query || `${r.concern} ${r.start} ${r.related.join(" ")}`.toLowerCase().includes(query));

  return (
    <section id="browse-by-concern" className="sec" style={{ paddingBlock: 110, background: "#EEF4F2" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        <div className="rv g2" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 48, alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <span className="kick">Concern → treatment guide</span>
            <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02, fontWeight: 600 }}>
              <Words text="Browse by Concern" />
            </h2>
          </div>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5F5C" }}>
            Find your concern, then start with the first page listed. The related pages are options a doctor may discuss. They are not
            recommendations for you.
          </p>
        </div>

        <div className="hb-ctools rv">
          <label className="hb-csearch">
            <SearchIcon size={18} />
            <span className="sr-only">Search concerns</span>
            <input type="search" placeholder="Type a concern, e.g. scars, hair fall, tan" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <span style={{ fontSize: 14, color: "#5F7471" }} aria-live="polite">
            Showing <b style={{ color: "#173532" }}>{rows.length}</b> of {concernRows.length} concerns
          </span>
        </div>

        <div className="rv rv-tall">
          {rows.length > 0 && (
            <table className="hb-ctable">
              <thead>
                <tr>
                  <th scope="col">If your concern is…</th>
                  <th scope="col">Start here</th>
                  <th scope="col">Related treatments</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={`${query}-${r.concern}`} style={{ animationDelay: `${i * 0.03}s` }}>
                    <td className="cq" data-label="If your concern is…">
                      {r.concern}
                    </td>
                    <td data-label="Start here">
                      {hrefs[r.start] ? (
                        <Link className="hb-start" href={hrefs[r.start]} data-track="concern_table_click" data-track-label={`${r.concern} → ${r.start}`}>
                          {r.start} <ArrowRight size={14} />
                        </Link>
                      ) : (
                        <span className="hb-start off">{r.start}</span>
                      )}
                    </td>
                    <td data-label="Related treatments">
                      {r.related.length ? (
                        <div className="hb-rel">
                          {r.related.map((n) =>
                            hrefs[n] ? (
                              <Link key={n} href={hrefs[n]} data-track="concern_table_click" data-track-label={`${r.concern} → ${n}`}>
                                {n}
                              </Link>
                            ) : (
                              <span key={n} className="hb-inc-off">
                                {n}
                              </span>
                            ),
                          )}
                        </div>
                      ) : (
                        <span className="hb-none">–</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {rows.length === 0 && (
            <div className="hb-cempty">
              No match. Try another word, or{" "}
              <BookTrigger trackLocation="concern_search_empty" style={{ border: 0, background: "none", padding: 0, font: "inherit", color: "#173532", textDecoration: "underline", cursor: "pointer" }}>
                book a consultation
              </BookTrigger>{" "}
              and describe your concern.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
