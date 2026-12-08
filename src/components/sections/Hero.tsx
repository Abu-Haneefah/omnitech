"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import Arrow from "@/src/components/ui/Arrow";

const HeroScene = dynamic(() => import("@/src/components/three/HeroScene"), { ssr: false, loading: () => null });

export default function Hero() {
  const reduceMotion = useReducedMotion();
  return <section className="hero" id="home">
    <HeroScene />
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-orbit orbit-one" aria-hidden="true" />
    <div className="hero-orbit orbit-two" aria-hidden="true" />
    <div className="hero-glow" aria-hidden="true" />
    <motion.div className="hero-content shell" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: "easeOut" }}>
      <div className="eyebrow"><span className="eyebrow-line"/> DIGITAL PRODUCTS, MADE PRACTICAL</div>
      <h1>Technology for<br/> every <span className="gold-text">industry.</span></h1>
      <p className="hero-copy">We turn your ideas into real products,<br className="desktop-break"/> without spending a fortune.</p>
      <div className="hero-actions"><a className="button" href="#contact">Start your project <Arrow /></a><a className="text-link" href="#products">Explore our work <span>↓</span></a></div>
      <div className="hero-foot"><span>BUILT FOR YOUR NEXT BIG IDEA</span><span className="hero-index">01 <i/> 05</span></div>
    </motion.div>
    <div className="hero-side-note">IDEAS INTO IMPACT <span>—</span> OMNITECH</div>
  </section>;
}
