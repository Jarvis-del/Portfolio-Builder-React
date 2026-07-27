// src/sections/Education.jsx
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import EditBtn from "../components/EditBtn.jsx";

export default function Education({ education, editable, onEdit }) {
  if (!education.length) return null;
  return (
    <section className="pf-section">
      <div className="pf-wrap">
        {editable ? <EditBtn onClick={() => onEdit("education")} /> : null}
        <Reveal as="div" className="pf-eyebrow">Academics</Reveal>
        <Reveal as="h2" className="pf-h2" delay={0.05}>Education</Reveal>
        <RevealGroup className="pf-edu-grid" stagger={0.08}>
          {education.map((x, i) => (
            <RevealItem className="pf-edu-card" key={x.id || i}>
              <h3>{x.institution}</h3>
              <div className="deg">{x.degree}</div>
              <div className="meta">{[x.location, x.duration].filter(Boolean).join(" · ")}</div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
