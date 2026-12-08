"use client";

import { useState } from "react";
import BrandMark from "@/src/components/ui/BrandMark";
import Arrow from "@/src/components/ui/Arrow";
import { NAVIGATION_LINKS } from "@/src/config/site";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return <header className="nav-wrap">
    <nav className="nav shell" aria-label="Main navigation">
      <a href="#home" className="brand" aria-label="OmniTech home"><BrandMark /><span className="wordmark"><b>OMNI</b><span>TECH</span></span></a>
      <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
        {NAVIGATION_LINKS.map(([label, href]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-mobile-cta" href="#contact" onClick={() => setMenuOpen(false)}>Start your project <Arrow /></a>
      </div>
      <a className="button button-small nav-cta" href="#contact">Start a project <Arrow /></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button>
    </nav>
  </header>;
}
