"use client";

import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormInput, type ContactFormValues } from "@/src/lib/contact-schema";
import { useServiceSelection } from "./ServiceSelectionProvider";
import ServiceDropdown from "./ServiceDropdown";
import ConfirmationModal from "./ConfirmationModal";
import Arrow from "@/src/components/ui/Arrow";
import { site } from "@/src/config/site";
import { whatsappLink } from "@/src/lib/whatsapp-link";

export default function ContactForm() {
  const { selectedService, selectService } = useServiceSelection();
  const [pendingSubmission, setPendingSubmission] = useState<ContactFormValues | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");
  const form = useForm<ContactFormInput, unknown, ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onSubmit",
    defaultValues: { service: selectedService, name: "", email: "", phone: "", message: "", website: "" },
  });
  const { getValues, setValue } = form;
  const service = useWatch({ control: form.control, name: "service" }) || "";
  const message = useWatch({ control: form.control, name: "message" }) || "";

  useEffect(() => {
    if (selectedService && selectedService !== getValues("service")) {
      setValue("service", selectedService, { shouldValidate: true, shouldTouch: true });
    }
  }, [getValues, selectedService, setValue]);

  async function sendEnquiry() {
    if (!pendingSubmission || sending) return;
    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pendingSubmission),
      });
      if (response.status === 204) return;
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We could not send your message.");
      setSent(true);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "We could not send your message. Please email or message us on WhatsApp.");
    } finally {
      setSending(false);
      setPendingSubmission(null);
    }
  }

  if (sent) return <div className="form-card"><div className="form-success" role="status"><div className="success-mark">✓</div><h3>Thank you. We have received your message.</h3><p>We will be in touch about your project.</p><button className="text-link" type="button" onClick={() => { setSent(false); form.reset({ service, name: "", email: "", phone: "", message: "", website: "" }); }}>Send another message <span>↗</span></button></div></div>;

  return <div className="form-card"><form noValidate onSubmit={form.handleSubmit(values => { setFormError(""); setPendingSubmission(values); })}>
    <div className="form-title"><span>LET US MAKE IT REAL</span><p>Tell us a little about what you have in mind.</p></div>
    <label id="service-label" htmlFor="service-picker">What do you need? <span className="required">REQUIRED</span></label>
    <Controller control={form.control} name="service" render={({ field, fieldState }) => <ServiceDropdown value={field.value} onChange={value => { field.onChange(value); selectService(value); }} onBlur={field.onBlur} triggerRef={field.ref} error={fieldState.error?.message}/>}/>
    {form.formState.errors.service && <p className="field-error" id="service-error" role="alert">{form.formState.errors.service.message}</p>}
    <div className="form-row">
      <div><label htmlFor="name">Your name <span className="required">REQUIRED</span></label><input id="name" autoComplete="name" placeholder="Full name" maxLength={120} aria-invalid={Boolean(form.formState.errors.name)} aria-describedby={form.formState.errors.name ? "name-error" : undefined} {...form.register("name")}/>{form.formState.errors.name && <p className="field-error" id="name-error" role="alert">{form.formState.errors.name.message}</p>}</div>
      <div><label htmlFor="email">Email address <span className="required">REQUIRED</span></label><input id="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} aria-invalid={Boolean(form.formState.errors.email)} aria-describedby={form.formState.errors.email ? "email-error" : undefined} {...form.register("email")}/>{form.formState.errors.email && <p className="field-error" id="email-error" role="alert">{form.formState.errors.email.message}</p>}</div>
    </div>
    <label htmlFor="phone">Phone or WhatsApp <span className="optional">OPTIONAL</span></label>
    <input id="phone" type="tel" autoComplete="tel" placeholder="Your number" maxLength={40} aria-invalid={Boolean(form.formState.errors.phone)} aria-describedby={form.formState.errors.phone ? "phone-error" : undefined} {...form.register("phone")}/>
    {form.formState.errors.phone && <p className="field-error" id="phone-error" role="alert">{form.formState.errors.phone.message}</p>}
    <label htmlFor="message">Tell us about your idea <span className="required">REQUIRED</span></label>
    <textarea id="message" placeholder="What would you like to build?" maxLength={2000} rows={4} aria-invalid={Boolean(form.formState.errors.message)} aria-describedby={form.formState.errors.message ? "message-error" : undefined} {...form.register("message")}/>
    {form.formState.errors.message && <p className="field-error" id="message-error" role="alert">{form.formState.errors.message.message}</p>}
    <div className="message-count" aria-live="polite">{message.length} / 2000</div>
    <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" tabIndex={-1} autoComplete="off" {...form.register("website")}/></div>
    {formError && <div className="form-error" role="alert"><p>{formError}</p><a href={`mailto:${site.email}`}>Email us</a><span> · </span><a href={whatsappLink(service, message)} target="_blank" rel="noreferrer">WhatsApp</a></div>}
    <div className="form-bottom"><span>Your project details are sent securely to OmniTech.</span><button className="button" type="submit" disabled={sending}>{sending ? "Sending…" : "Review your enquiry"} {!sending && <Arrow />}</button></div>
    {pendingSubmission && <ConfirmationModal submission={pendingSubmission} sending={sending} onConfirm={sendEnquiry} onCancel={() => { if (!sending) setPendingSubmission(null); }}/>}
  </form></div>;
}
