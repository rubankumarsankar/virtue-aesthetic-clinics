import type { ReactNode } from "react";

type Faq = { q: string; a: ReactNode };

type Props = {
  faqs: readonly Faq[];
  /** Native details-group name: only one answer in the group can remain open. */
  groupName?: string;
};

/** Native exclusive accordion: opening one answer closes the previously open answer. */
export default function FaqList({ faqs, groupName = "faq-accordion" }: Props) {
  return (
    <div className="cv-qas">
      {faqs.map((f) => (
        <details key={f.q} name={groupName} className="cv-qa rv">
          <summary>
            {f.q}
            <span className="pm" aria-hidden="true">
              <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <div className="ans">{f.a}</div>
        </details>
      ))}
    </div>
  );
}
