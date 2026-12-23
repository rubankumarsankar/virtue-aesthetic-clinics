import { Title, cx, vcGrid, vcSection } from "@/components/ui/ClinicPage";
import EnquiryForm from "./EnquiryForm";

export default function EnquirySection() {
  return <section id="enquiry" className={cx("wrap items-start", vcSection(), vcGrid())}>
    <div className="min-[961px]:sticky min-[961px]:top-[120px]">
      <Title label="Enquiry">Send Us an Enquiry</Title>
      <p>Tell us what you’d like help with and our team will get back to you.</p>
    </div>
    <EnquiryForm />
  </section>;
}
