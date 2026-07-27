// src/sections/Projects.jsx
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import EditBtn from "../components/EditBtn.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

export default function Projects({ projects, editable, onEdit }) {
  const list = projects.length
    ? projects
    : [{ title: "Your Project", description: "Describe what it does and the impact it had." }];

  return (
    <section className="pf-section" id="projects">
      <div className="pf-wrap">
        {editable ? <EditBtn onClick={() => onEdit("projects")} /> : null}
        <Reveal as="div" className="pf-eyebrow">Featured Work</Reveal>
        <Reveal as="h2" className="pf-h2" delay={0.05}>Projects I&apos;ve Built</Reveal>
        <RevealGroup className="pf-project-grid" stagger={0.1}>
          {list.map((p, i) => (
            <RevealItem key={p.id || i}>
              <ProjectCard project={p} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
