import BrandMark from "@/src/components/ui/BrandMark";
import { CONTACT_EMAIL, NAVIGATION_LINKS, SOCIAL_LINKS } from "@/src/config/site";
import CurrentYear from "./CurrentYear";

const footerLinks = [...NAVIGATION_LINKS, ["Contact", "#contact"]] as [string, string][];

export default function Footer() {
  return <footer className="footer"><div className="shell">
    <div className="footer-main">
      <a href="#home" className="brand"><BrandMark /><span className="wordmark"><b>OMNI</b><span>TECH</span></span></a>
      <p>Technology for every industry.</p>
      <div className="footer-links">
        {footerLinks.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        {SOCIAL_LINKS.map(({ label, url }) => <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>)}
        <a href={`mailto:${CONTACT_EMAIL}`}>Email us</a>
      </div>
      <a className="footer-top" href="#home">BACK TO TOP ↑</a>
    </div>
    <div className="footer-bottom"><span>© <CurrentYear /> OMNITECH. ALL RIGHTS RESERVED.</span><span>BUILT FOR WHAT IS NEXT.</span></div>
  </div></footer>;
}
