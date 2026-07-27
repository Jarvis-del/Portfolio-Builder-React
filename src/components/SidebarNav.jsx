// src/components/SidebarNav.jsx
import { motion } from "framer-motion";
import Social from "./Social.jsx";
import { initials } from "../lib/format.js";

export default function SidebarNav({ data: d }) {
  const links = [
    ["#about", "About"],
    ["#projects", "Projects"],
    ["#experience", "Experience"],
    ["#contact", "Contact"]
  ];
  return (
    <motion.aside
      className="pf-sidebar"
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="pf-sidebar-top">
        {d.avatarDataUrl ? (
          <img className="pf-sidebar-avatar" src={d.avatarDataUrl} alt={d.name} />
        ) : (
          <div className="pf-sidebar-avatar pf-avatar-fallback-sm">{initials(d.name)}</div>
        )}
        <div className="pf-sidebar-name">{d.name || "Your Name"}</div>
        <div className="pf-sidebar-role">{d.role || "Your Role"}</div>
      </div>
      <nav className="pf-sidebar-links">
        {links.map(([href, label]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
      <div className="pf-sidebar-bottom">
        {d.resumeDataUrl ? (
          <a className="pf-nav-cta" href={d.resumeDataUrl} download={d.resumeFileName || "resume.pdf"}>Resume</a>
        ) : null}
        <Social data={d} />
      </div>
    </motion.aside>
  );
}
