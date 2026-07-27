// src/sections/About.jsx
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import EditBtn from "../components/EditBtn.jsx";

export default function About({ data: d, projectsCount, experienceCount, skillsCount, editable, onEdit }) {
  const stats = [
    [(d.yearsExperience || "1") + "+", "Years Experience"],
    [projectsCount || 2, "Projects Shipped"],
    [experienceCount, "Roles Held"],
    [skillsCount, "Core Skills"]
  ];
  return (
    <section className="pf-section pf-about" id="about">
      <div className="pf-wrap">
        {editable ? <EditBtn onClick={() => onEdit("about")} /> : null}
        <Reveal as="div" className="pf-eyebrow">About</Reveal>
        <Reveal as="h2" className="pf-h2" delay={0.05}>Who I Am</Reveal>
        <div className="pf-about-grid">
          <Reveal as="p" className="pf-about-text" delay={0.1}>
            {d.about || "Tell visitors what you build and why it matters."}
          </Reveal>
          <RevealGroup className="pf-stats" stagger={0.08}>
            {stats.map(([n, l], i) => (
              <RevealItem className="pf-stat" key={i}>
                <div className="n">{n}</div>
                <div className="l">{l}</div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
