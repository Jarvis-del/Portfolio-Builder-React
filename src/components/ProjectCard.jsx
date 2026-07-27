// src/components/ProjectCard.jsx
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function ProjectCard({ project: p }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 18 });
  const sry = useSpring(ry, { stiffness: 220, damping: 18 });

  function onMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 10);
    rx.set(py * -10);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className="pf-project-card"
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 800 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ y: -6 }}
    >
      {p.imageDataUrl ? (
        <div className="pf-project-top pf-project-top-img" style={{ backgroundImage: `url(${p.imageDataUrl})` }} />
      ) : (
        <div className="pf-project-top" />
      )}
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      {p.tech ? (
        <div className="pf-tech-row">
          {p.tech.split(",").map((t, j) => (t.trim() ? <span className="pf-tech-pill" key={j}>{t.trim()}</span> : null))}
        </div>
      ) : null}
      <div className="pf-project-links">
        {p.liveUrl ? <a className="primary" href={p.liveUrl} target="_blank" rel="noreferrer">Live Site ↗</a> : null}
        {p.githubUrl ? <a href={p.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a> : null}
      </div>
    </motion.div>
  );
}
