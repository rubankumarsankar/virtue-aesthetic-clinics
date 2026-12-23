import { faqs } from "@/data/home";
import FaqList from "@/components/ui/FaqList";
import Photo from "@/components/ui/Photo";
import Words from "@/components/ui/Words";
import { homeImages } from "@/data/home";
import { faq } from "@/components/ui/canvas";

export default function Faq() {
  return (
    <section id="faqs" className="sec cv-mist" style={{ paddingBlock: 120, background: "#EEF4F2" }}>
      <div className={`wrap ${faq.grid}`}>
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span className="kick">FAQs</span>
          <h2 className="h2" style={{ fontSize: 60, lineHeight: 1 }}>
            <Words text="Frequently Asked" />{" "}
            <em>
              <Words text="Questions" start={2} />
            </em>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "#4A5F5C" }}>
            Have questions before visiting Virtue Aesthetic Clinic? Here are a few general points to help you understand consultations,
            treatments and appointments.
          </p>
          <div className="img faq-visual relative aspect-[298/121] w-full max-w-[300px] overflow-hidden rounded-[20px]" aria-hidden="true">
            <Photo src={homeImages.faq.src} alt="" sizes="300px" />
          </div>
        </div>
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}
