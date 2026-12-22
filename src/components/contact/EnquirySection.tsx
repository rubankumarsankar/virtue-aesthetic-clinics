import { Title } from "@/components/ui/ClinicPage";
import EnquiryForm from "./EnquiryForm";

export default function EnquirySection() {
  return <section id="enquiry" className="wrap vc-section vc-grid">
    <div>
      <Title label="Enquiry">Send Us an Enquiry</Title>
      <p>Tell us what you’d like help with and our team will get back to you.</p>
    </div>
    <EnquiryForm />
  </section>;
}
