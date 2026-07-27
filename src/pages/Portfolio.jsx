// src/pages/Portfolio.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import * as store from "../lib/store.js";
import PortfolioView from "../PortfolioView.jsx";
import ControlBar from "../components/ControlBar.jsx";
import EditPanel from "../components/EditPanel.jsx";

export default function Portfolio() {
  const stored = store.getData();
  const storedMeta = store.getMeta();

  const [data, setDataState] = useState(stored);
  const [meta, setMetaState] = useState(storedMeta);
  const [editMode, setEditMode] = useState(false);
  const [section, setSection] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (data) store.setData(data);
  }, [data]);
  useEffect(() => {
    if (meta) store.setMeta(meta);
  }, [meta]);

  if (!stored || !stored.name) {
    return (
      <div className="app-shell">
        <div className="container" style={{ padding: "120px 0", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-display)" }}>No portfolio yet</h2>
          <p style={{ color: "var(--app-text-dim)", marginBottom: 24 }}>
            Pick a template and fill in your details first.
          </p>
          <Link className="btn btn-primary" to="/">Choose a template</Link>
        </div>
      </div>
    );
  }

  function flashToast(msg) {
    setToast(msg);
    window.clearTimeout(window.__pfToastTimer);
    window.__pfToastTimer = window.setTimeout(() => setToast(""), 1800);
  }

  function onFieldChange(key, val) {
    setDataState((d) => ({ ...d, [key]: val }));
  }

  let effectiveMode = meta.mode;
  if (meta.mode === "auto") {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    effectiveMode = prefersDark ? "dark" : "light";
  }

  return (
    <div>
      <AnimatePresence mode="wait">
        <motion.div
          key={meta.template + "-" + effectiveMode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <PortfolioView
            data={data}
            template={meta.template}
            mode={effectiveMode}
            editMode={editMode}
            onEdit={(s) => setSection(s)}
          />
        </motion.div>
      </AnimatePresence>

      <ControlBar
        meta={meta}
        effectiveMode={effectiveMode}
        editMode={editMode}
        onToggleEdit={() => setEditMode((v) => !v)}
        onSelectTemplate={(id) => {
          setMetaState((m) => ({ ...m, template: id }));
          flashToast("Switched template");
        }}
        onSelectMode={(m) => {
          setMetaState((mm) => ({ ...mm, mode: m }));
          flashToast(`Theme set to ${m}`);
        }}
      />

      <EditPanel
        section={section}
        data={data}
        onChange={onFieldChange}
        onClose={() => { setSection(null); flashToast("Saved"); }}
      />

      <AnimatePresence>
        {toast ? (
          <motion.div
            className="toast show"
            initial={{ opacity: 0, y: -8, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -8, x: "-50%" }}
          >
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
