// src/components/AnimatedBackground.jsx — per-template ambient motion behind the hero
import { useRef, useEffect } from "react";

function ParticleField({ colorA = "#7c5cff", colorB = "#29e0c8" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let w, h, dpr;
    const COUNT = 46;
    let points = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.parentElement.clientWidth;
      h = canvas.parentElement.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function init() {
      points = new Array(COUNT).fill(0).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6
      }));
    }

    function step() {
      ctx.clearRect(0, 0, w, h);
      for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i], b = points[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(124,92,255,${(1 - dist / 130) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      points.forEach((p, i) => {
        ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
        ctx.globalAlpha = 0.75;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
      raf = requestAnimationFrame(step);
    }

    resize();
    init();
    step();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [colorA, colorB]);

  return <canvas ref={canvasRef} className="pf-bg-canvas" aria-hidden="true" />;
}

export default function AnimatedBackground({ variant, colorA, colorB }) {
  if (variant === "particles") return <ParticleField colorA={colorA} colorB={colorB} />;
  if (variant === "grid") return <div className="pf-bg pf-bg-grid" aria-hidden="true" />;
  if (variant === "aurora-glow") return <div className="pf-bg pf-bg-aurora-glow" aria-hidden="true" />;
  if (variant === "blobs")
    return (
      <div className="pf-bg pf-bg-blobs" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>
    );
  if (variant === "scanlines")
    return (
      <div className="pf-bg pf-bg-scanlines" aria-hidden="true">
        <span className="scan" />
      </div>
    );
  if (variant === "grain") return <div className="pf-bg pf-bg-grain" aria-hidden="true" />;
  return null;
}
