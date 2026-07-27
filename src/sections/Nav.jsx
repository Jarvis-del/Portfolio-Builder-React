// src/sections/Nav.jsx
import { motion } from "framer-motion";

export default function Nav({ data }) {
  const links = [
    ["#about", "About"],
    ["#projects", "Projects"],
    ["#experience", "Experience"],
    ["#contact", "Contact"]
  ];
  return (
    <motion.nav
      className="pf-nav"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="pf-nav-inner">
        <div className="pf-nav-brand">{data.name || "Your Name"}</div>
        <div className="pf-nav-links">
          {links.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
        {data.resumeDataUrl ? (
          <a className="pf-nav-cta" href={data.resumeDataUrl} download={data.resumeFileName || "resume.pdf"}>
            Resume
          </a>
        ) : (
          <a className="pf-nav-cta" href="#contact">Contact</a>
        )}
      </div>
    </motion.nav>
  );
}
