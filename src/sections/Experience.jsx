// src/sections/Experience.jsx
import Reveal from "../components/Reveal.jsx";
import EditBtn from "../components/EditBtn.jsx";
import { motion } from "framer-motion";

export default function Experience({ experience, editable, onEdit }) {
  if (!experience.length) return null;
  return (
    <section className="pf-section" id="experience">
      <div className="pf-wrap">
        {editable ? <EditBtn onClick={() => onEdit("experience")} /> : null}
        <Reveal as="div" className="pf-eyebrow">Career</Reveal>
        <Reveal as="h2" className="pf-h2" delay={0.05}>Professional Experience</Reveal>
        <div className="pf-timeline">
          {experience.map((x, i) => {
            const bullets = (x.details || "").split("\n").map((b) => b.trim()).filter(Boolean);
            return (
              <motion.div
                className="pf-timeline-item"
                key={x.id || i}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="when">{x.duration}</div>
                <div>
                  <h3>{x.role}</h3>
                  <div className="co">{x.company}</div>
                  {bullets.length ? (
                    <ul>
                      {bullets.map((b, j) => <li key={j}>{b}</li>)}
                    </ul>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
