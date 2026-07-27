// src/templates/BlueprintTemplate.jsx — split hero (Aurora-style shape) with an isometric 3D blueprint visual
import { motion } from "framer-motion";
import Nav from "../sections/Nav.jsx";
import About from "../sections/About.jsx";
import Skills from "../sections/Skills.jsx";
import Projects from "../sections/Projects.jsx";
import Experience from "../sections/Experience.jsx";
import Education from "../sections/Education.jsx";
import Testimonials from "../sections/Testimonials.jsx";
import Contact, { Footer } from "../sections/Contact.jsx";
import AnimatedBackground from "../components/AnimatedBackground.jsx";
import Hero3DBlueprint from "../components/Hero3DBlueprint.jsx";
import EditBtn from "../components/EditBtn.jsx";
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

export default function BlueprintTemplate({ data: d, meta, editMode, onEdit, projects, experience, education, testimonials, skills }) {
  return (
    <>
      <Nav data={d} />

      <section className="pf-hero pf-section" id="home">
        <AnimatedBackground variant={meta.bg} />
        {editMode ? <EditBtn onClick={() => onEdit("hero")} /> : null}
        <motion.div className="pf-hero-inner" variants={container} initial="hidden" animate="show">
          <div>
            <motion.div className="pf-hero-tags" variants={item}>
              <span className="pf-hero-tag">Spec Rev. 01</span>
              <span className="pf-hero-tag">{d.location || "Remote"}</span>
            </motion.div>
            <motion.h1 className="pf-name" variants={item}>{d.name || "Your Name"}</motion.h1>
            <motion.div className="pf-role" variants={item}>{d.role || "Your Role"}</motion.div>
            <motion.p className="pf-tagline" variants={item}>
              {d.tagline || "A short, confident line about the work you do."}
            </motion.p>
            <motion.div className="pf-spec-grid pf-spec-grid-compact" variants={item}>
              <div className="spec-row"><span>EXPERIENCE</span><b>{(d.yearsExperience || "1") + "+ years"}</b></div>
              <div className="spec-row"><span>STATUS</span><b>Open to work</b></div>
            </motion.div>
            <motion.div className="pf-hero-cta" variants={item}>
              <MagneticButton as="a" className="pf-btn pf-btn-primary" href="#projects">View Work</MagneticButton>
              <MagneticButton as="a" className="pf-btn pf-btn-ghost" href="#contact">Get In Touch</MagneticButton>
            </motion.div>
            <motion.div variants={item}>
              <Social data={d} />
            </motion.div>
          </div>
          <div className="pf-hero-visual">
            <Hero3DBlueprint data={d} />
          </div>
        </motion.div>
      </section>

      <About data={d} projectsCount={projects.length} experienceCount={experience.length} skillsCount={skills.length} editable={editMode} onEdit={onEdit} />
      <Skills skills={skills} editable={editMode} onEdit={onEdit} />
      <Projects projects={projects} editable={editMode} onEdit={onEdit} />
      <Experience experience={experience} editable={editMode} onEdit={onEdit} />
      <Education education={education} editable={editMode} onEdit={onEdit} />
      <Testimonials testimonials={testimonials} editable={editMode} onEdit={onEdit} />
      <Contact data={d} editable={editMode} onEdit={onEdit} />
      <Footer name={d.name} />
    </>
  );
}
