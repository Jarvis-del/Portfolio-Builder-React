// src/templates/MonolithTemplate.jsx
import { motion } from "framer-motion";
import Nav from "../sections/Nav.jsx";
import AnimatedBackground from "../components/AnimatedBackground.jsx";
import EditBtn from "../components/EditBtn.jsx";
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import { StatChip, EduCard, TestimonialCard } from "../components/atoms/SectionHeading.jsx";
import { ProjectStacked } from "../components/ProjectRow.jsx";
import Marquee from "../components/Marquee.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import Social from "../components/Social.jsx";

export default function MonolithTemplate({ data: d, meta, editMode, onEdit, projects, experience, education, testimonials, skills }) {
  return (
    <>
      <Nav data={d} />

      <section className="pf-hero pf-monolith-hero pf-section" id="home">
        <AnimatedBackground variant={meta.bg} />
        {editMode ? <EditBtn onClick={() => onEdit("hero")} /> : null}
        <div className="pf-wrap">
          <motion.h1
            className="pf-name pf-monolith-name"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {(d.name || "Your Name").split(" ").map((word, i) => (
              <span className="mn-line" key={i}>{word}</span>
            ))}
          </motion.h1>
          <Reveal as="div" className="pf-role" delay={0.15}>{d.role || "Your Role"}</Reveal>
          <Reveal as="p" className="pf-tagline" delay={0.2}>{d.tagline || "A short, confident line about the work you do."}</Reveal>
          <Reveal delay={0.25}>
            <div className="pf-hero-cta">
              <MagneticButton as="a" className="pf-btn pf-btn-primary" href="#projects">View Work</MagneticButton>
              <MagneticButton as="a" className="pf-btn pf-btn-ghost" href="#contact">Get In Touch</MagneticButton>
            </div>
          </Reveal>
          <Reveal delay={0.3}><Social data={d} /></Reveal>
        </div>
      </section>

      {skills.length ? <Marquee items={skills} /> : null}

      <section className="pf-section" id="about">
        <div className="pf-wrap">
          {editMode ? <EditBtn onClick={() => onEdit("about")} /> : null}
          <Reveal as="div" className="pf-eyebrow">About</Reveal>
          <Reveal as="h2" className="pf-h2" delay={0.05}>Who I Am</Reveal>
          <div className="pf-about-grid">
            <Reveal as="p" className="pf-about-text" delay={0.1}>{d.about || "Tell visitors what you build and why it matters."}</Reveal>
            <RevealGroup className="pf-stats" stagger={0.08}>
              <RevealItem><StatChip n={(d.yearsExperience || "1") + "+"} l="Years Experience" /></RevealItem>
              <RevealItem><StatChip n={projects.length || 2} l="Projects Shipped" /></RevealItem>
              <RevealItem><StatChip n={experience.length} l="Roles Held" /></RevealItem>
              <RevealItem><StatChip n={skills.length} l="Core Skills" /></RevealItem>
            </RevealGroup>
          </div>
        </div>
      </section>

      <section className="pf-section" id="projects">
        <div className="pf-wrap">
          {editMode ? <EditBtn onClick={() => onEdit("projects")} /> : null}
          <Reveal as="div" className="pf-eyebrow">Case Studies</Reveal>
          <Reveal as="h2" className="pf-h2" delay={0.05}>Projects I&apos;ve Built</Reveal>
          <div className="pf-project-stacked-list">
            {(projects.length ? projects : [{ title: "Your Project", description: "Describe what it does." }]).map((p, i) => (
              <ProjectStacked project={p} index={i} key={p.id || i} />
            ))}
          </div>
        </div>
      </section>

      {experience.length ? (
        <section className="pf-section" id="experience">
          <div className="pf-wrap">
            {editMode ? <EditBtn onClick={() => onEdit("experience")} /> : null}
            <Reveal as="div" className="pf-eyebrow">Career</Reveal>
            <Reveal as="h2" className="pf-h2" delay={0.05}>Professional Experience</Reveal>
            <div className="pf-timeline">
              {experience.map((x, i) => {
                const bullets = (x.details || "").split("\n").map((b) => b.trim()).filter(Boolean);
                return (
                  <motion.div className="pf-timeline-item" key={x.id || i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, delay: i * 0.08 }}>
                    <div className="when">{x.duration}</div>
                    <div>
                      <h3>{x.role}</h3>
                      <div className="co">{x.company}</div>
                      {bullets.length ? <ul>{bullets.map((b, j) => <li key={j}>{b}</li>)}</ul> : null}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {education.length ? (
        <section className="pf-section">
          <div className="pf-wrap">
            {editMode ? <EditBtn onClick={() => onEdit("education")} /> : null}
            <Reveal as="div" className="pf-eyebrow">Academics</Reveal>
            <Reveal as="h2" className="pf-h2" delay={0.05}>Education</Reveal>
            <RevealGroup className="pf-edu-grid" stagger={0.08}>
              {education.map((x, i) => <RevealItem key={x.id || i}><EduCard item={x} /></RevealItem>)}
            </RevealGroup>
          </div>
        </section>
      ) : null}

      {testimonials.length ? (
        <section className="pf-section">
          <div className="pf-wrap">
            {editMode ? <EditBtn onClick={() => onEdit("testimonials")} /> : null}
            <Reveal as="div" className="pf-eyebrow">Kind Words</Reveal>
            <Reveal as="h2" className="pf-h2" delay={0.05}>Testimonials</Reveal>
            <RevealGroup className="pf-testi-grid" stagger={0.1}>
              {testimonials.map((x, i) => <RevealItem key={x.id || i}><TestimonialCard item={x} /></RevealItem>)}
            </RevealGroup>
          </div>
        </section>
      ) : null}

      <section className="pf-section" id="contact">
        <div className="pf-wrap">
          {editMode ? <EditBtn onClick={() => onEdit("contact")} /> : null}
          <Reveal className="pf-contact-box" y={36}>
            <div className="pf-eyebrow">Get In Touch</div>
            <h2 className="pf-h2">Let&apos;s Build Something</h2>
            <p>Open to full-time roles, freelance projects and interesting conversations.</p>
            <div className="pf-contact-links">
              {d.email ? <MagneticButton as="a" className="pf-btn pf-btn-primary" href={"mailto:" + d.email}>Email Me</MagneticButton> : null}
              <Social data={d} />
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="pf-footer">© {new Date().getFullYear()} {d.name || "Your Name"} · Built with Portfolio Studio</footer>
    </>
  );
}
