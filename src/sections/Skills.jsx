// src/sections/Skills.jsx
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import EditBtn from "../components/EditBtn.jsx";

export default function Skills({ skills, editable, onEdit }) {
  if (!skills.length) return null;
  return (
    <section className="pf-section" style={{ paddingTop: 0 }}>
      <div className="pf-wrap">
        {editable ? <EditBtn onClick={() => onEdit("skills")} /> : null}
        <Reveal as="div" className="pf-eyebrow">Toolkit</Reveal>
        <Reveal as="h2" className="pf-h2" delay={0.05}>Technologies I Work With</Reveal>
        <RevealGroup className="pf-skills-grid" stagger={0.04}>
          {skills.map((s, i) => (
            <RevealItem className="pf-skill-chip" key={i} y={12}>{s}</RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
