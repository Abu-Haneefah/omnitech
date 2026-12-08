import { site } from "@/src/config/site";

export default function IndustryStrip() {
  return <section className="industry-strip" aria-label="Industries">
    <div className="industry-label">TECHNOLOGY FOR <span>EVERYONE</span></div>
    <div className="industry-track">{[...site.industries, ...site.industries].map((item, index) => <span className="industry-item" key={`${item}-${index}`}><i/> {item}</span>)}</div>
  </section>;
}
