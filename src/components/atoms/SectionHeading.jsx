// src/components/atoms/SectionHeading.jsx
import Reveal from "../Reveal.jsx";

export function SectionHeading({ eyebrow, title, align = "left" }) {
  return (
    <>
      <Reveal as="div" className="pf-eyebrow" style={{ textAlign: align }}>{eyebrow}</Reveal>
      <Reveal as="h2" className="pf-h2" delay={0.05} style={{ textAlign: align }}>{title}</Reveal>
    </>
  );
}

export function StatChip({ n, l }) {
  return (
    <div className="pf-stat">
      <div className="n">{n}</div>
      <div className="l">{l}</div>
    </div>
  );
}

export function EduCard({ item }) {
  return (
    <div className="pf-edu-card">
      <h3>{item.institution}</h3>
      <div className="deg">{item.degree}</div>
      <div className="meta">{[item.location, item.duration].filter(Boolean).join(" · ")}</div>
    </div>
  );
}

export function TestimonialCard({ item }) {
  return (
    <div className="pf-testi-card">
      <p>&ldquo;{item.quote}&rdquo;</p>
      <div className="pf-testi-who">
        <b>{item.name}</b>
        <span>{item.role}</span>
      </div>
    </div>
  );
}
