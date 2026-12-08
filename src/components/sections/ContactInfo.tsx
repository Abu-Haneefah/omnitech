"use client";

import { CONTACT_EMAIL } from "@/src/config/site";
import { useServiceSelection } from "@/src/components/forms/ServiceSelectionProvider";
import Arrow from "@/src/components/ui/Arrow";
import { whatsappLink } from "@/src/lib/whatsapp-link";

export default function ContactInfo() {
  const { selectedService } = useServiceSelection();
  return <div className="contact-intro">
    <div className="eyebrow"><span className="eyebrow-line"/> YOUR NEXT STEP</div>
    <h2>Start your<br/><span className="gold-text">project.</span></h2>
    <p className="lead">Choose a service, tell us what you envision, and let us get the conversation started.</p>
    <div className="contact-details"><span>DIRECT CONTACT</span><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL} <Arrow /></a><a href={whatsappLink(selectedService)} target="_blank" rel="noreferrer">Chat on WhatsApp <Arrow /></a></div>
  </div>;
}
