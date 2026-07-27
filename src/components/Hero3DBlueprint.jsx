// src/components/Hero3DBlueprint.jsx — isometric layered blueprint planes with mouse parallax
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { initials } from "../lib/format.js";

export default function Hero3DBlueprint({ data: d }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 20 });
  const sry = useSpring(ry, { stiffness: 150, damping: 20 });

  function onMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 22);
    rx.set(py * -22);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <div className="pf-3d-stage" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.div
        className="pf-3d-group"
        style={{ rotateX: srx, rotateY: sry }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="pf-3d-plane pf-3d-grid-plane" />
        <div className="pf-3d-plane pf-3d-frame-plane" />
        <div className="pf-3d-plane pf-3d-avatar-plane">
          {d.avatarDataUrl ? (
            <img src={d.avatarDataUrl} alt={d.name} />
          ) : (
            <div className="pf-3d-avatar-fallback">{initials(d.name)}</div>
          )}
        </div>
        <div className="pf-3d-plane pf-3d-tag-plane">
          <span>REV. 01</span>
        </div>
        <motion.div
          className="pf-3d-plane pf-3d-badge-plane"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="num">{(d.yearsExperience || "1") + "+"}</div>
          <div className="lbl">Years Exp.</div>
        </motion.div>
      </motion.div>
    </div>
  );
}
