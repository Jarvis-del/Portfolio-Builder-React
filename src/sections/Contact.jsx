// src/sections/Contact.jsx
import Reveal from "../components/Reveal.jsx";
import EditBtn from "../components/EditBtn.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import Social from "../components/Social.jsx";

export default function Contact({ data: d, editable, onEdit }) {
  return (
    <section className="pf-section" id="contact">
      <div className="pf-wrap">
        {editable ? <EditBtn onClick={() => onEdit("contact")} /> : null}
        <Reveal className="pf-contact-box" y={36}>
          <div className="pf-eyebrow">Get In Touch</div>
          <h2 className="pf-h2">Let&apos;s Build Something</h2>
          <p>Open to full-time roles, freelance projects and interesting conversations.</p>
          <div className="pf-contact-links">
            {d.email ? (
              <MagneticButton as="a" className="pf-btn pf-btn-primary" href={"mailto:" + d.email}>
                Email Me
              </MagneticButton>
            ) : null}
            <Social data={d} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ name }) {
  return (
    <footer className="pf-footer">
      © {new Date().getFullYear()} {name || "Your Name"} · Built with Portfolio Studio
    </footer>
  );
}
