// src/sections/Hero.jsx
import { motion } from "framer-motion";
import AnimatedBackground from "../components/AnimatedBackground.jsx";
import CursorGlow from "../components/CursorGlow.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import EditBtn from "../components/EditBtn.jsx";
import Social from "../components/Social.jsx";
import { initials } from "../lib/format.js";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } }
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export default function Hero({ data: d, bgVariant, editable, onEdit }) {
  const skills = (d.skills || "").split(",").map((s) => s.trim()).filter(Boolean);

  return (
    <section className="pf-hero pf-section" id="home">
      <AnimatedBackground variant={bgVariant} />
      {editable ? <EditBtn onClick={() => onEdit("hero")} /> : null}
      <motion.div className="pf-hero-inner" variants={container} initial="hidden" animate="show">
        <div style={{ position: "relative" }}>
          <CursorGlow />
          <motion.div className="pf-hero-tags" variants={item}>
            {skills.slice(0, 4).map((s, i) => (
              <span className="pf-hero-tag" key={i}>{s}</span>
            ))}
          </motion.div>
          <motion.h1 className="pf-name" variants={item}>{d.name || "Your Name"}</motion.h1>
          <motion.div className="pf-role" variants={item}>{d.role || "Your Role"}</motion.div>
          <motion.p className="pf-tagline" variants={item}>
            {d.tagline || "A short, confident line about the work you do."}
          </motion.p>
          <motion.div className="pf-hero-cta" variants={item}>
            <MagneticButton as="a" className="pf-btn pf-btn-primary" href="#projects">
              View Work
            </MagneticButton>
            <MagneticButton as="a" className="pf-btn pf-btn-ghost" href="#contact">
              Get In Touch
            </MagneticButton>
          </motion.div>
          <motion.div variants={item}>
            <Social data={d} />
          </motion.div>
        </div>
        <motion.div
          className="pf-hero-visual"
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pf-avatar-wrap">
            {d.avatarDataUrl ? (
              <img className="pf-avatar" src={d.avatarDataUrl} alt={d.name} />
            ) : (
              <div className="pf-avatar-fallback">{initials(d.name)}</div>
            )}
            <motion.div
              className="pf-exp-badge"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6, type: "spring", stiffness: 200 }}
            >
              <div className="num">{(d.yearsExperience || "1") + "+"}</div>
              <div className="lbl">Years Exp.</div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
