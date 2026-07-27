// src/templates/CitrusTemplate.jsx
import { motion } from "framer-motion";
import AnimatedBackground from "../components/AnimatedBackground.jsx";
import EditBtn from "../components/EditBtn.jsx";
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import { EduCard, TestimonialCard } from "../components/atoms/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import Social from "../components/Social.jsx";
import { initials } from "../lib/format.js";

function PillNav({ data: d }) {
  const links = [["#about", "About"], ["#projects", "Work"], ["#experience", "Exp"], ["#contact", "Contact"]];
  return (
    <motion.nav className="pf-pillnav" initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
      <div className="pf-pillnav-inner">
        <span className="pf-pillnav-brand">{d.name || "Your Name"}</span>
        <div className="pf-pillnav-links">
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </div>
      </div>
    </motion.nav>
  );
}

export default function CitrusTemplate({ data: d, meta, editMode, onEdit, projects, experience, education, testimonials, skills }) {
  const bentoProjects = projects.slice(0, 1);
  const restProjects = projects.slice(1).length ? projects.slice(1) : (projects.length ? [] : [{ title: "Your Project", description: "Describe what it does." }]);

  return (
    <>
      <PillNav data={d} />

      <section className="pf-section pf-bento-section" id="home">
        <AnimatedBackground variant={meta.bg} />
        <div className="pf-wrap">
          <div className="pf-bento">
            <motion.div
              className="pf-bento-cell pf-bento-hero"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            >
              {editMode ? <EditBtn onClick={() => onEdit("hero")} /> : null}
              <div className="pf-hero-tags">
                {skills.slice(0, 3).map((s, i) => <span className="pf-hero-tag" key={i}>{s}</span>)}
              </div>
              <h1 className="pf-name">{d.name || "Your Name"}</h1>
              <div className="pf-role">{d.role || "Your Role"}</div>
              <p className="pf-tagline">{d.tagline || "A short, confident line about the work you do."}</p>
              <div className="pf-hero-cta">
                <MagneticButton as="a" className="pf-btn pf-btn-primary" href="#projects">View Work</MagneticButton>
                <MagneticButton as="a" className="pf-btn pf-btn-ghost" href="#contact">Get In Touch</MagneticButton>
              </div>
              <Social data={d} />
            </motion.div>

            <motion.div
              className="pf-bento-cell pf-bento-avatar"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.1 }}
            >
              {d.avatarDataUrl ? <img className="pf-avatar" src={d.avatarDataUrl} alt={d.name} /> : <div className="pf-avatar-fallback">{initials(d.name)}</div>}
              <div className="pf-exp-badge pf-exp-badge-static">
                <div className="num">{(d.yearsExperience || "1") + "+"}</div>
                <div className="lbl">Years Exp.</div>
              </div>
            </motion.div>

            <motion.div className="pf-bento-cell pf-bento-stat" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}>
              <div className="n">{projects.length || 2}</div>
              <div className="l">Projects Shipped</div>
            </motion.div>
            <motion.div className="pf-bento-cell pf-bento-stat" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <div className="n">{experience.length}</div>
              <div className="l">Roles Held</div>
            </motion.div>

            <motion.div
              className="pf-bento-cell pf-bento-about"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.25 }}
            >
              {editMode ? <EditBtn onClick={() => onEdit("about")} /> : null}
              <div className="pf-eyebrow">About</div>
              <p className="pf-about-text">{d.about || "Tell visitors what you build and why it matters."}</p>
            </motion.div>

            {bentoProjects.length ? (
              <motion.div
                className="pf-bento-cell pf-bento-project"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
                style={bentoProjects[0].imageDataUrl ? { backgroundImage: `linear-gradient(0deg, var(--surface) 15%, transparent 70%), url(${bentoProjects[0].imageDataUrl})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
              >
                <div className="pf-eyebrow">Featured</div>
                <h3>{bentoProjects[0].title}</h3>
                <p>{bentoProjects[0].description}</p>
                <div className="pf-project-links">
                  {bentoProjects[0].liveUrl ? <a className="primary" href={bentoProjects[0].liveUrl} target="_blank" rel="noreferrer">Live Site ↗</a> : null}
                  {bentoProjects[0].githubUrl ? <a href={bentoProjects[0].githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a> : null}
                </div>
              </motion.div>
            ) : null}
          </div>
        </div>
      </section>

      {skills.length ? (
        <section className="pf-section" style={{ paddingTop: 0 }}>
          <div className="pf-wrap">
            {editMode ? <EditBtn onClick={() => onEdit("skills")} /> : null}
            <Reveal as="div" className="pf-eyebrow">Toolkit</Reveal>
            <Reveal as="h2" className="pf-h2" delay={0.05}>Technologies I Work With</Reveal>
            <RevealGroup className="pf-skills-grid" stagger={0.04}>
              {skills.map((s, i) => <RevealItem className="pf-skill-chip" key={i} y={12}>{s}</RevealItem>)}
            </RevealGroup>
          </div>
        </section>
      ) : null}

      {restProjects.length ? (
        <section className="pf-section" id="projects">
          <div className="pf-wrap">
            {editMode ? <EditBtn onClick={() => onEdit("projects")} /> : null}
            <Reveal as="div" className="pf-eyebrow">More Work</Reveal>
            <Reveal as="h2" className="pf-h2" delay={0.05}>Other Projects</Reveal>
            <RevealGroup className="pf-project-grid" stagger={0.1}>
              {restProjects.map((p, i) => <RevealItem key={p.id || i}><ProjectCard project={p} /></RevealItem>)}
            </RevealGroup>
          </div>
        </section>
      ) : null}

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
