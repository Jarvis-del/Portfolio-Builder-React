// src/templates/NocturneTemplate.jsx — split hero (Aurora-style shape) with a fanned 3D gold-frame visual
import { motion } from "framer-motion";
import Nav from "../sections/Nav.jsx";
import Skills from "../sections/Skills.jsx";
import Projects from "../sections/Projects.jsx";
import Experience from "../sections/Experience.jsx";
import Education from "../sections/Education.jsx";
import Contact, { Footer } from "../sections/Contact.jsx";
import AnimatedBackground from "../components/AnimatedBackground.jsx";
import Hero3DNocturne from "../components/Hero3DNocturne.jsx";
import EditBtn from "../components/EditBtn.jsx";
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import { StatChip } from "../components/atoms/SectionHeading.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import Social from "../components/Social.jsx";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } }
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

export default function NocturneTemplate({ data: d, meta, editMode, onEdit, projects, experience, education, testimonials, skills }) {
  return (
    <>
      <Nav data={d} />

      <section className="pf-hero pf-section" id="home">
        <AnimatedBackground variant={meta.bg} />
        {editMode ? <EditBtn onClick={() => onEdit("hero")} /> : null}
        <motion.div className="pf-hero-inner" variants={container} initial="hidden" animate="show">
          <div>
            <motion.div className="pf-eyebrow" variants={item}>{d.role || "Your Role"}</motion.div>
            <motion.h1 className="pf-name" variants={item}>{d.name || "Your Name"}</motion.h1>
            <motion.p className="pf-tagline pf-tagline-quote" variants={item}>
              &ldquo;{d.tagline || "A short, confident line about the work you do."}&rdquo;
            </motion.p>
            <motion.div className="pf-hero-cta" variants={item}>
              <MagneticButton as="a" className="pf-btn pf-btn-primary" href="#projects">View Work</MagneticButton>
              <MagneticButton as="a" className="pf-btn pf-btn-ghost" href="#contact">Get In Touch</MagneticButton>
            </motion.div>
            <motion.div variants={item}>
              <Social data={d} />
            </motion.div>
          </div>
          <div className="pf-hero-visual">
            <Hero3DNocturne data={d} />
          </div>
        </motion.div>
      </section>

      <section className="pf-section pf-about" id="about">
        <div className="pf-wrap">
          {editMode ? <EditBtn onClick={() => onEdit("about")} /> : null}
          <Reveal as="div" className="pf-eyebrow">About</Reveal>
          <Reveal as="h2" className="pf-h2" delay={0.05}>Who I Am</Reveal>
          <div className="pf-about-grid">
            <Reveal as="p" className="pf-about-text pf-dropcap" delay={0.1}>
              {d.about || "Tell visitors what you build and why it matters."}
            </Reveal>
            <RevealGroup className="pf-stats" stagger={0.08}>
              <RevealItem><StatChip n={(d.yearsExperience || "1") + "+"} l="Years Experience" /></RevealItem>
              <RevealItem><StatChip n={projects.length || 2} l="Projects Shipped" /></RevealItem>
              <RevealItem><StatChip n={experience.length} l="Roles Held" /></RevealItem>
              <RevealItem><StatChip n={skills.length} l="Core Skills" /></RevealItem>
            </RevealGroup>
          </div>
        </div>
      </section>

      <Skills skills={skills} editable={editMode} onEdit={onEdit} />
      <Projects projects={projects} editable={editMode} onEdit={onEdit} />
      <Experience experience={experience} editable={editMode} onEdit={onEdit} />
      <Education education={education} editable={editMode} onEdit={onEdit} />

      {testimonials.length ? (
        <section className="pf-section">
          <div className="pf-wrap pf-narrow">
            {editMode ? <EditBtn onClick={() => onEdit("testimonials")} /> : null}
            <Reveal as="div" className="pf-eyebrow">Kind Words</Reveal>
            <Reveal as="h2" className="pf-h2" delay={0.05}>Testimonials</Reveal>
            {testimonials.map((x, i) => (
              <Reveal as="blockquote" className="pf-pullquote" key={x.id || i} delay={i * 0.06}>
                <p>&ldquo;{x.quote}&rdquo;</p>
                <cite>— {x.name}, {x.role}</cite>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      <Contact data={d} editable={editMode} onEdit={onEdit} />
      <Footer name={d.name} />
    </>
  );
}
