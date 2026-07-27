// src/components/ControlBar.jsx
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TEMPLATES } from "../lib/templatesMeta.js";

function TemplatePopover({ open, current, onSelect }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="cb-popover open"
          style={{ left: 0 }}
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          transition={{ duration: 0.18 }}
        >
          <h5>Switch template</h5>
          <div className="tpl-mini-list">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                className={"tpl-mini" + (t.id === current ? " selected" : "")}
                onClick={() => onSelect(t.id)}
              >
                <span className="dots">
                  {t.swatch.map((c, i) => <span key={i} style={{ background: c }} />)}
                </span>
                <span className="mini-txt">
                  <b>{t.name}</b>
                  <small>{t.tag}</small>
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ThemePopover({ open, current, onSelect }) {
  const opts = [["light", "Light"], ["dark", "Dark"], ["auto", "Auto"]];
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="cb-popover open"
          style={{ right: 0, left: "auto" }}
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          transition={{ duration: 0.18 }}
        >
          <h5>Theme mode</h5>
          <div className="mode-mini-row">
            {opts.map(([id, label]) => (
              <button key={id} className={current === id ? "selected" : ""} onClick={() => onSelect(id)}>
                {label}
              </button>
            ))}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default function ControlBar({ meta, editMode, onToggleEdit, onSelectTemplate, onSelectMode, effectiveMode }) {
  const tplOpenState = useToggle();
  const themeOpenState = useToggle();

  function openTpl() {
    themeOpenState.close();
    tplOpenState.toggle();
  }
  function openTheme() {
    tplOpenState.close();
    themeOpenState.toggle();
  }

  return (
    <motion.div
      className="pf-controlbar"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <button className={"cb-btn" + (editMode ? " active" : "")} onClick={onToggleEdit}>
        {editMode ? "✓ Editing" : "✎ Edit"}
      </button>
      <div className="cb-sep" />
      <div style={{ position: "relative" }}>
        <button className="cb-btn" onClick={openTpl}>▦ Template</button>
        <TemplatePopover open={tplOpenState.open} current={meta.template} onSelect={(id) => { onSelectTemplate(id); tplOpenState.close(); }} />
      </div>
      <div style={{ position: "relative" }}>
        <button className="cb-btn" onClick={openTheme}>{effectiveMode === "dark" ? "🌙 Theme" : "☀️ Theme"}</button>
        <ThemePopover open={themeOpenState.open} current={meta.mode} onSelect={(m) => { onSelectMode(m); themeOpenState.close(); }} />
      </div>
      <div className="cb-sep" />
      <a className="cb-btn" href="/">+ New</a>
    </motion.div>
  );
}

// tiny local hook for popover open/close state
function useToggle() {
  const [open, setOpen] = useState(false);
  return { open, toggle: () => setOpen((o) => !o), close: () => setOpen(false) };
}
