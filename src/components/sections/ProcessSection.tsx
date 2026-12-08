import { process } from "@/src/config/site";

export default function ProcessSection() {
  return <section className="process-section section-pad"><div className="shell">
    <div className="section-heading process-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> HOW WE WORK</div><h2>From first thought<br/> to <span className="gold-text">what comes next.</span></h2></div><p>Clear steps keep good ideas moving. We work with you at every stage.</p></div>
    <div className="process-line">{process.map((step, index) => <div className="process-step" key={step}><span className="process-dot">{String(index + 1).padStart(2, "0")}</span><div><small>0{index + 1}</small><h3>{step}</h3></div></div>)}</div>
  </div></section>;
}
