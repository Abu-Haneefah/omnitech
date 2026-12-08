"use client";

import { motion, useReducedMotion } from "motion/react";
import Arrow from "@/src/components/ui/Arrow";
import { useServiceSelection } from "@/src/components/forms/ServiceSelectionProvider";
import { serviceCards } from "@/src/config/site";

export default function ServicesSection() {
  const reduceMotion = useReducedMotion();
  const { selectService } = useServiceSelection();
  return (
    <section className="services section-pad" id="services">
      <div className="shell">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> WHAT WE DO
            </div>
            <h2>
              Big ideas, <span className="gold-text">built right.</span>
            </h2>
          </div>
          <p>
            From the first sketch to a product people can use, we help you make
            your next move.
          </p>
        </div>
        <div className="service-grid">
          {serviceCards.map((card, index) => (
            <motion.article
              className="service-card"
              key={card.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
            >
              <div className="service-top">
                <span className="service-icon">{card.icon}</span>
                <span className="card-number">0{index + 1}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.detail}</p>
              <button
                className="service-link"
                type="button"
                onClick={() => {
                  selectService(card.service);
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Let us talk about it <Arrow />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
