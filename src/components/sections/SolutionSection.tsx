"use client";

import { motion, useReducedMotion } from "motion/react";
import { solution } from "@/src/config/site";

export default function SolutionSection() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="solution section-pad" id="solution">
      <div className="shell solution-layout">
        <div className="solution-intro">
          <div className="eyebrow">
            <span className="eyebrow-line" /> A SMARTER WAY TO BUILD
          </div>
          <h2>
            Build what you envision.
            <br />
            <span className="gold-text">Keep your budget.</span>
          </h2>
          <p>
            A great product starts with clear priorities. We help you spend on
            what matters and grow with confidence.
          </p>
          <a className="text-link" href="#contact">
            Plan your first step <span>↗</span>
          </a>
          <div className="solution-watermark">
            01<span>—</span>05
          </div>
        </div>
        <div className="solution-list">
          {solution.map(([number, title, description], index) => (
            <motion.article
              className="solution-row"
              key={number}
              initial={reduceMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <span className="solution-n">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <span className="row-arrow">↗</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
