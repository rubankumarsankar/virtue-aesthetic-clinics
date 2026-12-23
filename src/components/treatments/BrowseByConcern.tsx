"use client";

import Link from "next/link";
import { useDeferredValue, useState } from "react";
import BookTrigger from "@/components/booking/BookTrigger";
import { ArrowRight, SearchIcon } from "@/components/ui/Icons";
import { concernRows } from "@/data/treatments-hub";
import Words from "@/components/ui/Words";
import { cx, hb } from "@/components/hub/hb";

const k = hb.concern;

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

        <div className={cx("rv", k.tools)}>
          <label className={k.search}>
            <SearchIcon size={18} />
            <span className="sr-only">Search concerns</span>
            <input className={k.input} type="search" placeholder="Type a concern, e.g. scars, hair fall, tan" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <span style={{ fontSize: 14, color: "#5F7471" }} aria-live="polite">
            Showing <b style={{ color: "#173532" }}>{rows.length}</b> of {concernRows.length} concerns
          </span>
        </div>

        <div className="rv rv-tall">
          {rows.length > 0 && (
            <table className={k.table}>
              <thead className={k.head}>
                <tr>
                  <th scope="col" className={k.th}>If your concern is…</th>
                  <th scope="col" className={k.th}>Start here</th>
                  <th scope="col" className={k.th}>Related treatments</th>
                </tr>
              </thead>
              <tbody className={k.body}>
                {rows.map((r, i) => (
                  <tr key={`${query}-${r.concern}`} className={k.row} style={{ animationDelay: `${i * 0.03}s` }}>
                    <td className={k.td(true)} data-label="If your concern is…">
                      {r.concern}
                    </td>
                    <td className={k.td()} data-label="Start here">
                      {hrefs[r.start] ? (
                        <Link className={k.start(true)} href={hrefs[r.start]} data-track="concern_table_click" data-track-label={`${r.concern} → ${r.start}`}>
                          {r.start} <ArrowRight size={14} />
                        </Link>
                      ) : (
                        <span className={k.start(false)}>{r.start}</span>
                      )}
                    </td>
                    <td className={k.td()} data-label="Related treatments">
                      {r.related.length ? (
                        <div className={k.related}>
                          {r.related.map((n) =>
                            hrefs[n] ? (
                              <Link key={n} href={hrefs[n]} data-track="concern_table_click" data-track-label={`${r.concern} → ${n}`}>
                                {n}
                              </Link>
                            ) : (
                              <span key={n} className={k.off}>
                                {n}
                              </span>
                            ),
                          )}
                        </div>
                      ) : (
                        <span className={k.none}>–</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {rows.length === 0 && (
            <div className={k.empty}>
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
