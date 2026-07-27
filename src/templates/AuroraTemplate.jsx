// src/templates/AuroraTemplate.jsx
import Nav from "../sections/Nav.jsx";
import Hero from "../sections/Hero.jsx";
import About from "../sections/About.jsx";
import Skills from "../sections/Skills.jsx";
import Projects from "../sections/Projects.jsx";
import Experience from "../sections/Experience.jsx";
import Education from "../sections/Education.jsx";
import Testimonials from "../sections/Testimonials.jsx";
import Contact, { Footer } from "../sections/Contact.jsx";

export default function AuroraTemplate({ data: d, meta, editMode, onEdit, projects, experience, education, testimonials, skills }) {
  return (
    <>
      <Nav data={d} />
      <Hero data={d} bgVariant={meta.bg} editable={editMode} onEdit={onEdit} />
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
