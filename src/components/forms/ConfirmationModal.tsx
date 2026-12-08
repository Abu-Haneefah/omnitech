"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import type { ContactFormValues } from "@/src/lib/contact-schema";
import Arrow from "@/src/components/ui/Arrow";

type Props = { submission: ContactFormValues; sending: boolean; onConfirm: () => void; onCancel: () => void };

export default function ConfirmationModal({ submission, sending, onConfirm, onCancel }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    cancelRef.current?.focus();
    return () => previouslyFocused?.focus();
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && !sending) { onCancel(); return; }
    if (event.key !== "Tab") return;
    const controls = dialogRef.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
    if (!controls?.length) return;
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  return <div className="confirm-backdrop" role="presentation" onClick={event => { if (event.target === event.currentTarget && !sending) onCancel(); }}>
    <div className="confirm-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-description" onKeyDown={handleKeyDown}>
      <button className="confirm-close" type="button" aria-label="Close confirmation" disabled={sending} onClick={onCancel}>×</button>
      <div className="eyebrow"><span className="eyebrow-line"/> BEFORE WE SEND</div>
      <h2 id="confirm-title">Confirm your<br/><span className="gold-text">project enquiry.</span></h2>
      <p id="confirm-description" className="confirm-description">Please review the details below. We will send this enquiry to OmniTech.</p>
      <dl className="confirm-summary">
        <div><dt>Service</dt><dd>{submission.service}</dd></div>
        <div><dt>Name</dt><dd>{submission.name}</dd></div>
        <div><dt>Email</dt><dd>{submission.email}</dd></div>
        <div className="confirm-message"><dt>Message</dt><dd>{submission.message}</dd></div>
      </dl>
      <div className="confirm-actions">
        <button className="confirm-back" type="button" ref={cancelRef} disabled={sending} onClick={onCancel}>Go back and edit</button>
        <button className="button" type="button" disabled={sending} onClick={onConfirm}>{sending ? "Sending…" : "Confirm and send"}{!sending && <Arrow />}</button>
      </div>
    </div>
  </div>;
}
