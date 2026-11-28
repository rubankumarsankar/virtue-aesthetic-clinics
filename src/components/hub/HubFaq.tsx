import { Tbc } from "./Tbc";

export default function HubFaq({ title, faqs }: { title: string; faqs: readonly { q: string; a: string }[] }) {
  return (
    <section id="faqs" className="sec" style={{ paddingBlock: "90px 110px" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 860 }}>
          <span className="kick">FAQs</span>
          <h2 className="h2" style={{ fontSize: 54, lineHeight: 1.02, fontWeight: 600 }}>
            {title}
          </h2>
        </div>
        <div style={{ borderBottom: "1px solid #DCE9E6" }}>
          {faqs.map((f) => (
            <div key={f.q} className="faq rv">
              <h3 style={{ fontSize: 21, fontWeight: 600, lineHeight: 1.3 }}>{f.q}</h3>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: "#4A5F5C" }}>
                <Tbc text={f.a} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
