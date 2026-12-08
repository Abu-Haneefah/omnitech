"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/src/config/site";

type Props = { value: string; onChange: (value: string) => void; onBlur: () => void; triggerRef: (element: HTMLButtonElement | null) => void; error?: string };

export default function ServiceDropdown({ value, onChange, onBlur, triggerRef, error }: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [open, setOpen] = useState(false);
  const selectedIndex = site.services.indexOf(value);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function openMenu() {
    setOpen(true);
    requestAnimationFrame(() => optionRefs.current[selectedIndex >= 0 ? selectedIndex : 0]?.focus());
  }

  function focusOption(index: number) {
    optionRefs.current[(index + site.services.length) % site.services.length]?.focus();
  }

  return <div className="custom-service" ref={wrapperRef}>
    <button id="service-picker" ref={triggerRef} className="custom-service-trigger" type="button" aria-haspopup="listbox" aria-expanded={open} aria-controls="service-options" aria-labelledby="service-label" aria-describedby={error ? "service-error" : undefined} onBlur={onBlur} onClick={() => setOpen(!open)} onKeyDown={event => {
      if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") { event.preventDefault(); openMenu(); }
    }}>
      <span className={value ? "" : "placeholder"}>{value || "Select a service"}</span><span className="select-chevron" aria-hidden="true"/>
    </button>
    <input type="hidden" name="service" value={value}/>
    {open && <div className="custom-service-menu" id="service-options" role="listbox" aria-labelledby="service-label">{site.services.map((item, index) => <button key={item} ref={element => { optionRefs.current[index] = element; }} className="custom-service-option" type="button" role="option" aria-selected={value === item} onClick={() => { onChange(item); setOpen(false); onBlur(); document.getElementById("service-picker")?.focus(); }} onKeyDown={event => {
      if (event.key === "ArrowDown") { event.preventDefault(); focusOption(index + 1); }
      if (event.key === "ArrowUp") { event.preventDefault(); focusOption(index - 1); }
      if (event.key === "Home") { event.preventDefault(); focusOption(0); }
      if (event.key === "End") { event.preventDefault(); focusOption(site.services.length - 1); }
      if (event.key === "Escape") { setOpen(false); document.getElementById("service-picker")?.focus(); }
      if (event.key === "Tab") { event.preventDefault(); setOpen(false); document.getElementById(event.shiftKey ? "service-picker" : "name")?.focus(); }
    }}>{item}{value === item && <span className="service-check" aria-hidden="true">✓</span>}</button>)}</div>}
  </div>;
}
