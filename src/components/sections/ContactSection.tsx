import ContactForm from "@/src/components/forms/ContactForm";
import ContactInfo from "./ContactInfo";

export default function ContactSection() {
  return <section className="contact section-pad" id="contact"><div className="shell contact-layout"><ContactInfo/><ContactForm/></div></section>;
}
