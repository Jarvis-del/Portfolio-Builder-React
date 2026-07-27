// src/templates/LinenTemplate.jsx
import { motion } from "framer-motion";
import SidebarNav from "../components/SidebarNav.jsx";
import AnimatedBackground from "../components/AnimatedBackground.jsx";
import EditBtn from "../components/EditBtn.jsx";
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import { StatChip, EduCard } from "../components/atoms/SectionHeading.jsx";
import { ProjectManuscript } from "../components/ProjectRow.jsx";
import MagneticButton from "../components/MagneticButton.jsx";

export default function LinenTemplate({ data: d, meta, editMode, onEdit, projects, experience, education, testimonials, skills }) {
  return (
    <div className="pf-shell-sidebar pf-shell-linen">
      <SidebarNav data={d} />
      <main className="pf-main">
        <section className="pf-section pf-manuscript-hero" id="home">
          <AnimatedBackground variant={meta.bg} />
          {editMode ? <EditBtn onClick={() => onEdit("hero")} /> : null}
          <Reveal as="div" className="pf-eyebrow">{(d.yearsExperience || "1") + "+ years of experience"}</Reveal>
          <Reveal as="h1" className="pf-name" delay={0.06}>{d.name || "Your Name"}</Reveal>
          <Reveal as="div" className="pf-role" delay={0.1}>{d.role || "Your Role"}</Reveal>
          <Reveal as="p" className="pf-tagline" delay={0.15}>{d.tagline || "A short, confident line about the work you do."}</Reveal>
          <Reveal delay={0.2}>
            <div className="pf-hero-cta">
              <MagneticButton as="a" className="pf-btn pf-btn-primary" href="#projects">View Work</MagneticButton>
              <MagneticButton as="a" className="pf-btn pf-btn-ghost" href="#contact">Get In Touch</MagneticButton>
            </div>
          </Reveal>
        </section>

        <hr className="pf-rule" />

        <section className="pf-section" id="about">
          {editMode ? <EditBtn onClick={() => onEdit("about")} /> : null}
          <Reveal as="div" className="pf-eyebrow">About</Reveal>
          <Reveal as="p" className="pf-dropcap" delay={0.08}>{d.about || "Tell visitors what you build and why it matters."}</Reveal>
          <RevealGroup className="pf-stats pf-stats-inline" stagger={0.08}>
            <RevealItem><StatChip n={(d.yearsExperience || "1") + "+"} l="Years Experience" /></RevealItem>
            <RevealItem><StatChip n={projects.length || 2} l="Projects Shipped" /></RevealItem>
            <RevealItem><StatChip n={experience.length} l="Roles Held" /></RevealItem>
            <RevealItem><StatChip n={skills.length} l="Core Skills" /></RevealItem>
          </RevealGroup>
        </section>

        <hr className="pf-rule" />

        {skills.length ? (
          <section className="pf-section">
            {editMode ? <EditBtn onClick={() => onEdit("skills")} /> : null}
            <Reveal as="div" className="pf-eyebrow">Toolkit</Reveal>
            <RevealGroup className="pf-skills-grid" stagger={0.04}>
              {skills.map((s, i) => <RevealItem className="pf-skill-chip" key={i} y={12}>{s}</RevealItem>)}
            </RevealGroup>
            <hr className="pf-rule" />
          </section>
        ) : null}

        <section className="pf-section" id="projects">
          {editMode ? <EditBtn onClick={() => onEdit("projects")} /> : null}
          <Reveal as="div" className="pf-eyebrow">Selected Works</Reveal>
          <Reveal as="h2" className="pf-h2" delay={0.05}>Projects</Reveal>
          <div className="pf-project-manuscript-list">
            {(projects.length ? projects : [{ title: "Your Project", description: "Describe what it does." }]).map((p, i) => (
              <ProjectManuscript project={p} index={i} key={p.id || i} />
            ))}
          </div>
        </section>

        <hr className="pf-rule" />

        {experience.length ? (
          <section className="pf-section" id="experience">
            {editMode ? <EditBtn onClick={() => onEdit("experience")} /> : null}
            <Reveal as="div" className="pf-eyebrow">Career</Reveal>
            <Reveal as="h2" className="pf-h2" delay={0.05}>Professional Experience</Reveal>
            <div className="pf-timeline">
              {experience.map((x, i) => {
                const bullets = (x.details || "").split("\n").map((b) => b.trim()).filter(Boolean);
                return (
                  <motion.div className="pf-timeline-item" key={x.id || i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.45, delay: i * 0.08 }}>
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
            <hr className="pf-rule" />
          </section>
        ) : null}

        {education.length ? (
          <section className="pf-section">
            {editMode ? <EditBtn onClick={() => onEdit("education")} /> : null}
            <Reveal as="div" className="pf-eyebrow">Academics</Reveal>
            <Reveal as="h2" className="pf-h2" delay={0.05}>Education</Reveal>
            <RevealGroup className="pf-edu-grid pf-edu-grid-1" stagger={0.08}>
              {education.map((x, i) => <RevealItem key={x.id || i}><EduCard item={x} /></RevealItem>)}
            </RevealGroup>
            <hr className="pf-rule" />
          </section>
        ) : null}

        {testimonials.length ? (
          <section className="pf-section">
            {editMode ? <EditBtn onClick={() => onEdit("testimonials")} /> : null}
            {testimonials.map((x, i) => (
              <Reveal as="blockquote" className="pf-pullquote" key={x.id || i} delay={i * 0.06}>
                <p>&ldquo;{x.quote}&rdquo;</p>
                <cite>— {x.name}, {x.role}</cite>
              </Reveal>
            ))}
          </section>
        ) : null}

        <section className="pf-section" id="contact">
          {editMode ? <EditBtn onClick={() => onEdit("contact")} /> : null}
          <Reveal className="pf-contact-box" y={36}>
            <div className="pf-eyebrow">Get In Touch</div>
            <h2 className="pf-h2">Let&apos;s Build Something</h2>
            <p>Open to full-time roles, freelance projects and interesting conversations.</p>
            <div className="pf-contact-links">
              {d.email ? <MagneticButton as="a" className="pf-btn pf-btn-primary" href={"mailto:" + d.email}>Email Me</MagneticButton> : null}
            </div>
          </Reveal>
        </section>

        <footer className="pf-footer">© {new Date().getFullYear()} {d.name || "Your Name"} · Built with Portfolio Studio</footer>
      </main>
    </div>
  );
}
