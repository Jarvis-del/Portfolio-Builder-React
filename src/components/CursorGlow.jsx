// src/components/CursorGlow.jsx — soft radial light that trails the pointer within a container
import { useRef, useEffect } from "react";

export default function CursorGlow({ color = "var(--accent)", size = 420 }) {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    const parent = el.parentElement;
    if (!parent) return;

    let raf = null;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    let active = false;

    function onMove(e) {
      const rect = parent.getBoundingClientRect();
      tx = e.clientX - rect.left;
      ty = e.clientY - rect.top;
      active = true;
      if (!raf) raf = requestAnimationFrame(tick);
    }
    function onLeave() {
      active = false;
    }
    function tick() {
      cx += (tx - cx) * 0.15;
      cy += (ty - cy) * 0.15;
      el.style.transform = `translate3d(${cx - size / 2}px, ${cy - size / 2}px, 0)`;
      el.style.opacity = active ? "1" : "0";
      raf = requestAnimationFrame(tick);
    }

    parent.addEventListener("mousemove", onMove);
    parent.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      parent.removeEventListener("mousemove", onMove);
      parent.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [size]);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle, color-mix(in srgb, ${color} 30%, transparent) 0%, transparent 70%)`,
        pointerEvents: "none",
        opacity: 0,
        transition: "opacity .3s ease",
        zIndex: 0,
        filter: "blur(6px)"
      }}
    />
  );
}
