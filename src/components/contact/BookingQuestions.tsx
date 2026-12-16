import { bookingFaqs } from "@/data/contact";
import SectionIntro from "@/components/ui/SectionIntro";
import FaqList from "@/components/ui/FaqList";

export default function BookingQuestions() {
  return (
    <section className="sec" style={{ paddingBlock: "20px 120px" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <SectionIntro kicker="Before you visit" title="Booking Questions" titleSize={56} />
        <FaqList faqs={bookingFaqs} groupName="booking-faq-accordion" />
      </div>
    </section>
  );
}
