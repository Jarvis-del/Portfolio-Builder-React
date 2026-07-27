// src/pages/Home.jsx
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { TEMPLATES } from "../lib/templatesMeta.js";
import { hasPortfolio } from "../lib/store.js";
import Reveal, { RevealGroup, RevealItem } from "../components/Reveal.jsx";

const LAYOUT_HINT = {
  aurora: "split",
  blueprint: "sidebar",
  nocturne: "center",
  citrus: "bento",
  monolith: "stacked",
  linen: "sidebar"
};

function MiniPreview({ swatch, id }) {
  const layout = LAYOUT_HINT[id] || "split";
  return (
    <div className="tpl-preview" style={{ background: swatch[0] }}>
      {layout === "sidebar" ? (
        <>
          <div className="fake-sidebar" style={{ background: swatch[1], opacity: 0.35 }} />
          <div className="fake-line" style={{ top: 24, left: 46, width: "38%", height: 8, background: swatch[1] }} />
          <div className="fake-line" style={{ top: 40, left: 46, width: "28%", height: 6 }} />
          <div className="fake-line" style={{ top: 56, left: 46, width: "32%", height: 6 }} />
        </>
      ) : layout === "bento" ? (
        <>
          <div className="fake-block" style={{ top: 16, left: 18, width: "46%", height: 30, background: swatch[1], opacity: 0.4 }} />
          <div className="fake-block" style={{ top: 16, left: "58%", width: "26%", height: 30, background: swatch[2], opacity: 0.4 }} />
          <div className="fake-block" style={{ top: 52, left: 18, width: "20%", height: 20 }} />
          <div className="fake-block" style={{ top: 52, left: "42%", width: "20%", height: 20 }} />
        </>
      ) : layout === "stacked" ? (
        <>
          <div className="fake-line" style={{ top: 18, left: 18, width: "60%", height: 14, background: swatch[1] }} />
          <div className="fake-line" style={{ top: 38, left: 18, width: "50%", height: 14, background: swatch[1], opacity: 0.6 }} />
          <div className="fake-line" style={{ top: 58, left: 18, width: "70%", height: 4 }} />
        </>
      ) : layout === "center" ? (
        <>
          <div className="fake-line" style={{ top: 26, left: "20%", width: "60%", height: 9, background: swatch[1] }} />
          <div className="fake-line" style={{ top: 44, left: "30%", width: "40%", height: 6 }} />
          <div className="fake-line" style={{ top: 60, left: "35%", width: "30%", height: 6 }} />
        </>
      ) : (
        <>
          <div className="fake-line" style={{ top: 24, left: 18, width: "55%", height: 10, background: swatch[1] }} />
          <div className="fake-line" style={{ top: 42, left: 18, width: "35%", height: 6 }} />
          <div className="fake-line" style={{ top: 60, left: 18, width: "42%", height: 6 }} />
        </>
      )}
      <div className="swatch-row">
        {swatch.map((c, i) => <div className="swatch" style={{ background: c }} key={i} />)}
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const existing = hasPortfolio();

  return (
    <div className="app-shell">
      <div className="container">
        <motion.header
          className="topbar"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="brand"><span className="brand-mark" />Portfolio Studio</div>
          {existing ? (
            <div className="topbar-actions">
              <a className="btn btn-ghost" href="/portfolio">View my portfolio</a>
            </div>
          ) : null}
        </motion.header>

        <div className="hero-copy">
          <Reveal as="div" className="eyebrow" y={12}>6 templates · light, dark & auto themes</Reveal>
          <Reveal as="h1" delay={0.05}>Pick a template. Fill your story. Ship a portfolio.</Reveal>
          <Reveal as="p" delay={0.1}>
            Choose one of six distinct, modern designs, fill a short form (or upload your resume PDF),
            and get a live, editable portfolio site — no coding required.
          </Reveal>
        </div>

        <RevealGroup className="template-grid" stagger={0.08}>
          {TEMPLATES.map((t) => (
            <RevealItem key={t.id}>
              <motion.div className="tpl-card" whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                <MiniPreview swatch={t.swatch} id={t.id} />
                <div className="tpl-body">
                  <div className="tpl-tag">{t.tag}</div>
                  <h3>{t.name}</h3>
                  <p>{t.desc}</p>
                  <button className="btn btn-primary" onClick={() => navigate(`/build?template=${t.id}`)}>
                    Use {t.name}
                  </button>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </div>
  );
}
