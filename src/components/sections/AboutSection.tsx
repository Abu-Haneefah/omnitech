import BrandMark from "@/src/components/ui/BrandMark";

export default function AboutSection() {
  return <section className="about section-pad" id="about"><div className="shell about-layout">
    <div className="about-left"><div className="eyebrow"><span className="eyebrow-line"/> WHO WE ARE</div><h2>One word.<br/><span className="gold-text">Every possibility.</span></h2><div className="omni-equation"><span>OMNI</span><b>=</b><span>ALL</span><i/></div></div>
    <div className="about-right"><p className="lead">We are OmniTech. We design and build digital products for every industry, helping founders, businesses, and individuals turn ideas into working products.</p><p>“Omni” means all, or every. We believe useful technology should be within reach of every business and every person with a good idea.</p><div className="mission"><span className="mission-mark"><BrandMark /></span><div><small>OUR MISSION</small><p>Build practical, well-designed technology that solves real problems and make it accessible to everyone who needs it.</p></div></div></div>
  </div></section>;
}
