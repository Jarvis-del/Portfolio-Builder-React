// src/sections/Testimonials.jsx
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";
import EditBtn from "../components/EditBtn.jsx";

export default function Testimonials({ testimonials, editable, onEdit }) {
  if (!testimonials.length) return null;
  return (
    <section className="pf-section">
      <div className="pf-wrap">
        {editable ? <EditBtn onClick={() => onEdit("testimonials")} /> : null}
        <Reveal as="div" className="pf-eyebrow">Kind Words</Reveal>
        <Reveal as="h2" className="pf-h2" delay={0.05}>Testimonials</Reveal>
        <RevealGroup className="pf-testi-grid" stagger={0.1}>
          {testimonials.map((x, i) => (
            <RevealItem className="pf-testi-card" key={x.id || i}>
              <p>&ldquo;{x.quote}&rdquo;</p>
              <div className="pf-testi-who">
                <b>{x.name}</b>
                <span>{x.role}</span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
